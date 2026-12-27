const MS_PER_DAY = 86_400_000;
const SHORT_WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

function parseIsoParts(iso: string): [number, number, number] {
  const [y, m, d] = iso.split('-').map(Number);
  return [y, m, d];
}

function toUtcMs(iso: string): number {
  const [y, m, d] = parseIsoParts(iso);
  return Date.UTC(y, m - 1, d);
}

/**
 * Formats the local calendar date as YYYY-MM-DD without using UTC conversion.
 */
export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Returns whole calendar day difference (toIso - fromIso), immune to DST.
 */
export function diffCalendarDays(fromIso: string, toIso: string): number {
  return Math.round((toUtcMs(toIso) - toUtcMs(fromIso)) / MS_PER_DAY);
}

/**
 * Adds deltaDays calendar days to an ISO YYYY-MM-DD date string using UTC math.
 */
export function addCalendarDays(iso: string, deltaDays: number): string {
  const [y, m, d] = parseIsoParts(iso);
  const dt = new Date(Date.UTC(y, m - 1, d + deltaDays));
  const year = dt.getUTCFullYear();
  const month = String(dt.getUTCMonth() + 1).padStart(2, '0');
  const day = String(dt.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * "This week" = last 7 calendar days including today and the 6 days before it.
 */
export function isWithinThisWeek(
  dateStr: string,
  todayStr: string = getTodayIsoDate()
): boolean {
  const weekStart = addCalendarDays(todayStr, -6);
  return dateStr >= weekStart && dateStr <= todayStr;
}

/**
 * "Previous week" = [today - 13d .. today - 7d] inclusive.
 */
export function isWithinPreviousWeek(
  dateStr: string,
  todayStr: string = getTodayIsoDate()
): boolean {
  const prevStart = addCalendarDays(todayStr, -13);
  const prevEnd = addCalendarDays(todayStr, -7);
  return dateStr >= prevStart && dateStr <= prevEnd;
}

/**
 * "This month" = matching YYYY-MM prefix with todayStr.
 */
export function isWithinThisMonth(
  dateStr: string,
  todayStr: string = getTodayIsoDate()
): boolean {
  return dateStr.slice(0, 7) === todayStr.slice(0, 7);
}

/**
 * Short 3-letter weekday label for a YYYY-MM-DD date.
 */
export function formatShortWeekday(iso: string): string {
  const [y, m, d] = parseIsoParts(iso);
  const dayIndex = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return SHORT_WEEKDAYS[dayIndex];
}
