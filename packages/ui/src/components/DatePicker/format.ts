/*
 * Every name DatePicker shows — months, weekdays, day numbers, the spoken
 * date — comes from `Intl.DateTimeFormat` in the caller's locale. The calendar
 * is pinned to Gregorian because the grid is laid out in Gregorian months.
 */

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

export function createFormatters(locale?: string): DateFormatters {
  const make = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat(locale, { calendar: 'gregory', ...options });
  const title = make({ month: 'long', year: 'numeric' });
  const weekdayNarrow = make({ weekday: 'narrow' });
  const weekdayLong = make({ weekday: 'long' });
  const monthShort = make({ month: 'short' });
  const dayNumber = make({ day: 'numeric' });
  const fullDate = make({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

  return {
    monthTitle: (month) => title.format(month),
    monthTitleSegments: (month) => {
      const segments: TitleRun[][] = [[]];
      const push = (run: TitleRun) => segments[segments.length - 1]?.push(run);
      for (const part of title.formatToParts(month)) {
        if (part.type !== 'literal') {
          push({ type: part.type === 'month' ? 'month' : 'year', text: part.value });
          continue;
        }
        // White space in a literal is where Figma puts the gap between the two texts.
        part.value.split(/\s+/).forEach((piece, index) => {
          if (index > 0) segments.push([]);
          if (piece) push({ type: 'year', text: piece });
        });
      }
      return segments.filter((runs) => runs.length > 0);
    },
    weekdayNarrow: (day) => weekdayNarrow.format(day),
    weekdayLong: (day) => weekdayLong.format(day),
    monthShort: (day) => monthShort.format(day),
    // Some locales add a suffix to a lone day ("27日"): keep the number only.
    dayNumber: (day) =>
      dayNumber.formatToParts(day).find((part) => part.type === 'day')?.value ?? String(day.getDate()),
    fullDate: (day) => fullDate.format(day),
  };
}
