// Server-only helpers for the admin panel login (staff only).
// Design: the cookie holds a random token; we store only its SHA-256 hash in
// public.admin_sessions. Passwords are checked by Supabase Auth, and the
// Supabase tokens are discarded: they never reach the browser.
// A session starts as "pending" (password OK, 2FA not yet done) and only becomes
// "full" after a correct 2FA code. Admin actions require a full session.
import { createHash, randomBytes } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import {
  deleteCookie,
  getCookie,
  getRequest,
  setCookie,
} from "@tanstack/react-start/server";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const STAFF_ROLES = ["owner", "admin", "reception"];
const SESSION_MAX_MS = 12 * 60 * 60 * 1000; // full session: 12 hours at most
const SESSION_IDLE_MS = 2 * 60 * 60 * 1000; // logged out after 2 hours of no use
const PENDING_MAX_MS = 10 * 60 * 1000; // password OK, 2FA must be done within 10 min
const TOUCH_EVERY_MS = 5 * 60 * 1000; // refresh last_seen_at at most every 5 min

export type Staff = {
  sessionId: string;
  userId: string;
  roles: string[];
  mfaVerified: boolean;
};

// The generated Database type does not know our newer tables and columns.
const db = () => supabaseAdmin as unknown as SupabaseClient;

const sha256 = (value: string) =>
  createHash("sha256").update(value).digest("hex");

// Read per request, never at module scope.
const isProd = () => process.env["NODE_ENV"] === "production";
const cookieName = () => (isProd() ? "__Host-roshd_admin" : "roshd_admin");
const baseCookie = () => ({
  httpOnly: true,
  secure: isProd(),
  sameSite: "strict" as const,
  path: "/",
});

// CSRF defense for every state-changing admin call (login, logout, edits).
// Do NOT call this from read-only checks that also run during server rendering.
export function assertSameOrigin(): void {
  const request = getRequest();
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") throw new Error("Forbidden");
  const origin = request.headers.get("origin");
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) throw new Error("Forbidden");
  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    throw new Error("Forbidden");
  }
  if (originHost !== host.split(",")[0]?.trim()) throw new Error("Forbidden");
}

async function staffRoles(userId: string): Promise<string[]> {
  const { data, error } = await db()
    .from("user_roles")
    .select("role")
    .eq("user_id", userId);
  if (error) throw error;
  return ((data ?? []) as { role: string }[])
    .map((r) => r.role)
    .filter((role) => STAFF_ROLES.includes(role));
}

export async function audit(
  actor: string | null,
  action: string,
): Promise<void> {
  try {
    await db().from("audit_logs").insert({ actor_id: actor, action });
  } catch {
    // Logging must never block a login or logout.
  }
}

