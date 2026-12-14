import { describe, expect, it } from 'vitest';
import {
  addDays,
  addMonths,
  addYears,
  clampDay,
  compareDays,
  createDay,
  dateFieldOrder,
  dayKey,
  daysInMonth,
  endOfWeek,
  formatDateField,
  isSameDay,
  isSameMonth,
  localeWeekStart,
  monthDiff,
  monthWeeks,
  parseDateField,
  startOfDay,
  startOfMonth,
  startOfWeek,
  toISODate,
} from './dates';

const iso = (date: Date) => toISODate(date);

describe('calendar days', () => {
  it('creates a local day at its first instant', () => {
    const day = createDay(2025, 8, 27);
    expect([day.getFullYear(), day.getMonth(), day.getDate()]).toEqual([2025, 8, 27]);
    expect([day.getHours(), day.getMinutes(), day.getSeconds(), day.getMilliseconds()]).toEqual([0, 0, 0, 0]);
  });

  it('takes years below 100 literally', () => {
    expect(createDay(50, 0, 1).getFullYear()).toBe(50);
    expect(iso(createDay(50, 0, 1))).toBe('0050-01-01');
  });

  it('rolls over out-of-range months and days', () => {
    expect(iso(createDay(2025, 12, 1))).toBe('2026-01-01');
    expect(iso(createDay(2025, -1, 1))).toBe('2024-12-01');
    expect(iso(createDay(2025, 2, 0))).toBe('2025-02-28');
  });

  it('drops the time of a date', () => {
    const day = startOfDay(new Date(2025, 8, 27, 23, 59, 59, 999));
    expect(iso(day)).toBe('2025-09-27');
    expect(day.getHours()).toBe(0);
  });

  it('compares days, not instants', () => {
    const morning = new Date(2025, 8, 27, 1);
    const night = new Date(2025, 8, 27, 23);
    expect(dayKey(morning)).toBe(20250927);
    expect(compareDays(morning, night)).toBe(0);
    expect(compareDays(morning, createDay(2025, 8, 28))).toBeLessThan(0);
    expect(compareDays(createDay(2026, 0, 1), createDay(2025, 11, 31))).toBeGreaterThan(0);
    expect(isSameDay(morning, night)).toBe(true);
    expect(isSameDay(morning, null)).toBe(false);
    expect(isSameDay(null, null)).toBe(false);
    expect(isSameMonth(createDay(2025, 8, 1), createDay(2025, 8, 30))).toBe(true);
    expect(isSameMonth(createDay(2025, 8, 1), createDay(2024, 8, 1))).toBe(false);
  });

  it('knows the length of every month, leap years included', () => {
    expect(Array.from({ length: 12 }, (_, month) => daysInMonth(2025, month))).toEqual([
      31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31,
    ]);
    expect(daysInMonth(2024, 1)).toBe(29);
    expect(daysInMonth(2000, 1)).toBe(29);
    expect(daysInMonth(1900, 1)).toBe(28);
    expect(daysInMonth(2100, 1)).toBe(28);
  });
});

