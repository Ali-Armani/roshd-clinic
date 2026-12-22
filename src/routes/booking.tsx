import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getPublicClinic,
  getSlots,
  requestAppointment,
} from "@/lib/clinic.functions";
import { PageHeader } from "@/components/clinic/clinic-shell";
import {
  CaptchaBox,
  captchaRequiredMessage,
} from "@/components/clinic/captcha-box";
import {
  pageHead,
  patientSchema,
  persianDate,
  persianTime,
} from "@/lib/clinic";
import { WeekCalendar } from "@/components/clinic/week-calendar";
import { tehranKey, todayKey } from "@/lib/calendar";
type Slot = {
  therapist_id: string;
  therapist_name: string;
  starts_at: string;
  ends_at: string;
};
export const Route = createFileRoute("/booking")({
  validateSearch: z.object({
    service: z.string().optional(),
    therapist: z.string().optional(),
  }),
  loader: () => getPublicClinic(),
  head: () =>
    pageHead(
      "رزرو نوبت آنلاین",
      "درخواست نوبت کاردرمانی و توان‌بخشی در کلینیک رشد.",
    ),
  component: Booking,
  errorComponent: () => <div className="loading">بارگذاری رزرو ممکن نشد.</div>,
  notFoundComponent: () => <div className="loading">صفحه یافت نشد.</div>,
});
const labels = ["خدمت", "درمانگر", "تاریخ", "ساعت", "اطلاعات", "بررسی"];
function Booking() {
  const d = Route.useLoaderData();
  const search = Route.useSearch();
  const [step, setStep] = useState(search.service ? 1 : 0);
  const [service, setService] = useState(search.service ?? "");
  const [therapist, setTherapist] = useState(search.therapist ?? "any");
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState<Slot | null>(null);
  const [patient, setPatient] = useState({
    name: "",
    phone: "",
    visitType: "adult" as "adult" | "child",
    note: "",
  });
  const [reference, setReference] = useState("");
  const [website, setWebsite] = useState("");
  const [busy, setBusy] = useState(false);
  const [captcha, setCaptcha] = useState<string | null>(null);
  const [captchaKey, setCaptchaKey] = useState(0);
  useEffect(() => {
    if (!service) return;
    setLoading(true);
    setSlot(null);
    setDay("");
    void getSlots({
      data: { service, ...(therapist !== "any" ? { therapist } : {}) },
    })
      .then(setSlots)
      .catch(() => toast.error("دریافت زمان‌های خالی ممکن نشد."))
      .finally(() => setLoading(false));
  }, [service, therapist]);
  const names = useMemo(
    () => [
      ...new Map(
        slots.map((s) => [s.therapist_id, s.therapist_name]),
      ).entries(),
    ],
    [slots],
  );
  const days = [...new Set(slots.map((s) => tehranKey(s.starts_at)))];
  const times = slots.filter((s) => tehranKey(s.starts_at) === day);
  const calToday = todayKey();
  const calLast = [...days].sort().pop() ?? calToday;
  const selected = d.services.find((s) => s.id === service);
  async function submit() {
    if (!captcha) {
      toast.error(captchaRequiredMessage);
      return;
    }
    const parsed = patientSchema.safeParse(patient);
    if (!parsed.success || !slot) {
      toast.error(
        parsed.error?.issues[0]?.message ?? "زمان نوبت را انتخاب کنید.",
      );
      return;
    }
    setBusy(true);
    const r = await requestAppointment({
      data: {
        ...parsed.data,
        service,
        therapist: slot.therapist_id,
        startsAt: slot.starts_at,
        website,
        captcha,
      },
    }).catch(() => ({ error: "ثبت درخواست ممکن نشد." }));
    setBusy(false);
    // Each captcha proof works once, so a new one is needed for the next try.
    setCaptcha(null);
    setCaptchaKey((k) => k + 1);
    if ("error" in r) {
      toast.error(r.error);
      setStep(3);
      return;
    }
    setReference(r.reference);
  }
  if (reference)
    return (
      <>
        <PageHeader title="درخواست نوبت ثبت شد" />
        <section className="section">
          <div className="container form-panel text-center">
            <CheckCircle2 className="mx-auto text-primary" size={48} />
            <h2>درخواست شما با موفقیت ثبت شد</h2>
            <p className="notice">
              کد پیگیری: <strong dir="ltr">{reference}</strong>
              <br />
              این درخواست پس از بررسی پذیرش تأیید می‌شود. پیامک خودکار هنوز برای
              کلینیک فعال نشده است.
            </p>
          </div>
        </section>
      </>
    );
  return (
    <>
      <PageHeader
        title="رزرو نوبت آنلاین"
        description="زمان‌ها از برنامه واقعی درمانگران نمایش داده می‌شوند و پس از تأیید پذیرش قطعی می‌شوند."
      />
      <section className="section">
        <div className="container form-panel">
          <ol className="steps">
            {labels.map((l, i) => (
              <li key={l} className={"step " + (i <= step ? "current" : "")}>
                <span className="step-number">
                  {new Intl.NumberFormat("fa-IR").format(i + 1)}
                </span>
                {l}
              </li>
            ))}
          </ol>
          {step === 0 && (
            <div>
              <h2 className="mb-5">خدمت مورد نظر را انتخاب کنید</h2>
              <div className="choice-grid">
                {d.services.map((s) => (
                  <Button
                    key={s.id}
                    variant={service === s.id ? "default" : "outline"}
                    onClick={() => {
                      setService(s.id);
                      setStep(1);
                    }}
                  >
                    {s.title}
                  </Button>
                ))}
              </div>
            </div>
          )}
          {step === 1 && (
            <div>
              <h2 className="mb-5">درمانگر را انتخاب کنید</h2>
              {loading ? (
                <p className="loading">در حال بررسی زمان‌های خالی...</p>
              ) : (
                <div className="choice-grid">
                  <Button
                    variant={therapist === "any" ? "default" : "outline"}
                    onClick={() => {
                      setTherapist("any");
                      setStep(2);
                    }}
                  >
                    اولین درمانگر در دسترس
                  </Button>
                  {names.map(([id, name]) => (
                    <Button
                      key={id}
                      variant={therapist === id ? "default" : "outline"}
                      onClick={() => {
                        setTherapist(id);
                        setStep(2);
                      }}
                    >
                      {name}
                    </Button>
                  ))}
                </div>
              )}
              {!loading && !slots.length && (
                <p className="notice">
                  در حال حاضر زمان خالی برای «{selected?.title}» ثبت نشده است.
                  لطفاً بعداً دوباره بررسی کنید یا با پذیرش تماس بگیرید.
                </p>
              )}
            </div>
          )}
          {step === 2 && (
            <div>
              <h2 className="mb-5">تاریخ را انتخاب کنید</h2>
              {loading ? (
                <p className="loading">در حال بررسی...</p>
              ) : days.length ? (
                <>
                  <p className="mb-3 text-sm">
                    اگر فقط در یک روز هفته می‌توانید بیایید، فقط ستون همان روز را
                    نگاه کنید.
                  </p>
                  <WeekCalendar
                    firstKey={calToday}
                    lastKey={calLast > calToday ? calLast : calToday}
                    selected={day}
                    caption="تقویم روزهای دارای وقت خالی"
                    getCell={(key) =>
                      days.includes(key)
                        ? { enabled: true, tone: "free" }
                        : { enabled: false, tone: "unavailable" }
                    }
                    onSelect={(key) => {
                      setDay(key);
                      setStep(3);
                    }}
                  />
                  <p className="mt-2 text-sm">
                    روزهای سفید وقت خالی دارند. روزهای زردرنگ وقت خالی ندارند.
                  </p>
                </>
              ) : (
                <p className="notice">زمان خالی در سی روز آینده موجود نیست.</p>
              )}
            </div>
          )}
          {step === 3 && (
            <div>
              <h2 className="mb-5">ساعت را انتخاب کنید</h2>
              <div className="choice-grid">
                {times.map((s) => (
                  <Button
                    key={s.therapist_id + s.starts_at}
                    variant={slot === s ? "default" : "outline"}
                    onClick={() => {
                      setSlot(s);
                      setStep(4);
                    }}
                  >
                    {persianTime(s.starts_at)}
                    <br />
                    <small>{s.therapist_name}</small>
                  </Button>
                ))}
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="form-grid">
              <div className="hp-field" aria-hidden="true">
                <label>
                  Website
                  <input
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </div>
              <label className="field">
                نام و نام خانوادگی
                <input
                  value={patient.name}
                  onChange={(e) =>
                    setPatient({ ...patient, name: e.target.value })
                  }
                  autoComplete="name"
                />
              </label>
              <label className="field">
                شماره تلفن همراه
                <input
                  value={patient.phone}
                  onChange={(e) =>
                    setPatient({ ...patient, phone: e.target.value })
                  }
                  inputMode="tel"
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                />
              </label>
              <label className="field">
                نوع مراجعه
                <select
                  value={patient.visitType}
                  onChange={(e) =>
                    setPatient({
                      ...patient,
                      visitType: e.target.value as "adult" | "child",
                    })
                  }
                >
                  <option value="adult">بزرگسال</option>
                  <option value="child">کودک</option>
                </select>
              </label>
              <label className="field field-full">
                توضیحات اختیاری
                <textarea
                  value={patient.note}
                  maxLength={500}
                  onChange={(e) =>
                    setPatient({ ...patient, note: e.target.value })
                  }
                />
              </label>
              <p className="field-full text-xs text-muted-foreground">
                اطلاعات پزشکی حساس یا سوابق درمانی را در این فرم وارد نکنید.
              </p>
              <Button
                className="field-full"
                onClick={() => {
                  const r = patientSchema.safeParse(patient);
                  if (r.success) setStep(5);
                  else
                    toast.error(
                      r.error.issues[0]?.message ?? "اطلاعات را بررسی کنید.",
                    );
                }}
              >
                ادامه و بررسی
              </Button>
            </div>
          )}
          {step === 5 && slot && (
            <div>
              <h2>خلاصه درخواست</h2>
              <div className="notice">
                خدمت: {selected?.title}
                <br />
                درمانگر: {slot.therapist_name}
                <br />
                زمان: {persianDate(slot.starts_at)}، ساعت{" "}
                {persianTime(slot.starts_at)}
                <br />
                مراجع: {patient.name}
              </div>
              <div className="form-grid">
                <CaptchaBox key={captchaKey} onChange={setCaptcha} />
              </div>
              <Button
                onClick={submit}
                disabled={busy}
                aria-disabled={!captcha || busy}
                className={!captcha ? "opacity-50 cursor-not-allowed" : ""}
              >
                {busy ? "در حال بررسی امنیتی و ثبت..." : "ثبت درخواست نوبت"}
              </Button>
            </div>
          )}
          {step > 0 && (
            <div className="form-actions">
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                مرحله قبل
              </Button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
