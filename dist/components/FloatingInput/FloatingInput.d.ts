import { type InputHTMLAttributes, type ReactNode } from 'react';
export declare const floatingInputSizes: readonly ["md", "lg"];
export declare const floatingInputSurfaces: readonly ["default", "dark"];
export type FloatingInputSize = (typeof floatingInputSizes)[number];
export type FloatingInputSurface = (typeof floatingInputSurfaces)[number];
export interface FloatingInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    /**
     * The name of the field, shown inside the box: it rests in place of the
     * value and floats above it when the field has focus or a value. It is a
     * real `<label>` tied to the input.
     */
    label: ReactNode;
    /** Quieter text shown after the label, e.g. "(optional)". Part of the label's accessible name. */
    labelSupportText?: ReactNode;
    /** Height, icon size and type scale. */
    size?: FloatingInputSize;
    /**
     * The surface the field sits on. `dark` is the fill Figma draws for a field
     * placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel.
     */
    surface?: FloatingInputSurface;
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
     * `Button`: it becomes `tertiary`, as tall as the field allows and fully
     * rounded, unless it sets `variant` or `size` itself. Disable it yourself
     * when the field is disabled.
     */
    button?: ReactNode;
    /** Called with the new value on every change. `onChange` still receives the native event. */
    onValueChange?: (value: string) => void;
    /** The native `size` attribute: the width of the control in characters. */
    htmlSize?: number;
}
/**
 * A single-line text field with its label inside the box: the label rests in
 * place of the value and floats above it on focus or when filled. Two sizes,
 * two surfaces, with optional icons, image, secondary text and an inner button.
 * The ref and every native attribute go to the `<input>`; `className` goes to the box.
 */
export declare const FloatingInput: import("react").ForwardRefExoticComponent<FloatingInputProps & import("react").RefAttributes<HTMLInputElement>>;
