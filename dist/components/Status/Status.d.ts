import { type HTMLAttributes } from 'react';
export declare const statusVariants: readonly ["success", "warning", "danger", "disabled"];
export type StatusVariant = (typeof statusVariants)[number];
export interface StatusProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Meaning of the dot, carried by its colour (Figma "Type"). */
    variant?: StatusVariant;
    /**
     * Draws a ring in the colour of the page around the dot, to detach it from
     * what it overlaps: an avatar, a thumbnail, an icon.
     */
    outline?: boolean;
    /**
     * Accessible name, e.g. `"Online"`. The dot speaks through colour alone:
     * without a label it is decorative and hidden from assistive tech, so the
     * status must then be written next to it.
     */
    label?: string;
}
/**
 * A small coloured dot that shows the state of what it sits next to or on top
 * of: available, away, busy, offline.
 */
export declare const Status: import("react").ForwardRefExoticComponent<StatusProps & import("react").RefAttributes<HTMLSpanElement>>;
