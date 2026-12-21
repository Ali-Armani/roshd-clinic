import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { statusLook } from "@/components/clinic/appointment-card";
import {
  pageHead,
  patientSchema,
  persianDate,
  persianTime,
  phoneSchema,
} from "@/lib/clinic";
import {
  adminCreateAppointment,
  adminGetSlots,
  adminPatientHistory,
  getAdminLookups,
} from "@/lib/admin-appointments.functions";
import {
  WEEK_COLUMNS,
  buildWeeks,
  isUnauthorized,
  tehranKey,
  todayKey,
  weekdayIndex,
} from "@/lib/admin-client";
import type {
  AdminAppointment,
  AdminLookups,
  AdminSlot,
} from "@/lib/admin-types";

export const Route = createFileRoute("/_authenticated/admin/new")({
  head: () =>
    pageHead("ثبت نوبت جدید", "ثبت نوبت حضوری یا تلفنی برای مراجعان."),
  component: NewAppointment,
});

type Visit = "child" | "adult";
type Source = "walk_in" | "phone";

const faDay = new Intl.DateTimeFormat("fa-IR", {
  day: "numeric",
  timeZone: "Asia/Tehran",
});
const faMonthYear = new Intl.DateTimeFormat("fa-IR", {
  month: "long",
  year: "numeric",
  timeZone: "Asia/Tehran",
});
const faFullDay = new Intl.DateTimeFormat("fa-IR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Tehran",
});
const atNoon = (key: string) => new Date(`${key}T12:00:00+03:30`);

