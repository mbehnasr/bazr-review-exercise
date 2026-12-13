/** Rules for «ثبت وزن»: once a week, and the change since the previous log. */

/** Start of the current week (00:00 on the first day of the week). */
export function startOfWeek(now: Date): Date {
  const start = new Date(now);
  start.setUTCHours(0, 0, 0, 0);
  start.setUTCDate(start.getUTCDate() - start.getUTCDay());
  return start;
}

/** One log per week: true when the last log was before this week started. */
export function canLogThisWeek(lastLoggedAt: Date | null, now: Date): boolean {
  if (!lastLoggedAt) return true;
  return lastLoggedAt.getTime() < startOfWeek(now).getTime();
}

/** Change since the previous log, rounded to 0.1 kg. Null for the first log. */
export function weeklyChange(previousKg: number | null, currentKg: number): number | null {
  if (previousKg === null) return null;
  return Math.round((currentKg - previousKg) * 10) / 10;
}
