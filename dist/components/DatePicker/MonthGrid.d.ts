import type { KeyboardEvent } from 'react';
import { type Weekday } from './dates';
import type { DateFormatters } from './format';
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
export declare function MonthGrid({ month, labelledBy, weekStartsOn, size, multiselectable, divider, formatters, getDayState, onDayClick, onDayKeyDown, }: MonthGridProps): import("react").JSX.Element;
export {};
