import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { AppointmentCard } from "@/components/clinic/appointment-card";
import {
  WeekCalendar,
  type CalendarCell,
} from "@/components/clinic/week-calendar";
import { pageHead } from "@/lib/clinic";
import {
  adminCalendarSummary,
  adminCancelAppointment,
  adminConfirmAppointment,
  adminDayAppointments,
  adminPendingAppointments,
} from "@/lib/admin-appointments.functions";
import { isUnauthorized, shiftDayKey, todayKey } from "@/lib/admin-client";
import { fullDayText, shortDayText } from "@/lib/calendar";
import type { AdminAppointment, AdminDaySummary } from "@/lib/admin-types";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => pageHead("نوبت‌ها", "مدیریت نوبت‌های کلینیک رشد."),
  component: AdminHome,
});

const faCount = new Intl.NumberFormat("fa-IR");

// Explains the calendar colors. The color name is written too, not only shown.
const legend = [
  {
    box: "border-purple-300 bg-purple-100",
    text: "بنفش: همه وقت\u200cها پر شده",
  },
  {
    box: "border-yellow-300 bg-yellow-100",
    text: "زرد: تعطیل",
  },
  { box: "border-slate-300 bg-slate-50", text: "خاکستری: روزهای گذشته" },
];

function AdminHome() {
  const [date, setDate] = useState(todayKey);
  const [day, setDay] = useState<AdminAppointment[]>([]);
  const [pending, setPending] = useState<AdminAppointment[]>([]);
  const [summary, setSummary] = useState<Map<string, AdminDaySummary>>(
    new Map(),
  );
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  // Only the newest request may update the page (a slow old answer must not win).
  const latest = useRef(0);

  function fail(e: unknown) {
    if (isUnauthorized(e)) {
      window.location.assign("/admin/login");
      return;
    }
    toast.error("انجام کار ممکن نشد. دوباره تلاش کنید.");
  }

  async function load(forDate: string) {
    const id = ++latest.current;
    setLoading(true);
    try {
      const [d, p] = await Promise.all([
        adminDayAppointments({ data: { date: forDate } }),
        adminPendingAppointments(),
      ]);
      if (id !== latest.current) return;
      setDay(d);
      setPending(p);
    } catch (e) {
      if (id === latest.current) fail(e);
    } finally {
      if (id === latest.current) setLoading(false);
    }
  }

  async function loadSummary() {
    try {
      const rows = await adminCalendarSummary();
      setSummary(new Map(rows.map((r) => [r.date, r])));
    } catch (e) {
      fail(e);
    }
  }

  useEffect(() => {
    void load(date);
  }, [date]);

  useEffect(() => {
    void loadSummary();
  }, []);

  async function run(
    action: () => Promise<{ error: string | null }>,
    success: string,
  ) {
    setBusy(true);
    try {
      const r = await action();
      if (r.error) {
        toast.error(r.error);
      } else {
        toast.success(success);
        await Promise.all([load(date), loadSummary()]);
      }
    } catch (e) {
      fail(e);
    } finally {
      setBusy(false);
    }
  }

  const confirm = (id: string) =>
    run(() => adminConfirmAppointment({ data: { id } }), "نوبت تأیید شد.");
  const cancel = (id: string, reason: string) =>
    run(
      () => adminCancelAppointment({ data: { id, reason } }),
      "نوبت لغو شد و ساعت آن آزاد شد.",
    );

  const today = todayKey();
  const tomorrow = shiftDayKey(today, 1);
  const firstKey = shiftDayKey(today, -7); // 7 days back, 30 days ahead
  const lastKey = shiftDayKey(today, 30);
  const dayOptions = Array.from({ length: 38 }, (_, i) =>
    shiftDayKey(today, i - 7),
  );

  // Day colors: purple = fully booked, yellow = nothing can be booked and nothing
  // is booked, gray = past day, white = normal day. Today is never "full" here,
  // because after working hours today has no free times left either.
  const getCell = (key: string): CalendarCell => {
    const s = summary.get(key);
    if (!s) return { enabled: false, tone: "outside" };
    if (key < today) return { enabled: true, tone: "past", count: s.count };
    if (key > today && s.count > 0 && !s.free) {
      return { enabled: true, tone: "full", count: s.count, full: true };
    }
    if (key !== today && !s.free && s.count === 0) {
      return { enabled: true, tone: "unavailable", count: 0 };
    }
    return { enabled: true, tone: "free", count: s.count };
  };

  return (
    <>
      <PageHeader
        title="نوبت‌ها"
        description="درخواست‌های در انتظار تأیید و نوبت‌های هر روز."
      />
      <section className="section">
        <div className="container grid gap-6">
          <p>
            <Button asChild>
              <Link to="/admin/new">ثبت نوبت جدید (حضوری یا تلفنی)</Link>
            </Button>
          </p>

          {pending.length > 0 && (
            <div>
              <h2>در انتظار تأیید ({faCount.format(pending.length)})</h2>
              <ul className="grid gap-2">
                {pending.map((a) => (
                  <AppointmentCard
                    key={a.id}
                    a={a}
                    showDate
                    busy={busy}
                    onConfirm={confirm}
                    onCancel={cancel}
                  />
                ))}
              </ul>
            </div>
          )}

          <div className="grid gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Button
                size="sm"
                variant={date === today ? "default" : "outline"}
                onClick={() => setDate(todayKey())}
              >
                امروز
              </Button>
              <Button
                size="sm"
                variant={date === tomorrow ? "default" : "outline"}
                onClick={() => setDate(shiftDayKey(todayKey(), 1))}
              >
                فردا
              </Button>
              <select
                aria-label="انتخاب روز"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="rounded-md border px-2 py-1 text-sm"
              >
                {dayOptions.map((k) => (
                  <option key={k} value={k}>
                    {shortDayText(k)}
                    {k === today ? " (امروز)" : k === tomorrow ? " (فردا)" : ""}
                  </option>
                ))}
              </select>
            </div>

            {summary.size === 0 ? (
              <p>در حال بارگذاری تقویم...</p>
            ) : (
              <>
                <WeekCalendar
                  firstKey={firstKey}
                  lastKey={lastKey}
                  selected={date}
                  getCell={getCell}
                  onSelect={setDate}
                  caption="تقویم نوبت‌ها: تعداد نوبت‌های هر روز"
                />
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {legend.map((item) => (
                    <li key={item.text} className="flex items-center gap-1">
                      <span
                        aria-hidden="true"
                        className={`inline-block h-3 w-3 rounded-sm border ${item.box}`}
                      />
                      {item.text}
                    </li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="m-0">{fullDayText(date)}</h2>
            {loading ? (
              <p>در حال بارگذاری...</p>
            ) : day.length === 0 ? (
              <p>برای این روز نوبتی ثبت نشده است.</p>
            ) : (
              <ul className="grid gap-2">
                {day.map((a) => (
                  <AppointmentCard
                    key={a.id}
                    a={a}
                    busy={busy}
                    onConfirm={confirm}
                    onCancel={cancel}
                  />
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
