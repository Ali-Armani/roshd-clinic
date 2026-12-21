import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/clinic/clinic-shell";
import { AppointmentCard } from "@/components/clinic/appointment-card";
import { pageHead, persianDate, faNumber } from "@/lib/clinic";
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

function AdminHome() {
  const [date, setDate] = useState(todayKey);
  const [day, setDay] = useState<AdminAppointment[]>([]);
  const [pending, setPending] = useState<AdminAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  function fail(e: unknown) {
    if (isUnauthorized(e)) {
      window.location.assign("/admin/login");
      return;
    }
    toast.error("انجام کار ممکن نشد. دوباره تلاش کنید.");
  }

  async function load(forDate: string) {
    setLoading(true);
    try {
      const [d, p] = await Promise.all([
        adminDayAppointments({ data: { date: forDate } }),
        adminPendingAppointments(),
      ]);
      setDay(d);
      setPending(p);
    } catch (e) {
      fail(e);
    } finally {
      setLoading(false);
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
                variant="outline"
                size="sm"
                onClick={() => setDate((d) => shiftDayKey(d, 1))}
              >
                روز بعد
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDate(todayKey())}
              >
                امروز
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDate((d) => shiftDayKey(d, -1))}
              >
                روز قبل
              </Button>
              <h2 className="m-0">{persianDate(`${date}T12:00:00+03:30`)}</h2>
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
