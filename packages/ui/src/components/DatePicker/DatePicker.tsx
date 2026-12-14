import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
} from 'react';
import clsx from 'clsx';
import { IconCalendar } from '../../icons';
import { Button } from '../Button';
import { Divider } from '../Divider';
import { SidebarNav } from '../SidebarNav';
import { DateField } from './DateField';
import {
  addDays,
  addMonths,
  addYears,
  clampDay,
  compareDays,
  dateFieldOrder,
  dayKey,
  endOfWeek,
  formatDateField,
  isSameDay,
  isSameMonth,
  localeWeekStart,
  monthDiff,
  startOfDay,
  startOfMonth,
  startOfWeek,
  toISODate,
  type Weekday,
} from './dates';
import { createFormatters } from './format';
import { MonthGrid, type DayState } from './MonthGrid';
import { MonthHeader } from './MonthHeader';
import styles from './DatePicker.module.css';

export const datePickerModes = ['single', 'range'] as const;
/** Sizes Figma draws for a single date: `md` is "Single", `sm` is "Single_sm". */
export const datePickerSizes = ['md', 'sm'] as const;

export type DatePickerMode = (typeof datePickerModes)[number];
export type DatePickerSize = (typeof datePickerSizes)[number];
/** Day of the week as `Date#getDay` numbers it: 0 is Sunday, 6 is Saturday. */
export type DatePickerWeekday = Weekday;

/** Two local calendar days, both included; `start` is never after `end`. */
export interface DateRange {
  start: Date;
  end: Date;
}

/** A ready-made range offered next to the calendar (Figma "Shortcuts"). */
export interface DatePickerShortcut {
  /** Text of the item, e.g. "Last 7 days". */
  label: string;
  /** The range it selects; `null` selects nothing, e.g. for "All time". */
  value: DateRange | null;
}

/** Every string DatePicker writes itself. Month, weekday and date names come from `locale`. */
export interface DatePickerLabels {
  /** Name of the button that shows the previous month. */
  previousMonth: string;
  /** Name of the button that shows the next month. */
  nextMonth: string;
  /** Text of the footer button that drops the pending selection. */
  cancel: string;
  /** Text of the footer button that confirms the pending selection. */
  apply: string;
  /** Name of the date field of a single date. */
  date: string;
  /** Name of the first date field of a range. */
  startDate: string;
  /** Name of the second date field of a range. */
  endDate: string;
  /** Name of the list of shortcuts. */
  shortcuts: string;
  /** Shown in the summary of a single date while no day is selected. */
  noDate: string;
  /** Placeholder of the date fields. Defaults to today's date, in the format the field expects. */
  dateFieldPlaceholder?: string;
}

export const datePickerDefaultLabels: DatePickerLabels = {
  previousMonth: 'Previous month',
  nextMonth: 'Next month',
  cancel: 'Cancel',
  apply: 'Apply',
  date: 'Date',
  startDate: 'Start date',
  endDate: 'End date',
  shortcuts: 'Shortcuts',
  noDate: 'No date selected',
};

interface DatePickerBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue'> {
  /**
   * The month on screen (the first of the two in `range` mode), as any day of
   * it. Pair it with `onMonthChange`; leave it out to let the picker keep it.
   */
  month?: Date;
  /**
   * Month shown at first when `month` is not controlled. Defaults to the month
   * of the value, or of today when there is none.
   */
  defaultMonth?: Date;
  /** Called with the first day of the new month when the user moves the calendar. */
  onMonthChange?: (month: Date) => void;
  /** Earliest day that can be selected. Earlier months cannot be reached. */
  min?: Date;
  /** Latest day that can be selected. Later months cannot be reached. */
  max?: Date;
  /** Return `true` for a day that cannot be selected, e.g. weekends or booked days. */
  isDateDisabled?: (date: Date) => boolean;
  /**
   * First column of the week: 0 is Sunday, 1 Monday… 6 Saturday. Defaults to
   * the first day of the week of `locale` where the browser knows it, Sunday otherwise.
   */
  weekStartsOn?: DatePickerWeekday;
  /**
   * BCP 47 language tag for month and weekday names, numerals, the order of the
   * date fields and the first day of the week, e.g. `it-IT`. Defaults to the
   * language of the browser.
   */
  locale?: string;
  /** Replaces the strings the picker writes itself (buttons, field names). Missing keys keep the English default. */
  labels?: Partial<DatePickerLabels>;
  /**
   * The day exposed as today (`aria-current="date"`) and used for the first
   * month when there is no value. Defaults to the day the picker was mounted.
   */
  today?: Date;
  /** A value must be applied before the surrounding form can be submitted. */
  required?: boolean;
  /** Called when the user presses Cancel, after the pending selection went back to the value. */
  onCancel?: () => void;
}

