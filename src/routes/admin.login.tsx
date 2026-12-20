import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  CaptchaBox,
  captchaRequiredMessage,
} from "@/components/clinic/captcha-box";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { PasswordInput } from "@/components/clinic/password-input";
import { pageHead } from "@/lib/clinic";
import { adminLogin, getAdminSession } from "@/lib/admin-auth.functions";

export const Route = createFileRoute("/admin/login")({
  beforeLoad: async () => {
    const session = await getAdminSession();
    if (session.authenticated) throw redirect({ to: "/admin" });
    if (session.pendingMfa) throw redirect({ to: "/admin/mfa" });
  },
  head: () => pageHead("ورود کارکنان", "ورود به پنل مدیریت کلینیک رشد."),
  component: AdminLogin,
});

function AdminLogin() {
  const [busy, setBusy] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const [captchaKey, setCaptchaKey] = useState(0);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!captcha) {
      toast.error(captchaRequiredMessage);
      return;
    }
    const form = e.currentTarget;
    const f = new FormData(form);
    const email = String(f.get("email") ?? "").trim();
    const password = String(f.get("password") ?? "");
    if (!email || !password) {
      toast.error("ایمیل و رمز عبور را وارد کنید.");
      return;
    }
    setBusy(true);
    const result = await adminLogin({
      data: {
        email,
        password,
        website: String(f.get("website") ?? ""),
        captcha,
      },
    }).catch(() => ({ error: "ورود ممکن نشد. لطفاً دوباره تلاش کنید." }));
    // Each captcha proof works once, so a new one is needed for the next try.
    setCaptcha(null);
    setCaptchaKey((k) => k + 1);
    if (result.error) {
      setBusy(false);
      const pw = form.elements.namedItem("password");
      if (pw instanceof HTMLInputElement) pw.value = "";
      toast.error(result.error);
      return;
    }
    // Password accepted: next comes the two-factor step.
    // Full page load, so nothing from the logged-out state stays in memory.
    window.location.assign("/admin/mfa");
  }

  return (
    <>
      <PageHeader
        title="ورود کارکنان"
        description="این بخش فقط برای کارکنان کلینیک است."
      />
      <section className="section">
        <div className="container">
          <form className="form-panel form-grid" onSubmit={submit} noValidate>
            <div className="hp-field" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="field field-full">
              ایمیل
              <input
                name="email"
                type="email"
                dir="ltr"
                inputMode="email"
                autoComplete="username"
                autoCapitalize="none"
                required
              />
            </label>
            <label className="field field-full">
              رمز عبور
              <PasswordInput name="password" autoComplete="current-password" />
            </label>
            <CaptchaBox key={captchaKey} onChange={setCaptcha} />
            <Button
              type="submit"
              disabled={busy || !captcha}
              className="field-full"
            >
              {busy ? "در حال ورود..." : "ادامه"}
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
