/*
 * Calendar-day helpers for DatePicker. A day is a plain `Date` at the start of
 * a local day; days are compared by year, month and date, never by timestamp,
 * and every move rebuilds the date from its calendar parts, so daylight-saving
 * changes and months of different lengths cannot shift a day.
 */

/** Day of the week as `Date#getDay` numbers it: 0 is Sunday, 6 is Saturday. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

/** The three numeric fields of a typed date. */
export type DateFieldPart = 'day' | 'month' | 'year';

/**
 * The local day with these calendar parts. Out-of-range parts roll over
 * (`month` 12 is January of the next year, `day` 0 the last day of the previous
 * month), and years below 100 are taken literally, unlike `new Date(y, m, d)`.
 */
export function createDay(year: number, month: number, day: number): Date {
  const date = new Date(0);
  date.setFullYear(year, month, day);
  // Where a day has no midnight (a daylight-saving gap) this is its first instant.
  date.setHours(0, 0, 0, 0);
  return date;
}

/** The same calendar day, without its time. */
export const startOfDay = (date: Date): Date =>
  createDay(date.getFullYear(), date.getMonth(), date.getDate());

/** A number that orders days and is equal for two instants of the same local day. */
export const dayKey = (date: Date): number =>
  date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();

/** Negative when `a` is an earlier day than `b`, zero on the same day, positive after. */
export const compareDays = (a: Date, b: Date): number => dayKey(a) - dayKey(b);

export const isSameDay = (a: Date | null | undefined, b: Date | null | undefined): boolean =>
  Boolean(a) && Boolean(b) && dayKey(a as Date) === dayKey(b as Date);

export const isSameMonth = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();

export const startOfMonth = (date: Date): Date => createDay(date.getFullYear(), date.getMonth(), 1);

export const daysInMonth = (year: number, month: number): number => createDay(year, month + 1, 0).getDate();

export const addDays = (date: Date, amount: number): Date =>
  createDay(date.getFullYear(), date.getMonth(), date.getDate() + amount);

/** Same day of another month; the day is pulled back when that month is shorter (31 Jan + 1 → 28/29 Feb). */
export function addMonths(date: Date, amount: number): Date {
  const first = createDay(date.getFullYear(), date.getMonth() + amount, 1);
  const day = Math.min(date.getDate(), daysInMonth(first.getFullYear(), first.getMonth()));
  return createDay(first.getFullYear(), first.getMonth(), day);
}

/** Same day of another year; 29 Feb lands on 28 Feb in a common year. */
export const addYears = (date: Date, amount: number): Date => addMonths(date, amount * 12);

/** Whole months from the month of `from` to the month of `to`; negative when `to` is earlier. */
export const monthDiff = (from: Date, to: Date): number =>
  (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth());

export const startOfWeek = (date: Date, weekStartsOn: Weekday): Date =>
  addDays(date, -((date.getDay() - weekStartsOn + 7) % 7));

export const endOfWeek = (date: Date, weekStartsOn: Weekday): Date =>
  addDays(startOfWeek(date, weekStartsOn), 6);

/**
 * The rows of a month: whole weeks from the one holding the 1st to the one
 * holding the last day, so the first and last rows may start or end in the
 * neighbouring months (and years). Four to six rows, as many as the month needs.
 */
export function monthWeeks(month: Date, weekStartsOn: Weekday): Date[][] {
  const year = month.getFullYear();
  const index = month.getMonth();
  const last = createDay(year, index, daysInMonth(year, index));
  const weeks: Date[][] = [];
  let cursor = startOfWeek(createDay(year, index, 1), weekStartsOn);
  while (compareDays(cursor, last) <= 0) {
    const start = cursor;
    weeks.push(Array.from({ length: 7 }, (_, offset) => addDays(start, offset)));
    cursor = addDays(cursor, 7);
  }
  return weeks;
}

/** The day itself, or the bound it falls outside of. */
export function clampDay(date: Date, min?: Date | null, max?: Date | null): Date {
  if (min && compareDays(date, min) < 0) return startOfDay(min);
  if (max && compareDays(date, max) > 0) return startOfDay(max);
  return date;
}

const pad = (value: number, length: number) => String(value).padStart(length, '0');

/** `YYYY-MM-DD` of the local day: the value a native date input submits. */
export const toISODate = (date: Date): string =>
  `${pad(date.getFullYear(), 4)}-${pad(date.getMonth() + 1, 2)}-${pad(date.getDate(), 2)}`;

/**
 * First day of the week of a locale, where the platform knows it
 * (`Intl.Locale` week information); Sunday, the day Figma draws first, elsewhere.
 */
export function localeWeekStart(locale?: string): Weekday {
  try {
    const resolved = new Intl.Locale(
      locale ?? new Intl.DateTimeFormat().resolvedOptions().locale,
    ) as Intl.Locale & {
      getWeekInfo?: () => { firstDay?: number };
      weekInfo?: { firstDay?: number };
    };
    const firstDay = (resolved.getWeekInfo?.() ?? resolved.weekInfo)?.firstDay;
    // Intl counts Monday as 1 and Sunday as 7.
    if (typeof firstDay === 'number' && firstDay >= 1 && firstDay <= 7) return (firstDay % 7) as Weekday;
  } catch {
    // An unknown locale falls through to the default.
  }
  return 0;
}

/** The order a locale writes day, month and year in: `['month', 'day', 'year']` for en-US. */
export function dateFieldOrder(locale?: string): DateFieldPart[] {
  const parts = new Intl.DateTimeFormat(locale, {
    calendar: 'gregory',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).formatToParts(createDay(2000, 0, 1));
  const order = parts
    .map((part) => part.type)
    .filter((type): type is DateFieldPart => type === 'day' || type === 'month' || type === 'year');
  return order.length === 3 && new Set(order).size === 3 ? order : ['day', 'month', 'year'];
}

/** The text of a date field, as Figma draws it: two-digit day and month, the year, " / " in between. */
export function formatDateField(date: Date, order: readonly DateFieldPart[]): string {
  const values: Record<DateFieldPart, string> = {
    day: pad(date.getDate(), 2),
    month: pad(date.getMonth() + 1, 2),
    year: pad(date.getFullYear(), 4),
  };
  return order.map((part) => values[part]).join(' / ');
}

/**
 * Reads a typed date: three groups of digits in the given order, with any
 * separator. The year needs four digits and the day must exist in its month;
 * anything else is `null`.
 */
export function parseDateField(text: string, order: readonly DateFieldPart[]): Date | null {
  const groups = text.match(/\d+/g);
  if (!groups || groups.length !== 3 || /[^\d\s./\-–—]/.test(text)) return null;
  const read = (part: DateFieldPart) => groups[order.indexOf(part)] ?? '';
  if (read('year').length !== 4 || read('month').length > 2 || read('day').length > 2) return null;
  const year = Number(read('year'));
  const month = Number(read('month'));
  const day = Number(read('day'));
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month - 1)) return null;
  return createDay(year, month - 1, day);
}