export interface DatePickerSingleProps extends DatePickerBaseProps {
  /** What is selected: one day (`single`) or two days and everything between them (`range`). */
  mode?: 'single';
  /**
   * `md` shows the selected day in a large summary above the calendar (Figma
   * "Single"); `sm` is the compact calendar with a date field in the footer
   * (Figma "Single_sm"). Only for a single date.
   */
  size?: DatePickerSize;
  /**
   * The applied value. Pass it together with `onValueChange` to control the
   * picker; `null` is "no date". Days are local calendar days: the time is ignored.
   */
  value?: Date | null;
  /** Value applied at first when uncontrolled. A form reset goes back to it. */
  defaultValue?: Date | null;
  /** Called with the new value when the user applies a different selection. */
  onValueChange?: (value: Date | null) => void;
  /** Called with the selection every time the user presses Apply, changed or not. */
  onApply?: (value: Date | null) => void;
  /** Shows the date field above the footer buttons, where a date can be typed. Only in size `sm`. */
  dateField?: boolean;
  /** Name the applied day is submitted under, as `YYYY-MM-DD` (empty when there is none). */
  name?: string;
}

export interface DatePickerRangeProps extends DatePickerBaseProps {
  /** `range` picks two days and everything between them, over two months (Figma "Range"). */
  mode: 'range';
  /**
   * The applied range. Pass it together with `onValueChange` to control the
   * picker; `null` is "no range". Days are local calendar days: the time is ignored.
   */
  value?: DateRange | null;
  /** Range applied at first when uncontrolled. A form reset goes back to it. */
  defaultValue?: DateRange | null;
  /** Called with the new range when the user applies a different selection. */
  onValueChange?: (value: DateRange | null) => void;
  /** Called with the selection every time the user presses Apply, changed or not. */
  onApply?: (value: DateRange | null) => void;
  /**
   * Ready-made ranges listed beside the calendar (Figma "Shortcuts"). The one
   * equal to the pending selection is marked as current. Leave it out to hide the list.
   */
  shortcuts?: readonly DatePickerShortcut[];
  /** Name the first day of the applied range is submitted under, as `YYYY-MM-DD`. */
  startName?: string;
  /** Name the last day of the applied range is submitted under, as `YYYY-MM-DD`. */
  endName?: string;
}

export type DatePickerProps = DatePickerSingleProps | DatePickerRangeProps;

type Value = Date | DateRange | null;

/** The two props unions folded into one shape, for the implementation only. */
interface DatePickerInnerProps extends DatePickerBaseProps {
  mode?: DatePickerMode;
  size?: DatePickerSize;
  value?: Value;
  defaultValue?: Value;
  onValueChange?: (value: Value) => void;
  onApply?: (value: Value) => void;
  dateField?: boolean;
  shortcuts?: readonly DatePickerShortcut[];
  name?: string;
  startName?: string;
  endName?: string;
}

/** What is picked on screen: `end` is only used by a range, and is missing while it is being picked. */
interface Selection {
  start: Date | null;
  end: Date | null;
}

const noSelection: Selection = { start: null, end: null };

