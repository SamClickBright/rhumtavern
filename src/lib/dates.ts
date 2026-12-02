/** Date helpers that work in the venue's timezone, not the server's or visitor's. */

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Today's date in `timeZone` as YYYY-MM-DD. */
export function todayIn(timeZone: string, now: Date = new Date()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}

/** Current hour (0 – 23) in `timeZone`. */
export function hourIn(timeZone: string, now: Date = new Date()): number {
  const h = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", hourCycle: "h23" }).format(now);
  return Number(h);
}

export function isIsoDate(value: string): boolean {
  const m = ISO_DATE.exec(value);
  if (!m) return false;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCFullYear() === +m[1] && d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3];
}

function toUtc(iso: string): number {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d);
}

/** Whole days from `from` to `to` (both YYYY-MM-DD). */
export function daysBetween(from: string, to: string): number {
  return Math.round((toUtc(to) - toUtc(from)) / 86_400_000);
}

export function addDays(iso: string, days: number): string {
  return new Date(toUtc(iso) + days * 86_400_000).toISOString().slice(0, 10);
}

/** 0 = Sunday … 6 = Saturday. */
export function weekdayOf(iso: string): number {
  return new Date(toUtc(iso)).getUTCDay();
}

/** "Tuesday 1 December 2026" (UTC-safe, date-only). */
export function formatLongDate(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(toUtc(iso)));
}

/** "June 2027" (UTC-safe, date-only). */
export function formatMonthYear(iso: string): string {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "long", year: "numeric" }).format(new Date(toUtc(iso)));
}

export function formatParts(iso: string) {
  const d = new Date(toUtc(iso));
  const fmt = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o }).format(d);
  return {
    weekdayShort: fmt({ weekday: "short" }),
    weekdayLong: fmt({ weekday: "long" }),
    dayMonth: fmt({ day: "numeric", month: "short" }),
    day: fmt({ day: "numeric" }),
    monthShort: fmt({ month: "short" }),
    monthLong: fmt({ month: "long" }),
  };
}

/** Calls requested for "today" are only offered before this hour. */
const SAME_DAY_CUTOFF_HOUR = 15;

/** Upcoming days the team makes callbacks, in the venue timezone. */
export function upcomingCallbackDays(
  timeZone: string,
  weekdays: number[],
  count: number,
  now: Date = new Date(),
): string[] {
  const today = todayIn(timeZone, now);
  const days: string[] = [];
  const startOffset = hourIn(timeZone, now) < SAME_DAY_CUTOFF_HOUR ? 0 : 1;
  for (let i = startOffset; days.length < count && i < 30; i++) {
    const day = addDays(today, i);
    if (weekdays.includes(weekdayOf(day))) days.push(day);
  }
  return days;
}
