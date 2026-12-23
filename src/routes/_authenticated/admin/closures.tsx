import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { statusLook } from "@/components/clinic/appointment-card";
import { pageHead, persianDate, persianTime } from "@/lib/clinic";
import { getAdminLookups } from "@/lib/admin-appointments.functions";
import {
  adminClosurePreview,
  adminCreateClosure,
  adminDeleteClosure,
  getAdminClosures,
} from "@/lib/admin-closures.functions";
import { isUnauthorized, shiftDayKey, tehranKey, todayKey } from "@/lib/admin-client";
import { fullDayText } from "@/lib/calendar";
import type { AdminClosure } from "@/lib/admin-closure-shared";
import type { AdminAppointment, AdminTherapist } from "@/lib/admin-types";

export const Route = createFileRoute("/_authenticated/admin/closures")({
  head: () =>
    pageHead("تعطیلی‌ها", "بستن یک روز یا چند ساعت از روز برای رزرو نوبت."),
  component: Closures,
});

const faNumber = new Intl.NumberFormat("fa-IR");
const faTwo = new Intl.NumberFormat("fa-IR", {
  minimumIntegerDigits: 2,
  useGrouping: false,
});

// Times every 15 minutes, from 06:00 to 22:00 (shown with Persian digits).
const timeOptions = Array.from({ length: 65 }, (_, i) => {
  const minutes = 6 * 60 + i * 15;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return {
    value: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`,
    label: `${faTwo.format(h)}:${faTwo.format(m)}`,
  };
});

const tehranClock = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tehran",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(new Date(iso));

// "از ۱ دی تا ۳ دی (کل روز)" or "سه‌شنبه ۱ دی ۱۴۰۵، از ۱۰:۰۰ تا ۱۲:۰۰"
function describe(c: AdminClosure): string {
  const first = tehranKey(c.starts_at);
  const last = tehranKey(new Date(new Date(c.ends_at).getTime() - 1).toISOString());
  const wholeDays =
    tehranClock(c.starts_at) === "00:00" && tehranClock(c.ends_at) === "00:00";
  if (wholeDays) {
    return first === last
      ? `${fullDayText(first)} (کل روز)`
      : `از ${fullDayText(first)} تا ${fullDayText(last)} (کل روز)`;
  }
  return `${fullDayText(first)}، از ${persianTime(c.starts_at)} تا ${persianTime(c.ends_at)}`;
}

function Closures() {
  const today = todayKey();
  const dayKeys = Array.from({ length: 181 }, (_, i) => shiftDayKey(today, i));
  const [mode, setMode] = useState<"days" | "hours">("days");
  const [from, setFrom] = useState(today);
  const [to, setTo] = useState(today);
  const [day, setDay] = useState(today);
  const [start, setStart] = useState("12:00");
  const [end, setEnd] = useState("13:00");
  const [therapist, setTherapist] = useState("all");
  const [reason, setReason] = useState("");
  const [therapists, setTherapists] = useState<AdminTherapist[]>([]);
  const [closures, setClosures] = useState<AdminClosure[]>([]);
  const [conflicts, setConflicts] = useState<AdminAppointment[] | null>(null);
  const [confirmDelete, setConfirmDelete] = useState("");
  const [busy, setBusy] = useState(false);

  function fail(e: unknown) {
    if (isUnauthorized(e)) {
      window.location.assign("/admin/login");
      return;
    }
    toast.error("انجام کار ممکن نشد. دوباره تلاش کنید.");
  }

  async function loadClosures() {
    try {
      setClosures(await getAdminClosures());
    } catch (e) {
      fail(e);
    }
  }

  useEffect(() => {
    void loadClosures();
    getAdminLookups()
      .then((l) => setTherapists(l.therapists))
      .catch(fail);
  }, []);

  // Any change in the form makes an earlier warning out of date.
  useEffect(() => {
    setConflicts(null);
  }, [mode, from, to, day, start, end, therapist]);

  const payload = () => {
    const common = {
      therapist: therapist === "all" ? null : therapist,
      reason,
    };
    return mode === "days"
      ? { mode: "days" as const, from, to, ...common }
      : { mode: "hours" as const, day, start, end, ...common };
  };

  async function create() {
    setBusy(true);
    try {
      const r = await adminCreateClosure({ data: payload() });
      if (r.error) {
        toast.error(r.error);
      } else {
        toast.success("تعطیلی ثبت شد. این زمان‌ها دیگر قابل رزرو نیستند.");
        setConflicts(null);
        setReason("");
        await loadClosures();
      }
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }

  // First look for appointments inside the closed time; save right away if none.
  async function check() {
    setBusy(true);
    try {
      const r = await adminClosurePreview({ data: payload() });
      if (r.error) {
        toast.error(r.error);
        setConflicts(null);
        return;
      }
      if (r.conflicts.length === 0) {
        await create();
        return;
      }
      setConflicts(r.conflicts);
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    setBusy(true);
    try {
      const r = await adminDeleteClosure({ data: { id } });
      if (r.error) {
        toast.error(r.error);
      } else {
        toast.success("تعطیلی حذف شد و آن زمان‌ها دوباره قابل رزرو شدند.");
        setConfirmDelete("");
        await loadClosures();
      }
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }

  const dayOptions = (
    <>
      {dayKeys.map((k) => (
        <option key={k} value={k}>
          {fullDayText(k)}
        </option>
      ))}
    </>
  );
  const timeSelectOptions = (
    <>
      {timeOptions.map((t) => (
        <option key={t.value} value={t.value}>
          {t.label}
        </option>
      ))}
    </>
  );

  return (
    <>
      <PageHeader
        title="تعطیلی‌ها"
        description="روز یا ساعت‌هایی که کلینیک بسته است. در این زمان‌ها هیچ‌کس نمی‌تواند نوبت بگیرد."
      />
      <section className="section">
        <div className="container grid gap-6">
          <div className="form-panel form-grid">
            <h2 className="field-full">ثبت تعطیلی جدید</h2>

            <fieldset className="field-full">
              <legend>نوع تعطیلی</legend>
              <label className="me-4">
                <input
                  type="radio"
                  name="mode"
                  checked={mode === "days"}
                  onChange={() => setMode("days")}
                />{" "}
                کل روز (یک یا چند روز)
              </label>
              <label>
                <input
                  type="radio"
                  name="mode"
                  checked={mode === "hours"}
                  onChange={() => setMode("hours")}
                />{" "}
                چند ساعت از یک روز
              </label>
            </fieldset>

            {mode === "days" ? (
              <>
                <label className="field">
                  از روز
                  <select
                    value={from}
                    onChange={(e) => {
                      setFrom(e.target.value);
                      if (to < e.target.value) setTo(e.target.value);
                    }}
                  >
                    {dayOptions}
                  </select>
                </label>
                <label className="field">
                  تا روز (همان روز را هم می‌بندد)
                  <select value={to} onChange={(e) => setTo(e.target.value)}>
                    {dayOptions}
                  </select>
                </label>
              </>
            ) : (
              <>
                <label className="field field-full">
                  روز
                  <select value={day} onChange={(e) => setDay(e.target.value)}>
                    {dayOptions}
                  </select>
                </label>
                <label className="field">
                  از ساعت
                  <select value={start} onChange={(e) => setStart(e.target.value)}>
                    {timeSelectOptions}
                  </select>
                </label>
                <label className="field">
                  تا ساعت
                  <select value={end} onChange={(e) => setEnd(e.target.value)}>
                    {timeSelectOptions}
                  </select>
                </label>
              </>
            )}

            {therapists.length > 1 && (
              <label className="field field-full">
                برای چه کسی
                <select
                  value={therapist}
                  onChange={(e) => setTherapist(e.target.value)}
                >
                  <option value="all">همه درمانگران (کل کلینیک)</option>
                  {therapists.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.full_name}
                    </option>
                  ))}
                </select>
              </label>
            )}

            <label className="field field-full">
              دلیل (اختیاری، فقط کارکنان می‌بینند)
              <input
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                maxLength={200}
                autoComplete="off"
              />
            </label>
            <p className="field-full text-xs text-muted-foreground">
              بیمار هیچ دلیلی نمی‌بیند؛ فقط می‌بیند که آن روز یا ساعت قابل
              رزرو نیست.
            </p>

            {conflicts && (
              <div className="field-full rounded-md border border-red-300 bg-red-50 p-3">
                <strong>
                  در این بازه {faNumber.format(conflicts.length)} نوبت ثبت‌شده
                  هست.
                </strong>
                <p className="text-sm">
                  ثبت تعطیلی این نوبت‌ها را لغو نمی‌کند. بعد از ثبت، خودتان از
                  صفحه «نوبت‌ها» آن‌ها را لغو کنید و به بیمار خبر بدهید.
                </p>
                <ul className="mt-2 grid gap-1 text-sm">
                  {conflicts.map((c) => (
                    <li key={c.id}>
                      {persianDate(c.starts_at)}، {persianTime(c.starts_at)} —{" "}
                      {c.patient_name} (<bdi dir="ltr">{c.phone}</bdi>) —{" "}
                      <span
                        className={`rounded px-2 py-0.5 text-xs ${statusLook(c.status).badge}`}
                      >
                        {statusLook(c.status).label}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button onClick={create} disabled={busy}>
                    بله، تعطیلی ثبت شود
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setConflicts(null)}
                    disabled={busy}
                  >
                    انصراف
                  </Button>
                </div>
              </div>
            )}

            {!conflicts && (
              <Button
                type="button"
                onClick={check}
                disabled={busy}
                className="field-full"
              >
                {busy ? "در حال بررسی..." : "ثبت تعطیلی"}
              </Button>
            )}
          </div>

          <div>
            <h2>تعطیلی‌های آینده</h2>
            {closures.length === 0 ? (
              <p>تعطیلی ثبت‌شده‌ای وجود ندارد.</p>
            ) : (
              <ul className="grid gap-2">
                {closures.map((c) => (
                  <li
                    key={c.id}
                    className="rounded-md border border-yellow-300 bg-yellow-50 p-3"
                  >
                    <strong>{describe(c)}</strong>
                    <p className="text-sm">
                      {c.therapist_name
                        ? `فقط برای ${c.therapist_name}`
                        : "کل کلینیک"}
                      {c.reason ? ` · دلیل: ${c.reason}` : ""}
                    </p>
                    {confirmDelete === c.id ? (
                      <div className="mt-2 flex flex-wrap gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-red-400 text-red-800"
                          disabled={busy}
                          onClick={() => remove(c.id)}
                        >
                          بله، حذف شود
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={busy}
                          onClick={() => setConfirmDelete("")}
                        >
                          انصراف
                        </Button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        className="mt-2"
                        disabled={busy}
                        onClick={() => setConfirmDelete(c.id)}
                      >
                        حذف تعطیلی
                      </Button>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
