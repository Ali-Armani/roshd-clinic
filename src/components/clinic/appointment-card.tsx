import { useState } from "react";
import { Button } from "@/components/ui/button";
import { faNumber, persianDate, persianTime } from "@/lib/clinic";
import type { AdminAppointment } from "@/lib/admin-types";

type Look = { label: string; box: string; badge: string };

// Each status has its own color AND a text label (color is never the only signal).
const looks: Record<string, Look> = {
  pending: {
    label: "در انتظار تأیید",
    box: "border-sky-300 bg-sky-50",
    badge: "bg-sky-100 text-sky-900",
  },
  confirmed: {
    label: "تأییدشده",
    box: "border-emerald-300 bg-emerald-50",
    badge: "bg-emerald-100 text-emerald-900",
  },
  cancelled: {
    label: "لغوشده",
    box: "border-red-300 bg-red-50",
    badge: "bg-red-100 text-red-800",
  },
  completed: {
    label: "انجام‌شده",
    box: "border-slate-300 bg-slate-50",
    badge: "bg-slate-200 text-slate-800",
  },
};
const fallback: Look = {
  label: "نامشخص",
  box: "border-slate-300",
  badge: "bg-slate-200 text-slate-800",
};

export const statusLook = (status: string): Look =>
  looks[status] ?? { ...fallback, label: status };

const visitLabel: Record<string, string> = {
  child: "کودک",
  adult: "بزرگسال",
};
const sourceLabel: Record<string, string> = {
  online: "آنلاین",
  walk_in: "حضوری",
  phone: "تلفنی",
};

export function AppointmentCard({
  a,
  showDate = false,
  busy,
  onConfirm,
  onCancel,
}: {
  a: AdminAppointment;
  showDate?: boolean;
  busy: boolean;
  onConfirm: (id: string) => void;
  onCancel: (id: string, reason: string) => void;
}) {
  const [cancelling, setCancelling] = useState(false);
  const [reason, setReason] = useState("");
  const look = statusLook(a.status);
  const cancelled = a.status === "cancelled";
  const canConfirm = a.status === "pending";
  const canCancel = a.status === "pending" || a.status === "confirmed";

  return (
    <li className={`rounded-md border p-3 ${look.box}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong className={cancelled ? "line-through opacity-70" : ""}>
          {showDate ? `${persianDate(a.starts_at)}، ` : ""}
          {persianTime(a.starts_at)} — {a.patient_name}
        </strong>
        <span className={`rounded px-2 py-1 text-xs ${look.badge}`}>
          {look.label}
        </span>
      </div>
      <p className="text-sm">
        تلفن: <bdi dir="ltr">{faNumber(a.phone)}</bdi> · {a.service_title} ·{" "}
        {visitLabel[a.visit_type] ?? a.visit_type} · درمانگر: {a.therapist_name}{" "}
        · ثبت: {sourceLabel[a.source] ?? a.source}
      </p>
      {a.public_note && <p className="text-sm">توضیح: {a.public_note}</p>}
      {cancelled && a.cancel_reason && (
        <p className="text-sm">دلیل لغو: {a.cancel_reason}</p>
      )}

      {(canConfirm || canCancel) && !cancelling && (
        <div className="mt-2 flex flex-wrap gap-2">
          {canConfirm && (
            <Button size="sm" disabled={busy} onClick={() => onConfirm(a.id)}>
              تأیید نوبت
            </Button>
          )}
          {canCancel && (
            <Button
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => setCancelling(true)}
            >
              لغو نوبت
            </Button>
          )}
        </div>
      )}

      {cancelling && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <input
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            maxLength={300}
            placeholder="دلیل لغو (اختیاری)"
            aria-label="دلیل لغو"
            className="min-w-48 flex-1 rounded-md border px-2 py-1 text-sm"
          />
          <Button
            size="sm"
            variant="outline"
            disabled={busy}
            className="border-red-400 text-red-800"
            onClick={() => {
              onCancel(a.id, reason.trim());
              setCancelling(false);
              setReason("");
            }}
          >
            بله، لغو شود
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={busy}
            onClick={() => setCancelling(false)}
          >
            انصراف
          </Button>
        </div>
      )}
    </li>
  );
}
