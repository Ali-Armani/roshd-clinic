// Two-factor (TOTP) logic: enrollment, login check, recovery codes, lockout.
// Server only. Pure crypto lives in totp.server.ts.
import type { SupabaseClient } from "@supabase/supabase-js";
import { supabaseAdmin } from "@/integrations/supabase/client.server";
import {
  base32Decode,
  buildOtpauthUri,
  decryptSecret,
  encryptSecret,
  generateRecoveryCodes,
  generateSecret,
  hashRecoveryCode,
  verifyTotp,
} from "@/lib/totp.server";

const MAX_FAILS = 5; // wrong codes in a row before the account is locked
const LOCK_MS = 15 * 60 * 1000; // lock time: 15 minutes

export type CodeResult = "ok" | "invalid" | "locked";

type MfaRow = {
  user_id: string;
  secret_enc: string;
  enrolled: boolean;
  last_used_step: number;
  failed_attempts: number;
  locked_until: string | null;
};

const db = () => supabaseAdmin as unknown as SupabaseClient;

// Read per request, never at module scope.
function encKey(): string {
  const key = process.env["ADMIN_TOTP_ENC_KEY"];
  if (!key) throw new Error("Missing ADMIN_TOTP_ENC_KEY");
  return key;
}

async function getRow(userId: string): Promise<MfaRow | null> {
  const { data, error } = await db()
    .from("admin_mfa")
    .select(
      "user_id, secret_enc, enrolled, last_used_step, failed_attempts, locked_until",
    )
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return (data as MfaRow | null) ?? null;
}

export async function isEnrolled(userId: string): Promise<boolean> {
  return (await getRow(userId))?.enrolled === true;
}

function isLocked(row: MfaRow): boolean {
  return (
    row.locked_until !== null &&
    new Date(row.locked_until).getTime() > Date.now()
  );
}

async function registerFailure(row: MfaRow): Promise<void> {
  const fails = row.failed_attempts + 1;
  const update =
    fails >= MAX_FAILS
      ? {
          failed_attempts: 0,
          locked_until: new Date(Date.now() + LOCK_MS).toISOString(),
        }
      : { failed_attempts: fails };
  await db().from("admin_mfa").update(update).eq("user_id", row.user_id);
}

// Persian/Arabic digits (typed with a Persian keyboard) become normal digits.
function toAsciiDigits(text: string): string {
  return text
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

async function checkTotp(
  userId: string,
  code: string,
  expectEnrolled: boolean,
): Promise<CodeResult> {
  const row = await getRow(userId);
  if (!row || row.enrolled !== expectEnrolled) return "invalid";
  if (isLocked(row)) return "locked";
  const secret = base32Decode(decryptSecret(row.secret_enc, encKey()));
  const typed = toAsciiDigits(code);
  const step = verifyTotp(secret, typed);
  if (process.env["NODE_ENV"] !== "production") {
    // Development only. Never prints the secret or the code.
    const now = Math.floor(Date.now() / 30000);
    const wide = verifyTotp(secret, typed, Date.now(), 10);
    console.warn(
      "[admin-mfa] check:",
      step === null
        ? wide === null
          ? "no match within +-5 minutes (wrong key typed, or not a 6-digit code)"
          : `clock offset of ${wide - now} steps (30 s each)`
        : step <= row.last_used_step
          ? "code already used"
          : "code accepted",
    );
  }
  // A code that was already used is rejected (replay protection).
  if (step === null || step <= row.last_used_step) {
    await registerFailure(row);
    return "invalid";
  }
  // Claim the step in one atomic update: a parallel request with the same code loses.
  const { data } = await db()
    .from("admin_mfa")
    .update({ last_used_step: step, failed_attempts: 0, locked_until: null })
    .eq("user_id", userId)
    .lt("last_used_step", step)
    .select("user_id");
  if (!data || data.length === 0) {
    await registerFailure(row);
    return "invalid";
  }
  return "ok";
}

async function useRecoveryCode(
  userId: string,
  code: string,
): Promise<CodeResult> {
  const row = await getRow(userId);
  if (!row || !row.enrolled) return "invalid";
  if (isLocked(row)) return "locked";
  const { data } = await db()
    .from("admin_recovery_codes")
    .update({ used_at: new Date().toISOString() })
    .eq("user_id", userId)
    .eq("code_hash", hashRecoveryCode(code))
    .is("used_at", null)
    .select("id");
  if (!data || data.length === 0) {
    await registerFailure(row);
    return "invalid";
  }
  await db()
    .from("admin_mfa")
    .update({ failed_attempts: 0, locked_until: null })
    .eq("user_id", userId);
  return "ok";
}

// Step 1 of setup: creates a new pending secret. Returns null if 2FA is already on.
export async function startEnrollment(
  userId: string,
): Promise<{ secret: string; uri: string } | null> {
  const existing = await getRow(userId);
  if (existing?.enrolled) return null;
  const { data, error: userError } =
    await supabaseAdmin.auth.admin.getUserById(userId);
  const email = data?.user?.email;
  if (userError || !email) throw new Error("User not found");
  const secret = generateSecret();
  const { error } = await db()
    .from("admin_mfa")
    .upsert(
      {
        user_id: userId,
        secret_enc: encryptSecret(secret, encKey()),
        enrolled: false,
        last_used_step: 0,
        failed_attempts: 0,
        locked_until: null,
        enrolled_at: null,
      },
      { onConflict: "user_id" },
    );
  if (error) throw error;
  return { secret, uri: buildOtpauthUri(secret, email) };
}

// Step 2 of setup: the user proves the app works by typing a current code.
// On success 2FA is switched on and 8 one-time recovery codes are created.
export async function confirmEnrollment(
  userId: string,
  code: string,
): Promise<{ result: CodeResult; recoveryCodes: string[] }> {
  const result = await checkTotp(userId, code, false);
  if (result !== "ok") return { result, recoveryCodes: [] };
  const codes = generateRecoveryCodes(8);
  const client = db();
  await client.from("admin_recovery_codes").delete().eq("user_id", userId);
  const { error } = await client
    .from("admin_recovery_codes")
    .insert(
      codes.map((c) => ({ user_id: userId, code_hash: hashRecoveryCode(c) })),
    );
  if (error) throw error;
  await client
    .from("admin_mfa")
    .update({ enrolled: true, enrolled_at: new Date().toISOString() })
    .eq("user_id", userId);
  return { result: "ok", recoveryCodes: codes };
}

// Login check: a 6-digit app code, or a 10-character recovery code.
export async function verifyLoginCode(
  userId: string,
  raw: string,
): Promise<CodeResult> {
  const compact = toAsciiDigits(raw).replace(/[\s-]/g, "");
  if (/^[0-9]{6}$/.test(compact)) return checkTotp(userId, compact, true);
  if (/^[A-Za-z0-9]{10}$/.test(compact))
    return useRecoveryCode(userId, compact);
  return "invalid";
}
