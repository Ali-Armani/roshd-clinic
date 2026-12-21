// Small helpers for admin pages (browser side).

// A server function throws "Unauthorized" when the session has ended.
export function isUnauthorized(error: unknown): boolean {
  return error instanceof Error && /unauthorized/i.test(error.message);
}

// Today's date in Tehran as YYYY-MM-DD.
export function todayKey(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tehran" }).format(
    new Date(),
  );
}

// Moves a YYYY-MM-DD key forward or back by whole days.
export function shiftDayKey(key: string, days: number): string {
  const d = new Date(`${key}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

// The Tehran calendar day (YYYY-MM-DD) of a moment.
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
