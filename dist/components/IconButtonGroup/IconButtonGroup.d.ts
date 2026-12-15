import { type ReactNode } from 'react';
import { type ButtonGroupProps } from '../ButtonGroup';
import { type IconButtonSize } from '../IconButton';
export declare const iconButtonGroupSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export type IconButtonGroupSize = IconButtonSize;
export interface IconButtonGroupProps extends Omit<ButtonGroupProps, 'variant'> {
    /** Side of every button in the group. It replaces the `size` of the buttons themselves. */
    size?: IconButtonGroupSize;
    /**
     * The buttons. Pass `IconButton` elements as direct children, each with its
     * `aria-label`. A button without a `variant` of its own is drawn `tertiary`,
     * as in Figma.
     */
    children?: ReactNode;
}
/**
 * A bar of icon buttons joined edge to edge, in five sizes: the toolbar-like
 * cluster for a few related icon actions. Figma draws it only in the combined
 * layout of `ButtonGroup`, which it is built on.
 */
export declare const IconButtonGroup: import("react").ForwardRefExoticComponent<IconButtonGroupProps & import("react").RefAttributes<HTMLDivElement>>;
