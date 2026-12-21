import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { AppointmentCard } from "@/components/clinic/appointment-card";
import { pageHead, faNumber } from "@/lib/clinic";
import {
  adminCancelAppointment,
  adminConfirmAppointment,
  adminDayAppointments,
  adminPendingAppointments,
} from "@/lib/admin-appointments.functions";
import { isUnauthorized, shiftDayKey, todayKey } from "@/lib/admin-client";
import type { AdminAppointment } from "@/lib/admin-types";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => pageHead("نوبت‌ها", "مدیریت نوبت‌های کلینیک رشد."),
  component: AdminHome,
});

// Persian date with weekday, e.g. "دوشنبه ۳۰ آذر ۱۴۰۵". Days are Tehran days.
const dayText = (key: string, withYear = true) =>
  new Intl.DateTimeFormat("fa-IR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    ...(withYear ? { year: "numeric" as const } : {}),
    timeZone: "Asia/Tehran",
  }).format(new Date(`${key}T12:00:00+03:30`));

function AdminHome() {
  const [date, setDate] = useState(todayKey);
  const [day, setDay] = useState<AdminAppointment[]>([]);
  const [pending, setPending] = useState<AdminAppointment[]>([]);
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

  useEffect(() => {
    void load(date);
  }, [date]);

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
        await load(date);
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
  // 7 days back (to check what happened) and 30 days ahead (the booking range).
  const dayOptions = Array.from({ length: 38 }, (_, i) =>
    shiftDayKey(today, i - 7),
  );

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
              <h2>
                در انتظار تأیید ({faNumber(String(pending.length))})
              </h2>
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

          <div>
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
              <label className="flex items-center gap-2 text-sm">
                تقویم نوبت‌ها
                <select
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="rounded-md border px-2 py-1 text-sm"
                >
                  {dayOptions.map((k) => (
                    <option key={k} value={k}>
                      {dayText(k, false)}
                      {k === today
                        ? " (امروز)"
                        : k === tomorrow
                          ? " (فردا)"
                          : ""}
                    </option>
                  ))}
                </select>
              </label>
              <h2 className="m-0">{dayText(date)}</h2>
            </div>
            {loading ? (
              <p>در حال بارگذاری...</p>
            ) : day.length === 0 ? (
              <p>برای این روز نوبتی ثبت نشده است.</p>
            ) : (
              <ul className="mt-3 grid gap-2">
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
