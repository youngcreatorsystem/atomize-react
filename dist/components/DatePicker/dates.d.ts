/** Day of the week as `Date#getDay` numbers it: 0 is Sunday, 6 is Saturday. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;
/** The three numeric fields of a typed date. */
export type DateFieldPart = 'day' | 'month' | 'year';
/**
 * The local day with these calendar parts. Out-of-range parts roll over
 * (`month` 12 is January of the next year, `day` 0 the last day of the previous
 * month), and years below 100 are taken literally, unlike `new Date(y, m, d)`.
 */
export declare function createDay(year: number, month: number, day: number): Date;
/** The same calendar day, without its time. */
export declare const startOfDay: (date: Date) => Date;
/** A number that orders days and is equal for two instants of the same local day. */
export declare const dayKey: (date: Date) => number;
/** Negative when `a` is an earlier day than `b`, zero on the same day, positive after. */
export declare const compareDays: (a: Date, b: Date) => number;
export declare const isSameDay: (a: Date | null | undefined, b: Date | null | undefined) => boolean;
export declare const isSameMonth: (a: Date, b: Date) => boolean;
export declare const startOfMonth: (date: Date) => Date;
export declare const daysInMonth: (year: number, month: number) => number;
export declare const addDays: (date: Date, amount: number) => Date;
/** Same day of another month; the day is pulled back when that month is shorter (31 Jan + 1 → 28/29 Feb). */
export declare function addMonths(date: Date, amount: number): Date;
/** Same day of another year; 29 Feb lands on 28 Feb in a common year. */
export declare const addYears: (date: Date, amount: number) => Date;
/** Whole months from the month of `from` to the month of `to`; negative when `to` is earlier. */
export declare const monthDiff: (from: Date, to: Date) => number;
export declare const startOfWeek: (date: Date, weekStartsOn: Weekday) => Date;
export declare const endOfWeek: (date: Date, weekStartsOn: Weekday) => Date;
/**
 * The rows of a month: whole weeks from the one holding the 1st to the one
 * holding the last day, so the first and last rows may start or end in the
 * neighbouring months (and years). Four to six rows, as many as the month needs.
 */
export declare function monthWeeks(month: Date, weekStartsOn: Weekday): Date[][];
/** The day itself, or the bound it falls outside of. */
export declare function clampDay(date: Date, min?: Date | null, max?: Date | null): Date;
/** `YYYY-MM-DD` of the local day: the value a native date input submits. */
export declare const toISODate: (date: Date) => string;
/**
 * First day of the week of a locale, where the platform knows it
 * (`Intl.Locale` week information); Sunday, the day Figma draws first, elsewhere.
 */
export declare function localeWeekStart(locale?: string): Weekday;
/** The order a locale writes day, month and year in: `['month', 'day', 'year']` for en-US. */
export declare function dateFieldOrder(locale?: string): DateFieldPart[];
/** The text of a date field, as Figma draws it: two-digit day and month, the year, " / " in between. */
export declare function formatDateField(date: Date, order: readonly DateFieldPart[]): string;
/**
 * Reads a typed date: three groups of digits in the given order, with any
 * separator. The year needs four digits and the day must exist in its month;
 * anything else is `null`.
 */
export declare function parseDateField(text: string, order: readonly DateFieldPart[]): Date | null;