const orderedSelection = (a: Date, b: Date): Selection =>
  compareDays(a, b) <= 0 ? { start: a, end: b } : { start: b, end: a };

/** A usable `Date`, also when it comes from another window (where `instanceof` fails). */
const isDate = (value: unknown): value is Date =>
  Object.prototype.toString.call(value) === '[object Date]' && !Number.isNaN((value as Date).getTime());

/** Reads a value leniently: anything that is not a day or a pair of days is "nothing selected". */
function toSelection(value: Value | undefined, mode: DatePickerMode): Selection {
  if (isDate(value)) return { start: startOfDay(value), end: null };
  if (!value || !isDate(value.start)) return noSelection;
  if (mode === 'single') return { start: startOfDay(value.start), end: null };
  if (!isDate(value.end)) return { start: startOfDay(value.start), end: null };
  return orderedSelection(startOfDay(value.start), startOfDay(value.end));
}

const selectionKey = ({ start, end }: Selection) => `${start ? dayKey(start) : ''}/${end ? dayKey(end) : ''}`;

const formValue = (day: Date | null) => (day ? toISODate(day) : '');

/** The hidden form controls are driven by the picker, never typed into. */
const ignoreChange = () => undefined;

/**
 * A calendar panel to pick one day or a range of days, with a Cancel / Apply
 * footer. Three layouts, as in Figma: a single date with a large summary, a
 * compact single date with a date field, and a range over two months with
 * date fields and optional shortcuts. Days are plain local `Date`s; every name
 * comes from `Intl.DateTimeFormat`.
 */