// Weekly calendar: one column per weekday (Saturday first, no Friday), one row
// per week. Fixed equal columns keep every date under its own weekday, no matter
// how long the month name is. Days without a free time are shown but disabled.
function DayCalendar({
  slots,
  selected,
  onSelect,
}: {
  slots: AdminSlot[];
  selected: string;
  onSelect: (key: string) => void;
}) {
  const today = todayKey();
  const available = new Set(slots.map((s) => tehranKey(s.starts_at)));
  const lastFree = [...available].sort().pop() ?? today;
  const weeks = buildWeeks(today, lastFree > today ? lastFree : today);

  return (
    <div className="overflow-x-auto">
      <table
        dir="rtl"
        className="w-full min-w-[34rem] table-fixed border-collapse text-center"
      >
        <caption className="sr-only">
          تقویم روزهای دارای وقت خالی. روزهای خاکستری وقت خالی ندارند.
        </caption>
        <thead>
          <tr>
            {WEEK_COLUMNS.map((name) => (
              <th
                key={name}
                scope="col"
                className="border bg-slate-100 px-1 py-2 text-sm font-semibold"
              >
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]}>
              {week.map((key) => {
                const enabled = available.has(key);
                const isSelected = key === selected;
                const weekday = WEEK_COLUMNS[weekdayIndex(key)] ?? "";
                const state = isSelected
                  ? "bg-primary text-primary-foreground"
                  : enabled
                    ? "hover:bg-slate-100"
                    : "cursor-not-allowed bg-slate-50 text-slate-400";
                return (
                  <td key={key} className="h-px border p-0 align-top">
                    <button
                      type="button"
                      disabled={!enabled}
                      aria-pressed={isSelected}
                      aria-current={key === today ? "date" : undefined}
                      aria-label={`${weekday} ${faDay.format(atNoon(key))} ${faMonthYear.format(atNoon(key))}${enabled ? "" : "، وقت خالی ندارد"}`}
                      onClick={() => onSelect(key)}
                      className={`flex h-full min-h-[4.25rem] w-full flex-col items-center justify-start gap-0.5 px-1 py-2 text-center ${state} ${key === today ? "ring-2 ring-inset ring-primary/60" : ""}`}
                    >
                      <span className="text-lg font-semibold leading-tight">
                        {faDay.format(atNoon(key))}
                      </span>
                      <span className="text-xs leading-tight">
                        {faMonthYear.format(atNoon(key))}
                      </span>
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function NewAppointment() {
  const [lookups, setLookups] = useState<AdminLookups | null>(null);
  const [serviceId, setServiceId] = useState("");
  const [therapistId, setTherapistId] = useState("any");
  const [slots, setSlots] = useState<AdminSlot[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [day, setDay] = useState("");
  const [slot, setSlot] = useState<AdminSlot | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitType, setVisitType] = useState<Visit>("adult");
  const [source, setSource] = useState<Source>("walk_in");
  const [note, setNote] = useState("");
  const [history, setHistory] = useState<AdminAppointment[]>([]);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  function fail(e: unknown) {
    if (isUnauthorized(e)) {
      window.location.assign("/admin/login");
      return;
    }
    toast.error("انجام کار ممکن نشد. دوباره تلاش کنید.");
  }

  // The phone is normalized (Persian digits become normal digits) before any lookup.
  const parsedPhone = phoneSchema.safeParse(phone);
  const validPhone = parsedPhone.success ? parsedPhone.data : "";

  useEffect(() => {
    getAdminLookups()
      .then((l) => {
        setLookups(l);
        const only = l.services[0];
        if (l.services.length === 1 && only) setServiceId(only.id);
      })
      .catch(fail);
  }, []);

  useEffect(() => {
    if (!serviceId) {
      setSlots([]);
      return;
    }
    let current = true;
    setLoadingSlots(true);
    setSlot(null);
    setDay("");
    adminGetSlots({
      data: {
        service: serviceId,
        ...(therapistId !== "any" ? { therapist: therapistId } : {}),
      },
    })
      .then((s) => {
        if (current) setSlots(s);
      })
      .catch((e) => {
        if (current) fail(e);
      })
      .finally(() => {
        if (current) setLoadingSlots(false);
      });
    return () => {
      current = false;
    };
  }, [serviceId, therapistId, reloadKey]);

  useEffect(() => {
    if (!validPhone) {
      setHistory([]);
      return;
    }
    let current = true;
    adminPatientHistory({ data: { phone: validPhone } })
      .then((h) => {
        if (current) setHistory(h);
      })
      .catch(() => {
        if (current) setHistory([]);
      });
    return () => {
      current = false;
    };
  }, [validPhone, reloadKey]);

  const service = lookups?.services.find((s) => s.id === serviceId);
  const therapistChoices =
    lookups && service
      ? lookups.therapists.filter((t) => service.therapistIds.includes(t.id))
      : [];
  const times = slots.filter((s) => tehranKey(s.starts_at) === day);
  const knownNames = [
    ...new Map(history.map((h) => [h.patient_name, h.visit_type])).entries(),
  ].slice(0, 3);

  async function submit() {
    if (!service || !slot) {
      toast.error("خدمت و زمان نوبت را انتخاب کنید.");
      return;
    }
    const parsed = patientSchema.safeParse({ name, phone, visitType, note });
    if (!parsed.success) {
      toast.error(
        parsed.error.issues[0]?.message ?? "اطلاعات مراجع را بررسی کنید.",
      );
      return;
    }
    setBusy(true);
    try {
      const r = await adminCreateAppointment({
        data: {
          ...parsed.data,
          service: serviceId,
          therapist: slot.therapist_id,
          startsAt: slot.starts_at,
          source,
        },
      });
      if (r.error) {
        toast.error(r.error);
      } else {
        setDone(r.reference);
        setName("");
        setPhone("");
        setNote("");
        setVisitType("adult");
      }
      // Times may have changed (taken by someone else), so always reload them.
      setReloadKey((k) => k + 1);
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader
        title="ثبت نوبت جدید"
        description="برای مراجعی که حضوری آمده یا تلفنی تماس گرفته است."
      />
      <section className="section">
        <div className="container grid gap-4">
          {done && (
            <div
              role="status"
              className="rounded-md border border-emerald-300 bg-emerald-50 p-3"
            >
              نوبت ثبت و تأیید شد. کد پیگیری: <bdi dir="ltr">{done}</bdi>
              <div className="mt-2 flex gap-2">
                <Button asChild size="sm">
                  <Link to="/admin">دیدن لیست نوبت‌ها</Link>
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setDone("")}
                >
                  بستن
                </Button>
              </div>
            </div>
          )}

          <div className="form-panel grid gap-4">
            <h2>۱) خدمت و زمان</h2>
            {!lookups ? (
              <p>در حال بارگذاری...</p>
            ) : lookups.services.length === 0 ? (
              <p>
                هنوز خدمتی با درمانگر فعال تعریف نشده است. اول درمانگر و خدمت‌ها
                باید در دیتابیس ثبت شوند.
              </p>
            ) : (
              <>
                <label className="field">
                  خدمت
                  <select
                    value={serviceId}
                    onChange={(e) => {
                      setServiceId(e.target.value);
                      setTherapistId("any");
                    }}
                  >
                    <option value="">انتخاب کنید</option>
                    {lookups.services.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </label>

                {therapistChoices.length > 1 && (
                  <label className="field">
                    درمانگر
                    <select
                      value={therapistId}
                      onChange={(e) => setTherapistId(e.target.value)}
                    >
                      <option value="any">همه درمانگران</option>
                      {therapistChoices.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.full_name}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {serviceId && loadingSlots && <p>در حال دریافت زمان‌های خالی...</p>}
                {serviceId && !loadingSlots && slots.length === 0 && (
                  <p>
                    زمان خالی پیدا نشد. ساعت کاری درمانگر یا تعطیلی‌ها را بررسی
                    کنید.
                  </p>
                )}

                {slots.length > 0 && (
                  <div>
                    <strong>روز</strong>
                    <div className="mt-2">
                      <DayCalendar
                        slots={slots}
                        selected={day}
                        onSelect={(key) => {
                          setDay(key);
                          setSlot(null);
                        }}
                      />
                    </div>
                  </div>
                )}

                {day && (
                  <div>
                    <strong>ساعت‌های خالی: {faFullDay.format(atNoon(day))}</strong>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {times.map((s) => (
                        <Button
                          key={`${s.therapist_id}-${s.starts_at}`}
                          type="button"
                          size="sm"
                          variant={
                            slot?.starts_at === s.starts_at &&
                            slot.therapist_id === s.therapist_id
                              ? "default"
                              : "outline"
                          }
                          onClick={() => setSlot(s)}
                        >
                          {persianTime(s.starts_at)}
                          {therapistChoices.length > 1
                            ? ` — ${s.therapist_name}`
                            : ""}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          <div className="form-panel form-grid">
            <h2 className="field-full">۲) اطلاعات مراجع</h2>
            <label className="field">
              شماره همراه
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                dir="ltr"
                inputMode="tel"
                autoComplete="off"
                placeholder="۰۹۱۲۳۴۵۶۷۸۹"
              />
            </label>
            <label className="field">
              نام و نام خانوادگی
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="off"
              />
            </label>

            {history.length > 0 && (
              <div className="field-full rounded-md border p-3">
                <strong>سابقه این شماره</strong>
                {knownNames.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {knownNames.map(([n, v]) => (
                      <Button
                        key={n}
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setName(n);
                          setVisitType(v === "child" ? "child" : "adult");
                        }}
                      >
                        استفاده از: {n}
                      </Button>
                    ))}
                  </div>
                )}
                <ul className="mt-2 text-sm">
                  {history.map((h) => (
                    <li key={h.id}>
                      {persianDate(h.starts_at)}، {persianTime(h.starts_at)} —{" "}
                      {h.patient_name} — {h.service_title} —{" "}
                      <span
                        className={`rounded px-2 py-0.5 text-xs ${statusLook(h.status).badge}`}
                      >
                        {statusLook(h.status).label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <fieldset className="field-full">
              <legend>نوع مراجع</legend>
              <label className="me-4">
                <input
                  type="radio"
                  name="visit"
                  checked={visitType === "adult"}
                  onChange={() => setVisitType("adult")}
                />{" "}
                بزرگسال
              </label>
              <label>
                <input
                  type="radio"
                  name="visit"
                  checked={visitType === "child"}
                  onChange={() => setVisitType("child")}
                />{" "}
                کودک
              </label>
            </fieldset>
            <fieldset className="field-full">
              <legend>نحوه ثبت</legend>
              <label className="me-4">
                <input
                  type="radio"
                  name="source"
                  checked={source === "walk_in"}
                  onChange={() => setSource("walk_in")}
                />{" "}
                حضوری
              </label>
              <label>
                <input
                  type="radio"
                  name="source"
                  checked={source === "phone"}
                  onChange={() => setSource("phone")}
                />{" "}
                تلفنی
              </label>
            </fieldset>
            <label className="field field-full">
              توضیح (اختیاری)
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                maxLength={500}
              />
            </label>
            <p className="field-full text-xs text-muted-foreground">
              لطفاً اطلاعات پزشکی حساس را در این بخش ننویسید.
            </p>

            {slot && service && (
              <p className="field-full">
                خلاصه: {service.title} — {persianDate(slot.starts_at)}، ساعت{" "}
                {persianTime(slot.starts_at)} — درمانگر: {slot.therapist_name}
              </p>
            )}
            <Button
              type="button"
              onClick={submit}
              disabled={busy || !slot}
              className="field-full"
            >
              {busy ? "در حال ثبت..." : "ثبت نوبت"}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
