import { createFileRoute, redirect } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { pageHead } from "@/lib/clinic";
import {
  adminLogout,
  beginMfaEnrollment,
  confirmMfaEnrollment,
  getAdminSession,
  getMfaState,
  verifyMfaCode,
} from "@/lib/admin-auth.functions";

export const Route = createFileRoute("/admin/mfa")({
  beforeLoad: async () => {
    const session = await getAdminSession();
    if (session.authenticated) throw redirect({ to: "/admin" });
    if (!session.pendingMfa) throw redirect({ to: "/admin/login" });
  },
  loader: () => getMfaState(),
  head: () => pageHead("تأیید دومرحله‌ای", "تأیید هویت کارکنان کلینیک رشد."),
  component: AdminMfa,
});

type Phase = "verify" | "intro" | "secret" | "codes";

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("کپی شد.");
  } catch {
    toast.error("کپی ممکن نشد. متن را دستی انتخاب کنید.");
  }
}

function AdminMfa() {
  const { enrolled } = Route.useLoaderData();
  const [phase, setPhase] = useState<Phase>(enrolled ? "verify" : "intro");
  const [busy, setBusy] = useState(false);
  const [secret, setSecret] = useState("");
  const [uri, setUri] = useState("");
  const [codes, setCodes] = useState<string[]>([]);
  const [saved, setSaved] = useState(false);

  async function backToLogin() {
    setBusy(true);
    await adminLogout().catch(() => undefined);
    window.location.assign("/admin/login");
  }

  async function begin() {
    setBusy(true);
    const r = await beginMfaEnrollment().catch(() => ({
      error: "شروع راه‌اندازی ممکن نشد. دوباره وارد شوید." as string | null,
      secret: "",
      uri: "",
    }));
    setBusy(false);
    if (r.error) {
      toast.error(r.error);
      return;
    }
    setSecret(r.secret);
    setUri(r.uri);
    setPhase("secret");
  }

  async function confirm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const code = String(new FormData(form).get("code") ?? "").trim();
    if (!code) {
      toast.error("کد ۶ رقمی را وارد کنید.");
      return;
    }
    setBusy(true);
    const r = await confirmMfaEnrollment({ data: { code } }).catch(() => ({
      error: "تأیید ممکن نشد. دوباره تلاش کنید." as string | null,
      recoveryCodes: [] as string[],
    }));
    setBusy(false);
    if (r.error) {
      toast.error(r.error);
      form.reset();
      return;
    }
    setSecret("");
    setUri("");
    setCodes(r.recoveryCodes);
    setPhase("codes");
  }

  async function verify(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const code = String(new FormData(form).get("code") ?? "").trim();
    if (!code) {
      toast.error("کد را وارد کنید.");
      return;
    }
    setBusy(true);
    const r = await verifyMfaCode({ data: { code } }).catch(() => ({
      error: "تأیید ممکن نشد. دوباره تلاش کنید.",
    }));
    if (r.error) {
      setBusy(false);
      form.reset();
      toast.error(r.error);
      return;
    }
    window.location.assign("/admin");
  }

  const codeField = (
    <label className="field field-full">
      کد ۶ رقمی
      <input
        name="code"
        dir="ltr"
        inputMode="numeric"
        autoComplete="one-time-code"
        autoCapitalize="none"
        spellCheck={false}
        maxLength={20}
        required
      />
    </label>
  );

  return (
    <>
      <PageHeader
        title="تأیید دومرحله‌ای"
        description="برای محافظت از اطلاعات بیماران، ورود با یک کد موقت هم تأیید می‌شود."
      />
      <section className="section">
        <div className="container">
          {phase === "verify" && (
            <form className="form-panel form-grid" onSubmit={verify} noValidate>
              <p className="field-full">
                کد ۶ رقمی را از برنامه Proton Pass (یا برنامه تأیید هویت خود)
                وارد کنید.
              </p>
              {codeField}
              <p className="field-full text-xs text-muted-foreground">
                اگر به برنامه دسترسی ندارید، یکی از کدهای بازیابی (مثل
                ABCDE-FGHIJ) را وارد کنید. هر کد بازیابی فقط یک بار کار می‌کند.
                یک کد ۶ رقمی را نمی‌شود دو بار استفاده کرد؛ اگر نپذیرفت، کد بعدی
                را صبر کنید.
              </p>
              <Button type="submit" disabled={busy} className="field-full">
                {busy ? "در حال بررسی..." : "ورود"}
              </Button>
            </form>
          )}

          {phase === "intro" && (
            <div className="form-panel">
              <p>
                این اولین ورود شماست. باید یک بار تأیید دومرحله‌ای را راه‌اندازی
                کنید. به یک برنامه تولید کد نیاز دارید (مثلاً Proton Pass).
              </p>
              <p className="text-xs text-muted-foreground">
                فقط کسی که همین حالا پشت این صفحه است باید این مرحله را انجام
                دهد.
              </p>
              <Button onClick={begin} disabled={busy}>
                شروع راه‌اندازی
              </Button>
            </div>
          )}

          {phase === "secret" && (
            <form
              className="form-panel form-grid"
              onSubmit={confirm}
              noValidate
            >
              <ol className="field-full">
                <li>
                  در Proton Pass، آیتم همین سایت را باز کنید، ویرایش را بزنید و
                  «افزودن کلید 2FA» را انتخاب کنید (نام دکمه ممکن است کمی فرق
                  کند).
                </li>
                <li>کلید زیر را کپی و در آنجا paste کنید.</li>
                <li>کد ۶ رقمی که ساخته شد را اینجا وارد کنید.</li>
              </ol>
              <div className="field-full">
                <strong>کلید:</strong>
                <p dir="ltr" className="font-mono break-all select-all">
                  {secret}
                </p>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => copyText(secret)}
                >
                  کپی کلید
                </Button>{" "}
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => copyText(uri)}
                >
                  کپی پیوند otpauth
                </Button>
              </div>
              <p className="field-full text-xs text-muted-foreground">
                این کلید فقط همین یک بار نمایش داده می‌شود و کسی نباید آن را
                ببیند یا در جای دیگری ذخیره کند.
              </p>
              {codeField}
              <Button type="submit" disabled={busy} className="field-full">
                {busy ? "در حال بررسی..." : "تأیید و فعال‌سازی"}
              </Button>
            </form>
          )}

          {phase === "codes" && (
            <div className="form-panel">
              <h2>کدهای بازیابی</h2>
              <p>
                این ۸ کد فقط یک بار نمایش داده می‌شوند. اگر گوشی یا برنامه را از
                دست دادید، با هر کد می‌توانید یک بار وارد شوید. آن‌ها را در یک
                یادداشت امن (مثلاً در Proton Pass) ذخیره کنید، نه در پیام‌رسان.
              </p>
              <ul dir="ltr" className="font-mono select-all">
                {codes.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <Button
                type="button"
                variant="outline"
                onClick={() => copyText(codes.join("\n"))}
              >
                کپی همه کدها
              </Button>
              <p>
                <label>
                  <input
                    type="checkbox"
                    checked={saved}
                    onChange={(e) => setSaved(e.target.checked)}
                  />{" "}
                  کدها را جای امنی ذخیره کردم.
                </label>
              </p>
              <Button
                disabled={!saved}
                onClick={() => window.location.assign("/admin")}
              >
                ادامه به پنل
              </Button>
            </div>
          )}

          {phase !== "codes" && (
            <p>
              <Button variant="outline" onClick={backToLogin} disabled={busy}>
                بازگشت و خروج
              </Button>
            </p>
          )}
        </div>
      </section>
    </>
  );
}