export const DatePicker = forwardRef<HTMLDivElement, DatePickerProps>(function DatePicker(props, ref) {
  const {
    mode = 'single',
    size = 'md',
    value: valueProp,
    defaultValue,
    onValueChange,
    onApply,
    onCancel,
    month: monthProp,
    defaultMonth,
    onMonthChange,
    min,
    max,
    isDateDisabled,
    weekStartsOn: weekStartsOnProp,
    locale,
    labels,
    today: todayProp,
    dateField = true,
    shortcuts,
    name,
    startName,
    endName,
    required = false,
    className,
    ...rest
  } = props as DatePickerInnerProps;

  const id = useId();
  const isRange = mode === 'range';
  const monthCount = isRange ? 2 : 1;
  const text = { ...datePickerDefaultLabels, ...labels };
  const formatters = useMemo(() => createFormatters(locale), [locale]);
  const fieldOrder = useMemo(() => dateFieldOrder(locale), [locale]);
  const defaultWeekStart = useMemo(() => localeWeekStart(locale), [locale]);
  const weekStartsOn = weekStartsOnProp ?? defaultWeekStart;

  const [mountedAt] = useState(() => new Date());
  const today = startOfDay(todayProp ?? mountedAt);

  // ── Value: the applied one, and the selection pending in the panel ──
  const [initialValue] = useState<Value>(defaultValue ?? null);
  const [internalValue, setInternalValue] = useState<Value>(initialValue);
  const isControlled = valueProp !== undefined;
  const committed = toSelection(isControlled ? valueProp : internalValue, mode);
  const committedKey = selectionKey(committed);
  const [draft, setDraft] = useState<{ base: string; selection: Selection } | null>(null);
  // A pending selection belongs to the value it was started from: when the
  // value changes underneath (controlled update, form reset) it is dropped.
  if (draft && draft.base !== committedKey) setDraft(null);
  const selection = draft && draft.base === committedKey ? draft.selection : committed;
  const select = (next: Selection) => setDraft({ base: committedKey, selection: next });

  // ── Visible months ──
  const [internalMonth, setInternalMonth] = useState(() =>
    startOfMonth(clampDay(defaultMonth ?? committed.start ?? today, min, max)),
  );
  const firstMonth = startOfMonth(monthProp ?? internalMonth);
  const months = Array.from({ length: monthCount }, (_, index) => addMonths(firstMonth, index));
  const lastMonth = months[months.length - 1] ?? firstMonth;
  const canPrevious = !min || monthDiff(min, firstMonth) > 0;
  const canNext = !max || monthDiff(lastMonth, max) > 0;

  const showMonth = (next: Date) => {
    const month = startOfMonth(next);
    if (isSameMonth(month, firstMonth)) return;
    if (monthProp === undefined) setInternalMonth(month);
    onMonthChange?.(month);
  };
  const isVisible = (day: Date) => {
    const offset = monthDiff(firstMonth, day);
    return offset >= 0 && offset < monthCount;
  };
  /** Moves the calendar just enough to bring a day on screen. */
  const reveal = (day: Date) => {
    const offset = monthDiff(firstMonth, day);
    if (offset < 0) showMonth(day);
    else if (offset >= monthCount) showMonth(addMonths(startOfMonth(day), 1 - monthCount));
  };

  const isUnavailable = (day: Date) =>
    Boolean(
      (min && compareDays(day, min) < 0) || (max && compareDays(day, max) > 0) || isDateDisabled?.(day),
    );

  // ── Roving tabindex: one day of the picker is in the tab order ──
  const [focusedDay, setFocusedDay] = useState<Date | null>(null);
  const tabStopBase =
    [focusedDay, selection.start, selection.end, today].find((day) => day && isVisible(day)) ?? firstMonth;
  const tabStopClamped = clampDay(tabStopBase, min, max);
  const tabStopKey = dayKey(isVisible(tabStopClamped) ? tabStopClamped : tabStopBase);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const setRootRef = useCallback(
    (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  // The day to focus may only be on screen after the month changed: focus it once rendered.
  const focusRequest = useRef<string | null>(null);
  useEffect(() => {
    const date = focusRequest.current;
    if (!date) return;
    focusRequest.current = null;
    rootRef.current?.querySelector<HTMLElement>(`[data-date="${date}"]`)?.focus();
  });

  const focusDay = (target: Date) => {
    const day = clampDay(target, min, max);
    focusRequest.current = toISODate(day);
    setFocusedDay(day);
    reveal(day);
  };

  // A form reset goes back to the default value, as it does for native controls.
  useEffect(() => {
    const form = rootRef.current?.closest('form');
    if (!form) return;
    const handleReset = () => {
      setInternalValue(initialValue);
      setDraft(null);
    };
    form.addEventListener('reset', handleReset);
    return () => form.removeEventListener('reset', handleReset);
  }, [initialValue]);

  // ── Interactions ──
  const handleDayClick = (day: Date) => {
    if (isUnavailable(day)) return;
    setFocusedDay(day);
    const { start, end } = selection;
    // A range takes two clicks, in either order; a third one starts a new range.
    if (isRange && start && !end) select(orderedSelection(start, day));
    else select({ start: day, end: null });
  };

  const handleDayKeyDown = (event: KeyboardEvent<HTMLButtonElement>, day: Date) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    // Left and right follow the reading direction: "next day" is to the left in RTL.
    const forward = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1;
    let target: Date;
    switch (event.key) {
      case 'ArrowLeft':
        target = addDays(day, -forward);
        break;
      case 'ArrowRight':
        target = addDays(day, forward);
        break;
      case 'ArrowUp':
        target = addDays(day, -7);
        break;
      case 'ArrowDown':
        target = addDays(day, 7);
        break;
      case 'Home':
        target = startOfWeek(day, weekStartsOn);
        break;
      case 'End':
        target = endOfWeek(day, weekStartsOn);
        break;
      case 'PageUp':
        target = event.shiftKey ? addYears(day, -1) : addMonths(day, -1);
        break;
      case 'PageDown':
        target = event.shiftKey ? addYears(day, 1) : addMonths(day, 1);
        break;
      default:
        return;
    }
    event.preventDefault();
    focusDay(target);
  };

  /** A day typed in a date field: taken only if it could have been clicked. */
  const selectTyped = (next: Selection, typed: Date | null) => {
    if (typed && isUnavailable(typed)) return;
    select(next);
    if (typed) {
      setFocusedDay(typed);
      reveal(typed);
    }
  };
  const handleStartCommit = (day: Date | null) => {
    if (!day) selectTyped(noSelection, null);
    else if (isRange && selection.end) selectTyped(orderedSelection(day, selection.end), day);
    else selectTyped({ start: day, end: null }, day);
  };
  const handleEndCommit = (day: Date | null) => {
    if (!day) selectTyped({ start: selection.start, end: null }, null);
    else if (selection.start) selectTyped(orderedSelection(selection.start, day), day);
    else selectTyped({ start: day, end: null }, day);
  };

  const handleShortcut = (shortcut: DatePickerShortcut) => {
    const next = toSelection(shortcut.value, 'range');
    select(next);
    if (next.start && !isVisible(next.start)) showMonth(next.start);
  };

  const handleApply = () => {
    const { start, end } = selection;
    const next: Value = isRange ? (start && end ? { start, end } : null) : start;
    if (selectionKey(selection) !== committedKey) {
      if (!isControlled) setInternalValue(next);
      onValueChange?.(next);
    }
    setDraft(null);
    onApply?.(next);
  };

  const handleCancel = () => {
    setDraft(null);
    onCancel?.();
  };

  const getDayState = (day: Date): DayState => {
    const { start, end } = selection;
    const spans = isRange && start !== null && end !== null && !isSameDay(start, end);
    const isStart = isSameDay(day, start);
    const isEnd = isRange && isSameDay(day, end);
    const isMiddle = spans && compareDays(day, start) > 0 && compareDays(day, end) < 0;
    return {
      selected: isStart || isEnd || isMiddle,
      range: !spans ? null : isStart ? 'start' : isEnd ? 'end' : isMiddle ? 'middle' : null,
      unavailable: isUnavailable(day),
      today: isSameDay(day, today),
      tabStop: dayKey(day) === tabStopKey,
    };
  };

  // ── Parts ──
  const placeholder = text.dateFieldPlaceholder ?? formatDateField(today, fieldOrder);
  const monthId = (index: number) => `${id}-month-${index}`;

  const header = (month: Date, index: number) => (
    <MonthHeader
      id={monthId(index)}
      segments={formatters.monthTitleSegments(month)}
      previousLabel={text.previousMonth}
      nextLabel={text.nextMonth}
      canPrevious={canPrevious}
      canNext={canNext}
      onPrevious={() => showMonth(addMonths(firstMonth, -1))}
      onNext={() => showMonth(addMonths(firstMonth, 1))}
    />
  );

  const grid = (month: Date, index: number) => (
    <MonthGrid
      month={month}
      labelledBy={monthId(index)}
      weekStartsOn={weekStartsOn}
      size={isRange ? 'md' : size}
      multiselectable={isRange}
      divider={!isRange && size === 'md'}
      formatters={formatters}
      getDayState={getDayState}
      onDayClick={handleDayClick}
      onDayKeyDown={handleDayKeyDown}
    />
  );

  const actions = (
    <div className={styles.actions}>
      <Button variant="secondary" className={styles.action} onClick={handleCancel}>
        {text.cancel}
      </Button>
      <Button
        variant="primary"
        className={styles.action}
        // Half a range is not a value: the second day has to be picked first.
        disabled={isRange && selection.start !== null && selection.end === null}
        onClick={handleApply}
      >
        {text.apply}
      </Button>
    </div>
  );

  return (
    <div
      ref={setRootRef}
      role="group"
      {...rest}
      className={clsx(styles.root, isRange ? styles.range : [styles.single, styles[size]], className)}
    >
      {/* Tells assistive technology which months are on screen after the calendar moves. */}
      <div className={styles.live} aria-live="polite" aria-atomic="true">
        {months.map((month) => formatters.monthTitle(month)).join(' – ')}
      </div>

      {isRange ? (
        <>
          <div className={styles.body}>
            {shortcuts && shortcuts.length > 0 ? (
              <div className={styles.sidebar}>
                <SidebarNav
                  size="sm"
                  activeVariant="tertiary"
                  aria-label={text.shortcuts}
                  className={styles.shortcuts}
                >
                  {shortcuts.map((shortcut, index) => {
                    const active =
                      selectionKey(toSelection(shortcut.value, 'range')) === selectionKey(selection);
                    return (
                      <SidebarNav.Item key={index} asChild current={active}>
                        <button
                          type="button"
                          className={styles.shortcut}
                          // The item marks its link as the current page; a shortcut is the current choice.
                          aria-current={active ? 'true' : undefined}
                          onClick={() => handleShortcut(shortcut)}
                        >
                          {shortcut.label}
                        </button>
                      </SidebarNav.Item>
                    );
                  })}
                </SidebarNav>
              </div>
            ) : null}
            <div className={styles.months}>
              {months.map((month, index) => (
                <div key={index} className={styles.month}>
                  {header(month, index)}
                  {grid(month, index)}
                </div>
              ))}
            </div>
          </div>
          <Divider decorative ends="rounded" />
          <div className={styles.footer}>
            <div className={styles.fields}>
              <DateField
                className={styles.field}
                value={selection.start}
                order={fieldOrder}
                label={text.startDate}
                placeholder={placeholder}
                onCommit={handleStartCommit}
              />
              <span className={styles.fieldSeparator} aria-hidden="true">
                —
              </span>
              <DateField
                className={styles.field}
                value={selection.end}
                order={fieldOrder}
                label={text.endDate}
                placeholder={placeholder}
                onCommit={handleEndCommit}
              />
            </div>
            {actions}
          </div>
        </>
      ) : (
        <>
          {header(firstMonth, 0)}
          <div className={styles.body}>
            {size === 'md' ? (
              <div className={styles.summary}>
                {selection.start ? (
                  <>
                    <span className={styles.live}>{formatters.fullDate(selection.start)}</span>
                    <span className={styles.summaryPad} aria-hidden="true" />
                    <span className={styles.summaryDay} aria-hidden="true">
                      {formatters.dayNumber(selection.start)}
                    </span>
                    <span className={styles.summaryDash} aria-hidden="true">
                      -
                    </span>
                    <span className={styles.summaryInfo} aria-hidden="true">
                      <span className={styles.summaryMonth}>{formatters.monthShort(selection.start)}</span>
                      <span className={styles.summaryWeekday}>{formatters.weekdayLong(selection.start)}</span>
                    </span>
                    <span className={styles.summaryPad} aria-hidden="true" />
                  </>
                ) : (
                  <span className={styles.summaryEmpty}>{text.noDate}</span>
                )}
              </div>
            ) : null}
            {grid(firstMonth, 0)}
          </div>
          <Divider decorative ends="rounded" />
          <div className={styles.footer}>
            {size === 'sm' && dateField ? (
              <DateField
                value={selection.start}
                order={fieldOrder}
                label={text.date}
                placeholder={placeholder}
                rightIcon={<IconCalendar />}
                onCommit={handleStartCommit}
              />
            ) : null}
            {actions}
          </div>
        </>
      )}

      {/*
        The applied value for a surrounding form. A visually hidden text control
        rather than type="hidden", so that `required` takes part in validation.
      */}
      {!isRange && (name || required) ? (
        <input
          className={styles.formValue}
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          name={name}
          value={formValue(committed.start)}
          required={required}
          onChange={ignoreChange}
        />
      ) : null}
      {isRange && (startName || required) ? (
        <input
          className={styles.formValue}
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          name={startName}
          value={formValue(committed.start)}
          required={required}
          onChange={ignoreChange}
        />
      ) : null}
      {isRange && endName ? (
        <input
          className={styles.formValue}
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
          name={endName}
          value={formValue(committed.end)}
          required={required}
          onChange={ignoreChange}
        />
      ) : null}
    </div>
  );
});
