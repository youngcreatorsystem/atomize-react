import { type InputHTMLAttributes, type ReactNode } from 'react';
export declare const inputSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export declare const inputSurfaces: readonly ["default", "dark"];
export type InputSize = (typeof inputSizes)[number];
export type InputSurface = (typeof inputSurfaces)[number];
/**
 * Size of the `Button` Figma puts inside an input of each size ("default_with_button"):
 * one step smaller than the field, so it fits within the box.
 */
export declare const inputButtonSizes: {
    readonly xs: "xs";
    readonly sm: "xs";
    readonly md: "sm";
    readonly lg: "md";
    readonly xl: "lg";
};
export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    /** Height, paddings, radius, icon size and type scale. */
    size?: InputSize;
    /**
     * The surface the field sits on. `dark` is the fill Figma draws for a field
     * placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel.
     */
    surface?: InputSurface;
    /**
     * Marks the value as invalid: sets `aria-invalid` and paints the danger
     * state. Say what is wrong in a `HintLabel` linked with `aria-describedby`.
     */
    invalid?: boolean;
    /** Icon before the text. Sized by the input; pass an `Icon*` component. */
    leftIcon?: ReactNode;
    /** Icon after the text. Sized by the input; pass an `Icon*` component. */
    rightIcon?: ReactNode;
    /** URL of a round image shown before the text (avatar, token logo…). Decorative. */
    imageSrc?: string;
    /** Quieter text shown after the value, e.g. a unit or a currency. Not part of the value. */
    secondaryText?: ReactNode;
    /**
     * Action inside the box, at the end (Figma "default_with_button"). Pass a
     * `Button`: it becomes `tertiary` and one size smaller than the field unless
     * it sets `variant` or `size` itself. Disable it yourself when the field is disabled.
     */
    button?: ReactNode;
    /** Called with the new value on every change. `onChange` still receives the native event. */
    onValueChange?: (value: string) => void;
    /** The native `size` attribute: the width of the control in characters. */
    htmlSize?: number;
}
/**
 * A single-line text field: the bare box, without label and hint. Five sizes,
 * two surfaces, with optional icons, image, secondary text and an inner button.
 * The ref and every native attribute go to the `<input>`; `className` goes to the box.
 */
export declare const Input: import("react").ForwardRefExoticComponent<InputProps & import("react").RefAttributes<HTMLInputElement>>;
