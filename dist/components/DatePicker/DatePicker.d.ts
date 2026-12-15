import { type HTMLAttributes } from 'react';
import { type Weekday } from './dates';
export declare const datePickerModes: readonly ["single", "range"];
/** Sizes Figma draws for a single date: `md` is "Single", `sm` is "Single_sm". */
export declare const datePickerSizes: readonly ["md", "sm"];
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
export declare const datePickerDefaultLabels: DatePickerLabels;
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
/**
 * A calendar panel to pick one day or a range of days, with a Cancel / Apply
 * footer. Three layouts, as in Figma: a single date with a large summary, a
 * compact single date with a date field, and a range over two months with
 * date fields and optional shortcuts. Days are plain local `Date`s; every name
 * comes from `Intl.DateTimeFormat`.
 */
export declare const DatePicker: import("react").ForwardRefExoticComponent<DatePickerProps & import("react").RefAttributes<HTMLDivElement>>;
export {};