describe('moving by days, months and years', () => {
  it('adds days across months and years', () => {
    expect(iso(addDays(createDay(2025, 0, 31), 1))).toBe('2025-02-01');
    expect(iso(addDays(createDay(2025, 11, 31), 1))).toBe('2026-01-01');
    expect(iso(addDays(createDay(2026, 0, 1), -1))).toBe('2025-12-31');
    expect(iso(addDays(createDay(2024, 1, 28), 1))).toBe('2024-02-29');
    expect(iso(addDays(createDay(2025, 1, 28), 1))).toBe('2025-03-01');
  });

  it('never skips or repeats a day, whatever the daylight-saving rules of the time zone', () => {
    // Walk two whole years one day at a time: every step lands on the next calendar day at 00:00.
    let day = createDay(2024, 0, 1);
    for (let step = 0; step < 731; step++) {
      const next = addDays(day, 1);
      const expected = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1, 12);
      expect([next.getFullYear(), next.getMonth(), next.getDate()]).toEqual([
        expected.getFullYear(),
        expected.getMonth(),
        expected.getDate(),
      ]);
      expect(compareDays(next, day)).toBeGreaterThan(0);
      day = next;
    }
    expect(iso(day)).toBe('2026-01-01');
  });

  it('adds a week across the European and American clock changes', () => {
    expect(iso(addDays(createDay(2025, 2, 28), 7))).toBe('2025-04-04');
    expect(iso(addDays(createDay(2025, 9, 24), 7))).toBe('2025-10-31');
    expect(iso(addDays(createDay(2025, 2, 7), 7))).toBe('2025-03-14');
    expect(iso(addDays(createDay(2025, 10, 1), 7))).toBe('2025-11-08');
  });

  it('pulls the day back when the target month is shorter', () => {
    expect(iso(addMonths(createDay(2025, 0, 31), 1))).toBe('2025-02-28');
    expect(iso(addMonths(createDay(2024, 0, 31), 1))).toBe('2024-02-29');
    expect(iso(addMonths(createDay(2025, 2, 31), 1))).toBe('2025-04-30');
    expect(iso(addMonths(createDay(2025, 2, 31), -1))).toBe('2025-02-28');
    expect(iso(addMonths(createDay(2025, 4, 31), -3))).toBe('2025-02-28');
  });

  it('keeps the day when the target month has it', () => {
    expect(iso(addMonths(createDay(2025, 8, 17), 1))).toBe('2025-10-17');
    expect(iso(addMonths(createDay(2025, 11, 15), 1))).toBe('2026-01-15');
    expect(iso(addMonths(createDay(2025, 0, 15), -1))).toBe('2024-12-15');
    expect(iso(addMonths(createDay(2025, 0, 31), 12))).toBe('2026-01-31');
    expect(iso(addMonths(createDay(2025, 0, 31), 0))).toBe('2025-01-31');
  });

  it('moves 29 February to 28 February in a common year', () => {
    expect(iso(addYears(createDay(2024, 1, 29), 1))).toBe('2025-02-28');
    expect(iso(addYears(createDay(2024, 1, 29), 4))).toBe('2028-02-29');
    expect(iso(addYears(createDay(2024, 1, 29), -1))).toBe('2023-02-28');
    expect(iso(addYears(createDay(2025, 8, 17), 1))).toBe('2026-09-17');
  });

  it('counts whole months between two days', () => {
    expect(monthDiff(createDay(2025, 8, 30), createDay(2025, 9, 1))).toBe(1);
    expect(monthDiff(createDay(2025, 8, 1), createDay(2025, 8, 30))).toBe(0);
    expect(monthDiff(createDay(2025, 11, 1), createDay(2026, 0, 31))).toBe(1);
    expect(monthDiff(createDay(2026, 0, 1), createDay(2025, 10, 1))).toBe(-2);
  });

  it('finds the first day of a month', () => {
    expect(iso(startOfMonth(createDay(2025, 8, 27)))).toBe('2025-09-01');
  });

  it('clamps a day between two bounds', () => {
    const min = createDay(2025, 8, 10);
    const max = createDay(2025, 8, 20);
    expect(iso(clampDay(createDay(2025, 8, 1), min, max))).toBe('2025-09-10');
    expect(iso(clampDay(createDay(2025, 8, 30), min, max))).toBe('2025-09-20');
    expect(iso(clampDay(createDay(2025, 8, 15), min, max))).toBe('2025-09-15');
    expect(iso(clampDay(createDay(2025, 8, 1)))).toBe('2025-09-01');
    expect(iso(clampDay(createDay(2025, 8, 1), null, max))).toBe('2025-09-01');
  });
});

