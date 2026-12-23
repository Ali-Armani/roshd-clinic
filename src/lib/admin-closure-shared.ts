// Types and the date rules for closures. Pure code (no database), used by the
// server functions and tested on its own.
import { shiftDayKey, todayKey } from "./calendar";

export type AdminClosure = {
  id: string;
  therapist_id: string | null;
  therapist_name: string; // empty = the whole clinic
  starts_at: string;
  ends_at: string;
  reason: string;
};

export type ClosureInput =
  | { mode: "days"; from: string; to: string }
  | { mode: "hours"; day: string; start: string; end: string };

const MAX_DAYS = 366;

// A real calendar day (rejects things like 2026-13-45 or 2026-02-31).
function validDay(key: string): boolean {
  const d = new Date(`${key}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === key;
}

// Turns what the secretary chose into exact moments (Tehran time, fixed +03:30).
// "days": from the start of the first day to the start of the day after the last day.
export function closureRange(
  i: ClosureInput,
  now: Date = new Date(),
  today: string = todayKey(),
): { startsAt: string; endsAt: string } | { error: string } {
  if (i.mode === "days") {
    if (!validDay(i.from) || !validDay(i.to)) return { error: "تاریخ معتبر نیست." };
    if (i.to < i.from) return { error: "روز پایان نمی‌تواند قبل از روز شروع باشد." };
    if (i.from < today) {
      return { error: "تعطیلی را برای روزهای گذشته نمی‌شود ثبت کرد." };
    }
    const startsAt = new Date(`${i.from}T00:00:00+03:30`);
    const endsAt = new Date(`${shiftDayKey(i.to, 1)}T00:00:00+03:30`);
    if (Number.isNaN(startsAt.getTime()) || Number.isNaN(endsAt.getTime())) {
      return { error: "تاریخ معتبر نیست." };
    }
    if (endsAt.getTime() - startsAt.getTime() > MAX_DAYS * 86_400_000) {
      return { error: "حداکثر یک سال را می‌شود یک‌جا بست." };
    }
    return { startsAt: startsAt.toISOString(), endsAt: endsAt.toISOString() };
  }
  if (!validDay(i.day)) return { error: "تاریخ معتبر نیست." };
  if (i.day < today) {
    return { error: "تعطیلی را برای روزهای گذشته نمی‌شود ثبت کرد." };
  }
  if (i.end <= i.start) {
    return { error: "ساعت پایان باید بعد از ساعت شروع باشد." };
  }
  const startsAt = new Date(`${i.day}T${i.start}:00+03:30`);
  const endsAt = new Date(`${i.day}T${i.end}:00+03:30`);
  if (Number.isNaN(startsAt.getTime()) || Number.isNaN(endsAt.getTime())) {
    return { error: "تاریخ یا ساعت معتبر نیست." };
  }
  if (endsAt.getTime() <= now.getTime()) {
    return { error: "این بازه گذشته است." };
  }
  return { startsAt: startsAt.toISOString(), endsAt: endsAt.toISOString() };
}
