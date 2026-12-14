import type { KeyboardEvent } from 'react';
import clsx from 'clsx';
import { Button } from '../Button';
import { Divider } from '../Divider';
import { dayKey, isSameMonth, monthWeeks, toISODate, type Weekday } from './dates';
import type { DateFormatters } from './format';
import styles from './DatePicker.module.css';

/** What the grid needs to know to draw one day of the month. */
export interface DayState {
  /** The selected day, an end of the selected range or a day inside it. */
  selected: boolean;
  /** Place in a range that spans more than one day. */
  range: 'start' | 'end' | 'middle' | null;
  /** Cannot be selected: outside `min` / `max` or refused by `isDateDisabled`. */
  unavailable: boolean;
  today: boolean;
  /** The one day of the picker that is in the tab order. */
  tabStop: boolean;
}

interface MonthGridProps {
  /** Any day of the month to draw. */
  month: Date;
  /** Id of the element that names the grid: the month title. */
  labelledBy: string;
  weekStartsOn: Weekday;
  /** Size of the `Button` of a day (Figma: md in Single and Range, sm in Single_sm). */
  size: 'md' | 'sm';
  /** A range selects several days: the grid says so. */
  multiselectable: boolean;
  /** Draws the divider Figma puts between the weekdays and the days in Single. */
  divider: boolean;
  formatters: DateFormatters;
  getDayState: (day: Date) => DayState;
  onDayClick: (day: Date) => void;
  onDayKeyDown: (event: KeyboardEvent<HTMLButtonElement>, day: Date) => void;
}

/**
 * Private part of DatePicker — Figma "Days" and "Numbers": the weekday row and
 * the weeks of one month, as a WAI-ARIA grid. Every day is a `Button`, as in
 * Figma: quaternary at rest, primary when selected, primary-light inside a
 * range, disabled when it belongs to the neighbouring month.
 */
export function MonthGrid({
  month,
  labelledBy,
  weekStartsOn,
  size,
  multiselectable,
  divider,
  formatters,
  getDayState,
  onDayClick,
  onDayKeyDown,
}: MonthGridProps) {
  const weeks = monthWeeks(month, weekStartsOn);
  const [firstWeek = []] = weeks;

  return (
    <div
      role="grid"
      aria-labelledby={labelledBy}
      aria-multiselectable={multiselectable || undefined}
      className={styles.grid}
    >
      <div role="row" className={styles.weekdays}>
        {firstWeek.map((day) => (
          <div
            key={day.getDay()}
            role="columnheader"
            aria-label={formatters.weekdayLong(day)}
            className={styles.weekday}
          >
            {formatters.weekdayNarrow(day)}
          </div>
        ))}
      </div>
      {divider ? <Divider decorative ends="rounded" /> : null}
      <div role="rowgroup" className={styles.weeks}>
        {weeks.map((week) => (
          <div key={dayKey(week[0] ?? month)} role="row" className={styles.week}>
            {week.map((day) => {
              const label = formatters.fullDate(day);
              const number = formatters.dayNumber(day);

              // Figma draws the days of the neighbouring months as disabled buttons.
              if (!isSameMonth(day, month)) {
                return (
                  <div key={dayKey(day)} role="gridcell" className={styles.cell}>
                    <Button
                      variant="quaternary"
                      size={size}
                      className={styles.day}
                      aria-label={label}
                      disabled
                    >
                      {number}
                    </Button>
                  </div>
                );
              }

              const state = getDayState(day);
              return (
                <div
                  key={dayKey(day)}
                  role="gridcell"
                  aria-selected={state.selected}
                  className={clsx(
                    styles.cell,
                    state.range === 'start' && styles.rangeStart,
                    state.range === 'end' && styles.rangeEnd,
                  )}
                >
                  <Button
                    variant={
                      state.range === 'middle' ? 'primary-light' : state.selected ? 'primary' : 'quaternary'
                    }
                    size={size}
                    className={clsx(styles.day, state.range === 'middle' && styles.dayInRange)}
                    tabIndex={state.tabStop ? 0 : -1}
                    aria-label={label}
                    aria-current={state.today ? 'date' : undefined}
                    // Focus is on the button, not on the cell: this is what a screen reader
                    // hears when the focused day gets selected.
                    aria-pressed={state.selected}
                    // Not the native attribute: an unavailable day stays reachable with the
                    // arrow keys, so that a screen reader announces it as unavailable.
                    aria-disabled={state.unavailable || undefined}
                    data-date={toISODate(day)}
                    onClick={() => onDayClick(day)}
                    onKeyDown={(event) => onDayKeyDown(event, day)}
                  >
                    {number}
                  </Button>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
