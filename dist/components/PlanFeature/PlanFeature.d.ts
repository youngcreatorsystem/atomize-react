import { type HTMLAttributes, type ReactNode } from 'react';
export declare const planFeatureStates: readonly ["available", "not-available"];
export type PlanFeatureState = (typeof planFeatureStates)[number];
export interface PlanFeatureProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * Whether the plan includes the feature (Figma "State"). `available` shows a
     * check, `not-available` a dash and quieter text.
     */
    state?: PlanFeatureState;
    /** Name of the feature (Figma "Primary_text"). */
    children: ReactNode;
    /**
     * Quieter text on the same line, after the name. Figma writes it with a
     * leading bullet ("• Secondary"): the bullet is part of the text you pass.
     */
    secondaryText?: ReactNode;
    /** A line of small text under the name: what the feature means, a limit, a note. */
    description?: ReactNode;
    /** Text at the end of the row, e.g. a quantity ("Unlimited", "5 seats") (Figma "Trail_text"). */
    trailText?: ReactNode;
    /**
     * Label of the tag at the end of the row, e.g. "New". Rendered as a
     * `secondary` `Tag`, size `sm`, greyed out when the feature is not available.
     */
    tag?: ReactNode;
    /**
     * What the check or the dash means, for assistive technology: it becomes the
     * accessible name of the icon, read before the feature. Defaults to
     * "Included" and "Not included"; pass your own to translate it, or an empty
     * string when the surrounding text already says it.
     */
    stateLabel?: string;
}
/**
 * One feature of a pricing plan: a check or a dash, the name of the feature
 * and optional secondary text, description, trailing text and tag. Stack them
 * inside a `PriceCard`, which turns them into a list.
 */
export declare const PlanFeature: import("react").ForwardRefExoticComponent<PlanFeatureProps & import("react").RefAttributes<HTMLDivElement>>;
