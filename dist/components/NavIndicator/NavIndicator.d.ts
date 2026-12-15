import { type HTMLAttributes } from 'react';
export declare const navIndicatorCounts: readonly [2, 3, 4];
export type NavIndicatorCount = (typeof navIndicatorCounts)[number];
export interface NavIndicatorProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /**
     * How many items the indicator stands for: one dot each. Figma draws two
     * dots and lets the third and the fourth be switched on ("Dot_3", "Dot_4"),
     * so the row has two, three or four.
     */
    count?: NavIndicatorCount;
    /**
     * Zero-based position of the current item: its dot is drawn as the active
     * pill. Values outside the row are brought back to its first or last dot.
     */
    current?: number;
    /**
     * Accessible name, e.g. `"Slide 2 of 4"`. With it the row is exposed as one
     * image; without it the row is decorative and hidden from assistive tech,
     * so the position must then be available some other way.
     */
    label?: string;
}
/**
 * A row of dots that shows where you are in a short sequence — the slides of a
 * carousel, the steps of an onboarding — with the current one drawn as a pill.
 * It only shows position: it is not a control.
 */
export declare const NavIndicator: import("react").ForwardRefExoticComponent<NavIndicatorProps & import("react").RefAttributes<HTMLSpanElement>>;
