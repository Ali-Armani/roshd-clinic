// Small helpers for admin pages (browser side).
// The calendar helpers live in calendar.ts; they are re-exported here for the admin pages.
export {
  WEEK_COLUMNS,
  buildWeeks,
  shiftDayKey,
  tehranKey,
  todayKey,
  weekdayIndex,
} from "@/lib/calendar";

// A server function throws "Unauthorized" when the session has ended.
export function isUnauthorized(error: unknown): boolean {
  return error instanceof Error && /unauthorized/i.test(error.message);
}
