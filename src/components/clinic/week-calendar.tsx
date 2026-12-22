import {
  WEEK_COLUMNS,
  buildWeeks,
  jalali,
  monthYearText,
  todayKey,
  weekdayIndex,
} from "@/lib/calendar";

// How a day looks:
//  free        white              a normal day
//  unavailable light yellow       nothing can be booked (past day, or no free time)
//  full        light purple       fully booked (admin calendar)
//  past        light gray         a past day you can still open (admin calendar)
//  outside     dark gray          not part of the shown range
export type CalendarTone = "free" | "unavailable" | "full" | "past" | "outside";
export type CalendarCell = {
  enabled: boolean;
  tone: CalendarTone;
  count?: number; // appointments on that day (admin calendar only)
  full?: boolean; // adds the word "پر" (admin calendar only)
};

const faCount = new Intl.NumberFormat("fa-IR");

const toneClass: Record<CalendarTone, string> = {
  free: "bg-white hover:bg-slate-100",
  past: "bg-slate-50 text-slate-600 hover:bg-slate-100",
  unavailable: "bg-yellow-100 text-yellow-900/70",
  full: "bg-purple-100 text-purple-900 hover:bg-purple-200",
  outside: "bg-slate-100 text-slate-300",
};

// Weekly calendar: one column per weekday (Saturday first, no Friday), one row per
// week. Columns have equal fixed widths, so every date stays under its own weekday
// however long the month name is. Long text wraps inside its own cell.
export function WeekCalendar({
  firstKey,
  lastKey,
  selected,
  getCell,
  onSelect,
  caption,
}: {
  firstKey: string;
  lastKey: string;
  selected: string;
  getCell: (key: string) => CalendarCell;
  onSelect: (key: string) => void;
  caption: string;
}) {
  const today = todayKey();
  const weeks = buildWeeks(firstKey, lastKey);

  return (
    <div className="overflow-x-auto">
      <table
        dir="rtl"
        className="w-full min-w-[21rem] table-fixed border-collapse text-center"
      >
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            {WEEK_COLUMNS.map((name) => (
              <th
                key={name}
                scope="col"
                className="border bg-slate-100 px-0.5 py-2 text-xs font-semibold sm:px-1 sm:text-sm"
              >
                {name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week[0]}>
              {week.map((key) => {
                const cell = getCell(key);
                const j = jalali(key);
                const isSelected = key === selected && cell.enabled;
                const weekday = WEEK_COLUMNS[weekdayIndex(key)] ?? "";
                const countText =
                  cell.count === undefined
                    ? ""
                    : cell.count > 0
                      ? `، ${faCount.format(cell.count)} نوبت ثبت\u200cشده`
                      : "، بدون نوبت";
                const label = `${weekday} ${j.day} ${j.month} ${j.year}${countText}${cell.full ? "، پر" : ""}${cell.enabled ? "" : "، قابل انتخاب نیست"}`;
                return (
                  <td key={key} className="h-px border p-0 align-top">
                    <button
                      type="button"
                      disabled={!cell.enabled}
                      aria-pressed={isSelected}
                      aria-current={key === today ? "date" : undefined}
                      aria-label={label}
                      title={label}
                      onClick={() => onSelect(key)}
                      className={`flex h-full min-h-[4.25rem] w-full flex-col items-center justify-start gap-0.5 px-0.5 py-2 sm:px-1 text-center disabled:cursor-not-allowed ${isSelected ? "bg-primary text-primary-foreground" : toneClass[cell.tone]} ${key === today ? "ring-2 ring-inset ring-primary/60" : ""}`}
                    >
                      <span className="text-lg font-semibold leading-tight">
                        {j.day}
                      </span>
                      <span className="text-xs leading-tight">
                        {monthYearText(key)}
                      </span>
                      {cell.count !== undefined &&
                        (cell.count > 0 ? (
                          <span className="mt-0.5 text-xs leading-tight">
                            <strong
                              className={`text-sm font-bold ${isSelected ? "" : "text-orange-700"}`}
                            >
                              {faCount.format(cell.count)}
                            </strong>
                            {" نوبت ثبت\u200cشده"}
                          </span>
                        ) : (
                          <span className="mt-0.5 text-xs leading-tight opacity-60">
                            بدون نوبت
                          </span>
                        ))}
                      {cell.full && (
                        <span className="text-xs font-semibold leading-tight">
                          پر
                        </span>
                      )}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
