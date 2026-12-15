import { type ReactNode } from 'react';
import { type ButtonProps, type ButtonSize, type ButtonVariant } from '../Button';
export declare const iconButtonVariants: readonly ["primary", "primary-light", "secondary", "tertiary", "quaternary", "neutral", "flat", "primary-flat"];
export declare const iconButtonSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export type IconButtonVariant = ButtonVariant;
export type IconButtonSize = ButtonSize;
type NativeProps = Omit<Extract<ButtonProps, {
    tone?: 'default';
}>, 'tone' | 'variant' | 'size' | 'children' | 'secondaryText' | 'leftIcon' | 'rightIcon' | 'imageSrc' | 'fullWidth'>;
export interface IconButtonProps extends NativeProps {
    /** Visual emphasis (Figma "Type"). */
    variant?: IconButtonVariant;
    /** Side of the square, radius and icon size. */
    size?: IconButtonSize;
    /**
     * The icon; pass an `Icon*` component, sized by the button. With `asChild`,
     * the single element to render instead of a `<button>`, wrapping the icon.
     */
    children: ReactNode;
    /** What the button does. There is no visible text, so this is its only name. */
    'aria-label': string;
}
/**
 * A square button that shows only an icon. Same emphasis levels, sizes and
 * states as `Button`; the name comes from `aria-label`.
 */
export declare const IconButton: import("react").ForwardRefExoticComponent<IconButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export {};
