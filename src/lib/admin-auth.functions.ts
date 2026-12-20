// Server functions for admin login, logout and password change.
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
  requireStaff,
} from "@/lib/admin-session.server";

const invalidLogin = "ایمیل یا رمز عبور اشتباه است.";
const tooMany = "تعداد تلاش‌ها زیاد است. کمی بعد دوباره تلاش کنید.";
const captchaRejected =
  "بررسی امنیتی ناموفق بود. صفحه را تازه کنید و دوباره تلاش کنید.";

// Read-only: used by the route guard (also runs during server rendering).
export const getAdminSession = createServerFn({ method: "POST" }).handler(
  async () => {
    const staff = await getStaff();
    return { authenticated: staff !== null, roles: staff?.roles ?? [] };
  },
);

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
    await createStaffSession(userId);
    await audit(userId, "admin_login");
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
    await createStaffSession(staff.userId); // rotate: new session after the change
    await audit(staff.userId, "admin_password_changed");
    return { error: null };
  });