// Asks Supabase Auth "is this email + password correct?". Returns the user id
// only if it is correct AND the user has a staff role. Otherwise null.
export async function checkStaffPassword(
  email: string,
  password: string,
): Promise<string | null> {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) {
    throw new Error("Missing SUPABASE_URL or SUPABASE_PUBLISHABLE_KEY");
  }
  const base = url.replace(/\/+$/, "");
  const res = await fetch(`${base}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { apikey: key, "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) {
    // Server log only. The browser still gets the same generic message.
    const detail = (await res.json().catch(() => null)) as {
      error_code?: string;
    } | null;
    console.warn(
      "[admin-login] Supabase rejected the login:",
      res.status,
      detail?.error_code ?? "",
    );
    return null;
  }
  const body = (await res.json()) as {
    access_token?: string;
    user?: { id?: string };
  };
  // We keep our own session. Revoke the Supabase one we just created (best effort).
  if (body.access_token) {
    await fetch(`${base}/auth/v1/logout?scope=local`, {
      method: "POST",
      headers: { apikey: key, authorization: `Bearer ${body.access_token}` },
    }).catch(() => undefined);
  }
  const userId = body.user?.id;
  if (!userId) return null;
  const roles = await staffRoles(userId);
  if (roles.length === 0) {
    console.warn("[admin-login] correct password but no staff role");
  }
  return roles.length > 0 ? userId : null;
}

// Creates a fresh session and sets the cookie. Any older session of this user
// is deleted first (session rotation), so only one device is logged in at a time.
// mfaVerified defaults to false: forgetting the argument can never grant full access.
export async function createStaffSession(
  userId: string,
  mfaVerified = false,
): Promise<void> {
  const client = db();
  const lifetime = mfaVerified ? SESSION_MAX_MS : PENDING_MAX_MS;
  await client.from("admin_sessions").delete().eq("user_id", userId);
  await client
    .from("admin_sessions")
    .delete()
    .lt("expires_at", new Date().toISOString());
  const token = randomBytes(32).toString("base64url");
  const { error } = await client.from("admin_sessions").insert({
    user_id: userId,
    token_hash: sha256(token),
    expires_at: new Date(Date.now() + lifetime).toISOString(),
    mfa_verified: mfaVerified,
  });
  if (error) throw error;
  setCookie(cookieName(), token, {
    ...baseCookie(),
    maxAge: lifetime / 1000,
  });
}

// Returns the logged-in staff member (pending or full), or null. The role is
// re-checked on every call, so removing a role in user_roles locks that person
// out immediately.
export async function getStaff(): Promise<Staff | null> {
  const token = getCookie(cookieName());
  if (!token || token.length < 32 || token.length > 128) return null;
  const client = db();
  const { data, error } = await client
    .from("admin_sessions")
    .select("id, user_id, last_seen_at, expires_at, mfa_verified")
    .eq("token_hash", sha256(token))
    .maybeSingle();
  if (error || !data) return null;
  const s = data as {
    id: string;
    user_id: string;
    last_seen_at: string;
    expires_at: string;
    mfa_verified: boolean;
  };
  const now = Date.now();
  const lastSeen = new Date(s.last_seen_at).getTime();
  const expired = new Date(s.expires_at).getTime() <= now;
  const idle = now - lastSeen > SESSION_IDLE_MS;
  const roles = expired || idle ? [] : await staffRoles(s.user_id);
  if (roles.length === 0) {
    await client.from("admin_sessions").delete().eq("id", s.id);
    return null;
  }
  if (now - lastSeen > TOUCH_EVERY_MS) {
    await client
      .from("admin_sessions")
      .update({ last_seen_at: new Date(now).toISOString() })
      .eq("id", s.id);
  }
  return {
    sessionId: s.id,
    userId: s.user_id,
    roles,
    mfaVerified: s.mfa_verified === true,
  };
}

// Use at the start of every admin server function. A route guard is only UX.
// Needs a FULL session (password + 2FA).
export async function requireStaff(): Promise<Staff> {
  const staff = await getStaff();
  if (!staff || !staff.mfaVerified) throw new Error("Unauthorized");
  return staff;
}

// Only for the 2FA setup and 2FA code steps: password is OK, 2FA not done yet.
export async function requirePendingStaff(): Promise<Staff> {
  const staff = await getStaff();
  if (!staff) throw new Error("Unauthorized");
  return staff;
}

export async function endStaffSession(): Promise<void> {
  const token = getCookie(cookieName());
  if (token) {
    await db().from("admin_sessions").delete().eq("token_hash", sha256(token));
  }
  deleteCookie(cookieName(), baseCookie());
}

// Verifies the current password, then sets the new one.
export async function changeStaffPassword(
  userId: string,
  current: string,
  next: string,
): Promise<"ok" | "wrong" | "failed"> {
  const { data, error } = await supabaseAdmin.auth.admin.getUserById(userId);
  const email = data?.user?.email;
  if (error || !email) return "failed";
  if ((await checkStaffPassword(email, current)) !== userId) return "wrong";
  const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(
    userId,
    { password: next },
  );
  return updateError ? "failed" : "ok";
}
