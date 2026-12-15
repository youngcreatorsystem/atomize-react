import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
export declare const networkGroupSizes: readonly ["xxs", "xs", "icon"];
export type NetworkGroupSize = (typeof networkGroupSizes)[number];
export interface NetworkGroupProps extends HTMLAttributes<HTMLSpanElement> {
    /**
     * `xxs` and `xs` are rows of overlapping 16px and 24px networks. `icon`
     * packs the first four networks into a 24px square, to stand where an icon
     * would.
     */
    size?: NetworkGroupSize;
    /**
     * The networks, in order: each one overlaps the one before it. Pass
     * `Network` elements; the group sizes them.
     */
    children?: ReactNode;
    /**
     * The most networks to draw. The ones left out are counted by the "+N"
     * button. Without it every network is drawn. The `icon` size never draws
     * more than four, and has no button.
     */
    max?: number;
    /**
     * How many networks the group stands for, when that is more than the ones
     * passed. The "+N" button counts up to it.
     */
    total?: number;
    /**
     * Attributes for the "+N" button: `onClick` to reveal the rest, an
     * `aria-label` that says what the number counts, `aria-expanded`…
     */
    moreProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;
}
/**
 * The networks something is available on: a row of overlapping marks closed by
 * a "+N" button when there are more, or four marks packed into the space of an icon.
 */
export declare const NetworkGroup: import("react").ForwardRefExoticComponent<NetworkGroupProps & import("react").RefAttributes<HTMLSpanElement>>;
