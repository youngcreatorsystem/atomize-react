import { type HTMLAttributes, type ReactNode } from 'react';
import { type ButtonSize } from '../Button';
export declare const buttonGroupVariants: readonly ["combined", "spaced-out"];
export declare const buttonGroupSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export type ButtonGroupVariant = (typeof buttonGroupVariants)[number];
export type ButtonGroupSize = ButtonSize;
export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * How the buttons sit together (Figma "Type"). `combined` joins them into one
     * bar: square inner corners and a single hairline between neighbours.
     * `spaced-out` keeps them whole, with a gap that follows the size.
     */
    variant?: ButtonGroupVariant;
    /** Size of every button in the group. It replaces the `size` of the buttons themselves. */
    size?: ButtonGroupSize;
    /**
     * The buttons. Pass `Button` or `IconButton` elements as direct children. A
     * button without a `variant` of its own is drawn `tertiary`, as in Figma.
     */
    children?: ReactNode;
}
/**
 * A row of related buttons, joined into one bar or set apart, in five sizes.
 * The group sizes its buttons and draws them tertiary unless they say otherwise.
 */
export declare const ButtonGroup: import("react").ForwardRefExoticComponent<ButtonGroupProps & import("react").RefAttributes<HTMLDivElement>>;
