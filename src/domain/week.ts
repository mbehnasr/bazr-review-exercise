/**
 * The Bazr week starts on Saturday, in Tehran time. Every "once a week" rule uses this file.
 */

const WEEKDAY_FROM_SATURDAY: Record<string, number> = {
  Sat: 0,
  Sun: 1,
  Mon: 2,
  Tue: 3,
  Wed: 4,
  Thu: 5,
  Fri: 6,
};

const parts = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  weekday: "short",
});

/** The Saturday that starts the week of `at`, as "YYYY-MM-DD" (Gregorian, Tehran). */
export function weekStart(at: Date): string {
  const p = Object.fromEntries(parts.formatToParts(at).map((x) => [x.type, x.value]));
  const day = new Date(Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day)));
  day.setUTCDate(day.getUTCDate() - WEEKDAY_FROM_SATURDAY[p.weekday!]!);
  return day.toISOString().slice(0, 10);
}

export function sameWeek(a: Date, b: Date): boolean {
  return weekStart(a) === weekStart(b);
}
