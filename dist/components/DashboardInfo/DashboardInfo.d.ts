import { type HTMLAttributes, type ReactNode } from 'react';
export interface DashboardInfoProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** What the figure measures, e.g. "All Revenue:". */
    label: ReactNode;
    /**
     * Small icon before the label; pass an `Icon*` component, sized and coloured
     * by the card. Defaults to the info icon Figma draws; `null` removes it.
     */
    labelIcon?: ReactNode;
    /** The figure itself, already formatted, e.g. "$1820.27" (Figma "Primary_text"). */
    value: ReactNode;
    /**
     * How much the figure moved, already formatted, e.g. "24%". Painted in the
     * success colour, the only one Figma draws.
     */
    change?: ReactNode;
    /**
     * Icon before `change`; pass an `Icon*` component. Defaults to the up arrow
     * Figma draws; `null` removes it. It is decorative: give it a `label`
     * (`<IconUp label="Up" />`) when the text alone does not say the direction.
     */
    changeIcon?: ReactNode;
    /**
     * Icon in the round badge of the top corner; pass an `Icon*` component.
     * Defaults to the arrow Figma draws; `null` removes the badge. It is
     * decorative: the card is not interactive.
     */
    icon?: ReactNode;
}
/**
 * A figure of a dashboard at a glance: what it measures, its value and how
 * much it moved, on a raised card.
 */
export declare const DashboardInfo: import("react").ForwardRefExoticComponent<DashboardInfoProps & import("react").RefAttributes<HTMLDivElement>>;
