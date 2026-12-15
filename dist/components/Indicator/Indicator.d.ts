import { type HTMLAttributes } from 'react';
export declare const indicatorStates: readonly ["active", "active-2", "inactive"];
export type IndicatorState = (typeof indicatorStates)[number];
export interface IndicatorProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /**
     * Whether the indicator marks the current item. `inactive` is a faint dot;
     * `active` stretches it into a hollow pill and `active-2` into a solid one,
     * two alternative looks for the current item.
     */
    state?: IndicatorState;
    /**
     * Accessible name, e.g. `"Slide 2"`. With it the indicator is exposed as an
     * image, marked as current when active; without it the indicator is
     * decorative and hidden from assistive tech.
     */
    label?: string;
}
/**
 * One step of a position indicator: a dot for each item of a carousel, an
 * onboarding flow or a set of pages, with the current one drawn as a pill.
 */
export declare const Indicator: import("react").ForwardRefExoticComponent<IndicatorProps & import("react").RefAttributes<HTMLSpanElement>>;