describe('weeks', () => {
  it('finds the ends of a week for any first day', () => {
    const saturday = createDay(2025, 8, 27);
    expect(iso(startOfWeek(saturday, 0))).toBe('2025-09-21');
    expect(iso(endOfWeek(saturday, 0))).toBe('2025-09-27');
    expect(iso(startOfWeek(saturday, 1))).toBe('2025-09-22');
    expect(iso(endOfWeek(saturday, 1))).toBe('2025-09-28');
    expect(iso(startOfWeek(saturday, 6))).toBe('2025-09-27');
    expect(iso(endOfWeek(saturday, 6))).toBe('2025-10-03');
  });

  it('lays out August 2025 on six rows and September 2025 on five, as Figma draws them', () => {
    const august = monthWeeks(createDay(2025, 7, 1), 0);
    expect(august).toHaveLength(6);
    expect(iso(august[0]![0]!)).toBe('2025-07-27');
    expect(iso(august[5]![6]!)).toBe('2025-09-06');

    const september = monthWeeks(createDay(2025, 8, 15), 0);
    expect(september).toHaveLength(5);
    expect(iso(september[0]![0]!)).toBe('2025-08-31');
    expect(iso(september[4]![6]!)).toBe('2025-10-04');
  });

  it('uses four rows for a February that fills whole weeks', () => {
    const february = monthWeeks(createDay(2026, 1, 1), 0);
    expect(february).toHaveLength(4);
    expect(iso(february[0]![0]!)).toBe('2026-02-01');
    expect(iso(february[3]![6]!)).toBe('2026-02-28');
  });

  it('builds rows of seven consecutive days starting on the chosen weekday', () => {
    for (const weekStartsOn of [0, 1, 6] as const) {
      const weeks = monthWeeks(createDay(2025, 8, 1), weekStartsOn);
      const days = weeks.flat();
      expect(weeks.every((week) => week.length === 7 && week[0]!.getDay() === weekStartsOn)).toBe(true);
      days.slice(1).forEach((day, index) => expect(iso(day)).toBe(iso(addDays(days[index]!, 1))));
      expect(days.filter((day) => day.getMonth() === 8)).toHaveLength(30);
    }
  });

  it('crosses the year boundary in the last row of December and the first of January', () => {
    const december = monthWeeks(createDay(2025, 11, 1), 1);
    expect(december).toHaveLength(5);
    expect(december[4]!.map(iso)).toEqual([
      '2025-12-29',
      '2025-12-30',
      '2025-12-31',
      '2026-01-01',
      '2026-01-02',
      '2026-01-03',
      '2026-01-04',
    ]);

    const january = monthWeeks(createDay(2026, 0, 1), 1);
    expect(january[0]!.map(iso)).toEqual([
      '2025-12-29',
      '2025-12-30',
      '2025-12-31',
      '2026-01-01',
      '2026-01-02',
      '2026-01-03',
      '2026-01-04',
    ]);
    expect(iso(january.at(-1)!.at(-1)!)).toBe('2026-02-01');
  });
});

describe('formats', () => {
  it('writes a day as YYYY-MM-DD in local time', () => {
    expect(toISODate(createDay(2025, 8, 7))).toBe('2025-09-07');
    expect(toISODate(new Date(2025, 11, 31, 23, 59))).toBe('2025-12-31');
  });

  it('reads the first day of the week of a locale', () => {
    expect(localeWeekStart('en-US')).toBe(0);
    expect(localeWeekStart('en-GB')).toBe(1);
    expect(localeWeekStart('it-IT')).toBe(1);
    expect(localeWeekStart('not a locale')).toBe(0);
  });

  it('reads the order of the date fields of a locale', () => {
    expect(dateFieldOrder('en-US')).toEqual(['month', 'day', 'year']);
    expect(dateFieldOrder('en-GB')).toEqual(['day', 'month', 'year']);
    expect(dateFieldOrder('it-IT')).toEqual(['day', 'month', 'year']);
    expect(dateFieldOrder('ja-JP')).toEqual(['year', 'month', 'day']);
  });

  it('formats a date field in that order, as Figma draws it', () => {
    const day = createDay(2025, 8, 7);
    expect(formatDateField(day, ['day', 'month', 'year'])).toBe('07 / 09 / 2025');
    expect(formatDateField(day, ['month', 'day', 'year'])).toBe('09 / 07 / 2025');
    expect(formatDateField(day, ['year', 'month', 'day'])).toBe('2025 / 09 / 07');
  });

  it('parses what it formats, with any separator', () => {
    const order = ['day', 'month', 'year'] as const;
    expect(iso(parseDateField('07 / 09 / 2025', order)!)).toBe('2025-09-07');
    expect(iso(parseDateField('7/9/2025', order)!)).toBe('2025-09-07');
    expect(iso(parseDateField('07.09.2025', order)!)).toBe('2025-09-07');
    expect(iso(parseDateField('07-09-2025', order)!)).toBe('2025-09-07');
    expect(iso(parseDateField(' 29 02 2024 ', order)!)).toBe('2024-02-29');
    expect(iso(parseDateField('09/07/2025', ['month', 'day', 'year'])!)).toBe('2025-09-07');
    expect(iso(parseDateField('2025/09/07', ['year', 'month', 'day'])!)).toBe('2025-09-07');
  });

  it.each([
    ['an empty text', ''],
    ['words', 'tomorrow'],
    ['two groups', '07 / 09'],
    ['four groups', '07 / 09 / 2025 / 1'],
    ['a two-digit year', '07 / 09 / 25'],
    ['a day that does not exist', '31 / 02 / 2025'],
    ['29 February of a common year', '29 / 02 / 2025'],
    ['month 13', '07 / 13 / 2025'],
    ['day zero', '00 / 09 / 2025'],
    ['letters around the digits', '7th / 09 / 2025'],
    ['a three-digit day', '007 / 09 / 2025'],
  ])('rejects %s', (_, text) => {
    expect(parseDateField(text, ['day', 'month', 'year'])).toBeNull();
  });
});
