import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { PasswordInput } from "@/components/clinic/password-input";
import { pageHead } from "@/lib/clinic";
import { adminLogout, changeAdminPassword } from "@/lib/admin-auth.functions";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => pageHead("پنل مدیریت", "مدیریت نوبت‌های کلینیک رشد."),
  component: AdminHome,
});

function AdminHome() {
  const [busy, setBusy] = useState(false);

  async function logout() {
    setBusy(true);
    await adminLogout().catch(() => undefined);
    window.location.assign("/admin/login");
  }

  async function changePassword(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const current = String(f.get("current") ?? "");
    const next = String(f.get("next") ?? "");
    const again = String(f.get("again") ?? "");
    if (next.length < 12) {
      toast.error("رمز جدید باید حداقل ۱۲ نویسه باشد.");
      return;
    }
    if (next !== again) {
      toast.error("تکرار رمز جدید با رمز جدید یکی نیست.");
      return;
    }
    setBusy(true);
    const result = await changeAdminPassword({
      data: { current, next },
    }).catch(() => ({
      error: "تغییر رمز ممکن نشد. اگر نشست شما تمام شده، دوباره وارد شوید.",
    }));
    setBusy(false);
    if (result.error) {
      toast.error(result.error);
      return;
    }
    form.reset();
    toast.success("رمز عبور تغییر کرد.");
  }

  return (
    <>
      <PageHeader
        title="پنل مدیریت"
        description="ورود شما با موفقیت انجام شد."
      />
      <section className="section">
        <div className="container">
          <form
            className="form-panel form-grid"
            onSubmit={changePassword}
            noValidate
          >
            <h2 className="field-full">تغییر رمز عبور</h2>
            <p className="field-full text-xs text-muted-foreground">
              رمز جدید باید حداقل ۱۲ نویسه باشد. بهتر است از یک برنامه مدیریت
              رمز استفاده کنید و رمز را با کسی در میان نگذارید.
            </p>
            <label className="field field-full">
              رمز فعلی
              <PasswordInput name="current" autoComplete="current-password" />
            </label>
            <label className="field field-full">
              رمز جدید
              <PasswordInput name="next" autoComplete="new-password" />
            </label>
            <label className="field field-full">
              تکرار رمز جدید
              <PasswordInput name="again" autoComplete="new-password" />
            </label>
            <Button type="submit" disabled={busy} className="field-full">
              تغییر رمز
            </Button>
          </form>
          <p>
            <Button variant="outline" onClick={logout} disabled={busy}>
              خروج از حساب
            </Button>
          </p>
        </div>
      </section>
    </>
  );
}
