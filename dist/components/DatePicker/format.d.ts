/** A piece of a month title, painted as the month name or as the rest (year, particles). */
export interface TitleRun {
    type: 'month' | 'year';
    text: string;
}
export interface DateFormatters {
    /** "September 2025", for labels and announcements. */
    monthTitle: (month: Date) => string;
    /**
     * The same title split where the locale puts a space, each piece a list of
     * runs: `[[September], [2025]]` in English, `[[2025, 年, 9, 月]]` in Japanese.
     */
    monthTitleSegments: (month: Date) => TitleRun[][];
    /** "S" */
    weekdayNarrow: (day: Date) => string;
    /** "Saturday" */
    weekdayLong: (day: Date) => string;
    /** "Sep" */
    monthShort: (day: Date) => string;
    /** "27", in the digits of the locale. */
    dayNumber: (day: Date) => string;
    /** "Saturday, September 27, 2025": the accessible name of a day. */
    fullDate: (day: Date) => string;
}
export declare function createFormatters(locale?: string): DateFormatters;
