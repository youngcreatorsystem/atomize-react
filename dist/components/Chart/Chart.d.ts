import { type HTMLAttributes, type ReactNode } from 'react';
/** One point of the series. */
export interface ChartDatum {
    /** Name of the point on the horizontal axis: a date, an hour, a category. Read in the text alternative. */
    label: string;
    /** Value of the point. Points whose value is not a finite number are left out of the line. */
    value: number;
}
/** A point of the series with its value already formatted, as handed to `summary`. */
export interface ChartSummaryPoint extends ChartDatum {
    /** `value` passed through `formatValue`. */
    formattedValue: string;
}
/** What the default text alternative is built from; a `summary` function receives it. */
export interface ChartSummary {
    /** Number of points drawn. */
    count: number;
    /** First and last point drawn, in the order of `data`. Missing when there is no data. */
    first?: ChartSummaryPoint;
    last?: ChartSummaryPoint;
    /** Points with the lowest and the highest value. Missing when there is no data. */
    min?: ChartSummaryPoint;
    max?: ChartSummaryPoint;
}
export interface ChartProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /**
     * The series, in order: one point per entry, evenly spaced from the start to
     * the end of the plot.
     */
    data: readonly ChartDatum[];
    /** What the chart measures, e.g. "Total earnings:". It is the caption of the figure. */
    label: ReactNode;
    /**
     * Small icon before the label; pass an `Icon*` component, sized and coloured
     * by the card. Defaults to the info icon Figma draws; `null` removes it.
     */
    labelIcon?: ReactNode;
    /** The headline figure, already formatted, e.g. "$226.88" (Figma "Primary_text"). */
    value?: ReactNode;
    /**
     * How much the figure moved, already formatted and signed, e.g. "+24%".
     * Painted in the success colour, the only one Figma draws.
     */
    change?: ReactNode;
    /**
     * Icon in the round badge of the top corner; pass an `Icon*` component.
     * Defaults to the arrow Figma draws; `null` removes the badge. It is
     * decorative: the card is not interactive.
     */
    icon?: ReactNode;
    /**
     * Navigation under the plot, centred: Figma draws a `TopNav` size `sm` that
     * switches the time range (1H, 1D, 1W…). The chart only lays it out: change
     * `data` when the selection changes.
     */
    nav?: ReactNode;
    /**
     * Values at the bottom and at the top of the plot. Defaults to the lowest
     * and the highest value of `data`, as Figma draws it: the line touches both
     * edges. Values outside the domain are drawn on the edge.
     */
    domain?: readonly [min: number, max: number];
    /**
     * Formats a value for the text alternative and the data table. Defaults to
     * `String(value)`: pass your own for currencies, units and locales, e.g.
     * `(value) => currency.format(value)`.
     */
    formatValue?: (value: number, datum: ChartDatum, index: number) => string;
    /**
     * Text alternative of the plot, read as the name of the image. By default an
     * English sentence with the number of points, the first, last, lowest and
     * highest value. Pass a string, or a function of the same facts to translate it.
     */
    summary?: string | ((summary: ChartSummary) => string);
    /**
     * Column headers of the visually hidden data table: the name of the
     * horizontal axis and of the values, e.g. `['Day', 'Earnings']`. Without
     * them the table has row headers only.
     */
    tableHeaders?: readonly [label: string, value: string];
}
/**
 * A figure of a dashboard with its trend: label, value and change above a
 * line chart drawn from `data`, and room for a range switcher under it. The
 * plot follows the width of the card and comes with a text alternative and a
 * visually hidden data table.
 */
export declare const Chart: import("react").ForwardRefExoticComponent<ChartProps & import("react").RefAttributes<HTMLElement>>;
