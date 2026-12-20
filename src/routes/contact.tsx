import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getPublicClinic, submitContact } from "@/lib/clinic.functions";
import {
  CaptchaBox,
  captchaRequiredMessage,
} from "@/components/clinic/captcha-box";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { pageHead, phoneSchema, faNumber } from "@/lib/clinic";
const schema = z.object({
  name: z.string().trim().min(2, "نام را وارد کنید.").max(100),
  phone: phoneSchema,
  subject: z.string().trim().min(2, "موضوع پیام را وارد کنید.").max(150),
  message: z.string().trim().min(5, "متن پیام را کامل‌تر بنویسید.").max(2000),
});
export const Route = createFileRoute("/contact")({
  loader: () => getPublicClinic(),
  head: () =>
    pageHead("تماس با ما", "راه‌های ارتباط با کلینیک رشد و ارسال پیام."),
  component: Contact,
  errorComponent: () => (
    <div className="loading">دریافت اطلاعات تماس ممکن نشد.</div>
  ),
  notFoundComponent: () => <div className="loading">صفحه یافت نشد.</div>,
});
function Contact() {
  const settings = Route.useLoaderData().settings.find(
    (s) => s.key === "contact",
  )?.value as Record<string, string> | undefined;
  const [busy, setBusy] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const [captchaKey, setCaptchaKey] = useState(0);
  const pending = "پس از تأیید کلینیک درج می‌شود";
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!captcha) {
      toast.error(captchaRequiredMessage);
      return;
    }
    const form = e.currentTarget;
    const f = new FormData(form);
    const parsed = schema.safeParse(Object.fromEntries(f));
    if (!parsed.success) {
      toast.error(
        parsed.error.issues[0]?.message ?? "اطلاعات فرم را بررسی کنید.",
      );
      return;
    }
    setBusy(true);
    const { error } = await submitContact({
      data: {
        ...parsed.data,
        website: String(f.get("website") ?? ""),
        captcha,
      },
    }).catch(() => ({
      error: "ارسال پیام ممکن نشد. لطفاً دوباره تلاش کنید.",
    }));
    setBusy(false);
    // Each captcha proof works once, so a new one is needed for the next message.
    setCaptcha(null);
    setCaptchaKey((k) => k + 1);
    if (error) {
      toast.error(error);
      return;
    }
    form.reset();
    toast.success(
      "پیام شما با موفقیت ثبت شد. پذیرش کلینیک با شما تماس می‌گیرد.",
    );
  }
  return (
    <>
      <PageHeader
        title="تماس با ما"
        description="برای پرسش درباره خدمات یا رزرو نوبت، پیام خود را ارسال کنید."
      />
      <section className="section">
        <div className="container intro-grid">
          <div className="prose">
            {[
              [MapPin, "نشانی", settings?.["address"]],
              [
                Phone,
                "شماره تماس",
                settings?.["phone"] ? faNumber(settings["phone"]) : "",
              ],
              [Mail, "رایانامه", settings?.["email"]],
              [Clock, "ساعات کاری", settings?.["hours"]],
            ].map(([Icon, label, value]) => {
              const I = Icon as typeof MapPin;
              return (
                <p key={String(label)} className="flex gap-3 items-center">
                  <I className="text-primary" />
                  <strong>{String(label)}:</strong> {String(value || pending)}
                </p>
              );
            })}
            <div className="empty">
              نقشه پس از ثبت نشانی کلینیک نمایش داده می‌شود.
            </div>
          </div>
          <form className="form-panel form-grid" onSubmit={submit} noValidate>
            <div className="hp-field" aria-hidden="true">
              <label>
                Website
                <input name="website" tabIndex={-1} autoComplete="off" />
              </label>
            </div>
            <label className="field">
              نام
              <input name="name" autoComplete="name" required />
            </label>
            <label className="field">
              شماره تماس
              <input
                name="phone"
                inputMode="tel"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                required
              />
            </label>
            <label className="field field-full">
              موضوع پیام
              <input name="subject" required />
            </label>
            <label className="field field-full">
              متن پیام
              <textarea name="message" required />
            </label>
            <p className="field-full text-xs text-muted-foreground">
              لطفاً اطلاعات پزشکی حساس را در این فرم وارد نکنید.
            </p>
            <CaptchaBox key={captchaKey} onChange={setCaptcha} />
            <Button
              disabled={busy}
              aria-disabled={!captcha || busy}
              onClick={(e) => {
                if (!captcha) {
                  e.preventDefault();
                  toast.error(captchaRequiredMessage);
                }
              }}
              className={
                "field-full" +
                (!captcha ? " opacity-50 cursor-not-allowed" : "")
              }
            >
              {busy ? "در حال بررسی امنیتی و ارسال..." : "ارسال پیام"}
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
