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
