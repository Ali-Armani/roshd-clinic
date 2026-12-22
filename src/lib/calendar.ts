// Calendar helpers shared by the admin panel and the public booking page.
// Days are Tehran days written as YYYY-MM-DD. Safe for the server and the browser.

// Today's date in Tehran.
export function todayKey(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(
    new Date(),
  );
}

// Moves a day key forward or back by whole days.
export function shiftDayKey(key: string, days: number): string {
  const d = new Date(`${key}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// The Tehran day of a moment (an ISO time string).
export function tehranKey(iso: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(
    new Date(iso),
  );
}

// Column titles, right to left. The week starts on Saturday. Friday has no column
// because the clinic is closed. "سه‌شنبه" needs the half-space (\u200c), not a normal space.
export const WEEK_COLUMNS = [
  "شنبه",
  "یکشنبه",
  "دوشنبه",
  "سه\u200cشنبه",
  "چهارشنبه",
  "پنجشنبه",
] as const;

// 0 = Saturday ... 5 = Thursday, 6 = Friday.
export function weekdayIndex(key: string): number {
  const sundayFirst = new Date(`${key}T12:00:00Z`).getUTCDay(); // 0 = Sunday
  return (sundayFirst + 1) % 7;
}

// Weeks (rows) of 6 days, Saturday to Thursday, from the week of firstKey
// to the week of lastKey.
export function buildWeeks(firstKey: string, lastKey: string): string[][] {
  const weeks: string[][] = [];
  let weekStart = shiftDayKey(firstKey, -weekdayIndex(firstKey));
  while (weekStart <= lastKey) {
    weeks.push(Array.from({ length: 6 }, (_, i) => shiftDayKey(weekStart, i)));
    weekStart = shiftDayKey(weekStart, 7);
  }
  return weeks;
}

const parts = new Intl.DateTimeFormat("fa-IR", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Tehran",
});

// The Persian-calendar pieces of a day. We join them ourselves, because the
// browser's own "month + year" pattern puts the year first, which reads backwards
// in a right-to-left page ("۱۴۰۵ دی" instead of "دی ۱۴۰۵").
export function jalali(key: string) {
  const list = parts.formatToParts(new Date(`${key}T12:00:00+03:30`));
  const get = (type: string) => list.find((p) => p.type === type)?.value ?? "";
  return {
    weekday: get("weekday"),
    day: get("day"),
    month: get("month"),
    year: get("year"),
  };
}

// "دی ۱۴۰۵"
export function monthYearText(key: string): string {
  const j = jalali(key);
  return `${j.month} ${j.year}`;
}

// "سه‌شنبه ۱ دی"
export function shortDayText(key: string): string {
  const j = jalali(key);
  return `${j.weekday} ${j.day} ${j.month}`;
}

// "سه‌شنبه ۱ دی ۱۴۰۵"
export function fullDayText(key: string): string {
  const j = jalali(key);
  return `${j.weekday} ${j.day} ${j.month} ${j.year}`;
}
