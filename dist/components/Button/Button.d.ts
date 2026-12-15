import { type ButtonHTMLAttributes, type ReactNode } from 'react';
export declare const buttonVariants: readonly ["primary", "primary-light", "secondary", "tertiary", "quaternary", "neutral", "flat", "primary-flat"];
export declare const buttonSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export declare const buttonTones: readonly ["default", "success", "danger"];
/** Variants Figma draws for the success and danger tones. */
export declare const buttonTonedVariants: readonly ["primary", "primary-light", "secondary", "tertiary", "quaternary"];
export type ButtonVariant = (typeof buttonVariants)[number];
export type ButtonSize = (typeof buttonSizes)[number];
export type ButtonTone = (typeof buttonTones)[number];
export type ButtonTonedVariant = (typeof buttonTonedVariants)[number];
interface ButtonBaseProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Height, paddings, radius and type scale. */
    size?: ButtonSize;
    /** Primary label. */
    children?: ReactNode;
    /** Quieter text shown after the label, e.g. a count or a shortcut. */
    secondaryText?: ReactNode;
    /** Icon before the label. Sized by the button; pass an `Icon*` component. */
    leftIcon?: ReactNode;
    /** Icon after the label. */
    rightIcon?: ReactNode;
    /** URL of a round image shown before the label (avatar, token logo…). */
    imageSrc?: string;
    /** Stretch to the width of the container. */
    fullWidth?: boolean;
    /**
     * Render the single child element instead of a `<button>`, keeping the
     * button's look and props. Use it for links: `<Button asChild><a href="…">…</a></Button>`.
     */
    asChild?: boolean;
}
interface ButtonDefaultToneProps extends ButtonBaseProps {
    /** Semantic colour. `success` and `danger` support a subset of variants. */
    tone?: 'default';
    /** Visual emphasis (Figma "Type"). */
    variant?: ButtonVariant;
}
interface ButtonTonedProps extends ButtonBaseProps {
    tone: 'success' | 'danger';
    variant?: ButtonTonedVariant;
}
export type ButtonProps = ButtonDefaultToneProps | ButtonTonedProps;
/**
 * Triggers an action. Eight levels of emphasis, five sizes and three tones,
 * with optional icons, image and secondary text.
 */
export declare const Button: import("react").ForwardRefExoticComponent<ButtonProps & import("react").RefAttributes<HTMLButtonElement>>;
export {};
