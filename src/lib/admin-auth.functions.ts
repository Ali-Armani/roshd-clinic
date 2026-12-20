// Server functions for admin login (password + 2FA), logout and password change.
// Every function that changes something calls assertSameOrigin() (CSRF defense).
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { isBot } from "@/lib/anti-bot.server";
import { verifyCaptcha } from "@/lib/captcha.server";
import {
  assertSameOrigin,
  audit,
  changeStaffPassword,
  checkStaffPassword,
  createStaffSession,
  endStaffSession,
  getStaff,
  requirePendingStaff,
  requireStaff,
} from "@/lib/admin-session.server";
import {
  confirmEnrollment,
  isEnrolled,
  startEnrollment,
  verifyLoginCode,
} from "@/lib/admin-mfa.server";

const invalidLogin = "ایمیل یا رمز عبور اشتباه است.";
const tooMany = "تعداد تلاش‌ها زیاد است. کمی بعد دوباره تلاش کنید.";
const captchaRejected =
  "بررسی امنیتی ناموفق بود. صفحه را تازه کنید و دوباره تلاش کنید.";
const mfaInvalid = "کد نادرست است یا قبلاً استفاده شده است.";
const mfaLocked =
  "به‌خاطر تلاش‌های ناموفق زیاد، ورود تا ۱۵ دقیقه قفل شد. از صفحه ورود دوباره شروع کنید.";

// Read-only: used by the route guards (also runs during server rendering).
export const getAdminSession = createServerFn({ method: "POST" }).handler(
  async () => {
    const staff = await getStaff();
    const full = staff?.mfaVerified === true;
    return {
      authenticated: full,
      pendingMfa: staff !== null && !full,
      roles: full && staff ? staff.roles : [],
    };
  },
);

// Step 1: email + password + captcha. This only creates a PENDING session.
export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      email: z.string().trim().toLowerCase().email().max(254),
      password: z.string().min(1).max(200),
      website: z.string().max(200).default(""),
      captcha: z.string().min(20).max(4000),
    }),
  )
  .handler(async ({ data }) => {
    assertSameOrigin();
    if (isBot("admin-login", data.website, 8)) return { error: tooMany };
    // The captcha is checked first and works only once, so every password
    // guess costs the attacker a new proof-of-work.
    if (!(await verifyCaptcha(data.captcha))) return { error: captchaRejected };
    // The same message for a wrong email, a wrong password and a non-staff account.
    const userId = await checkStaffPassword(data.email, data.password);
    if (!userId) return { error: invalidLogin };
    await createStaffSession(userId, false);
    await audit(userId, "admin_login_password");
    return { error: null };
  });

export const getMfaState = createServerFn({ method: "POST" }).handler(
  async () => {
    const staff = await requirePendingStaff();
    return { enrolled: await isEnrolled(staff.userId) };
  },
);

// Step 2a (first login only): create the secret to put into the authenticator app.
export const beginMfaEnrollment = createServerFn({ method: "POST" }).handler(
  async () => {
    assertSameOrigin();
    const staff = await requirePendingStaff();
    if (isBot("admin-mfa-begin", "", 6)) {
      return { error: tooMany as string | null, secret: "", uri: "" };
    }
    const started = await startEnrollment(staff.userId);
    if (!started) {
      return {
        error: "تأیید دومرحله‌ای برای این حساب قبلاً فعال شده است." as
          string | null,
        secret: "",
        uri: "",
      };
    }
    return {
      error: null as string | null,
      secret: started.secret,
      uri: started.uri,
    };
  },
);

const codeSchema = z.object({ code: z.string().trim().min(6).max(20) });

// Step 2b (first login only): prove the app works, switch 2FA on, get recovery codes.
export const confirmMfaEnrollment = createServerFn({ method: "POST" })
  .inputValidator(codeSchema)
  .handler(async ({ data }) => {
    assertSameOrigin();
    const staff = await requirePendingStaff();
    if (isBot("admin-mfa-confirm", "", 10)) {
      return { error: tooMany as string | null, recoveryCodes: [] as string[] };
    }
    const { result, recoveryCodes } = await confirmEnrollment(
      staff.userId,
      data.code.replace(/\s/g, ""),
    );
    if (result === "locked") {
      await endStaffSession();
      return {
        error: mfaLocked as string | null,
        recoveryCodes: [] as string[],
      };
    }
    if (result !== "ok") {
      return {
        error: mfaInvalid as string | null,
        recoveryCodes: [] as string[],
      };
    }
    await createStaffSession(staff.userId, true); // pending -> full session
    await audit(staff.userId, "admin_mfa_enrolled");
    return { error: null as string | null, recoveryCodes };
  });

// Every later login: the 6-digit code from the app (or a recovery code).
export const verifyMfaCode = createServerFn({ method: "POST" })
  .inputValidator(codeSchema)
  .handler(async ({ data }) => {
    assertSameOrigin();
    const staff = await requirePendingStaff();
    if (isBot("admin-mfa-verify", "", 10)) return { error: tooMany };
    const result = await verifyLoginCode(staff.userId, data.code);
    if (result === "locked") {
      await audit(staff.userId, "admin_mfa_locked");
      await endStaffSession(); // the attacker must pass password + captcha again
      return { error: mfaLocked };
    }
    if (result !== "ok") {
      await audit(staff.userId, "admin_mfa_failed");
      return { error: mfaInvalid };
    }
    await createStaffSession(staff.userId, true); // pending -> full session
    await audit(staff.userId, "admin_login");
    return { error: null };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(
  async () => {
    assertSameOrigin();
    const staff = await getStaff();
    await endStaffSession();
    if (staff) await audit(staff.userId, "admin_logout");
    return { error: null };
  },
);

export const changeAdminPassword = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      current: z.string().min(1).max(200),
      next: z.string().min(12).max(128),
    }),
  )
  .handler(async ({ data }) => {
    assertSameOrigin();
    const staff = await requireStaff();
    if (isBot("admin-password", "", 5)) return { error: tooMany };
    if (data.current === data.next) {
      return { error: "رمز جدید باید با رمز فعلی فرق داشته باشد." };
    }
    const result = await changeStaffPassword(
      staff.userId,
      data.current,
      data.next,
    );
    if (result === "wrong") return { error: "رمز فعلی درست نیست." };
    if (result === "failed") {
      return { error: "تغییر رمز ممکن نشد. دوباره تلاش کنید." };
    }
    await createStaffSession(staff.userId, true); // rotate: new full session
    await audit(staff.userId, "admin_password_changed");
    return { error: null };
  });
