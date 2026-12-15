import { type CSSProperties } from 'react';
import { type InputProps, type InputSize, type InputSurface } from '../Input';
import { type FieldHintProps, type FieldLabelProps } from './fieldFrame';
export declare const textFieldSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export declare const textFieldSurfaces: readonly ["default", "dark"];
export type TextFieldSize = InputSize;
export type TextFieldSurface = InputSurface;
export interface TextFieldProps extends Omit<InputProps, 'className' | 'style'>, FieldLabelProps, FieldHintProps {
    /** Classes for the field (the column of label, input and hint). Every other attribute goes to the `<input>`. */
    className?: string;
    /** Inline styles for the field. */
    style?: CSSProperties;
}
/**
 * A single-line text field: an `Input` with its label above and a hint or an
 * error below, wired together. The label is tied to the input, the hint and
 * the error are its description, and an `error` makes it invalid.
 *
 * The `ref` and every other prop (`value`, `onValueChange`, `size`, `surface`,
 * `leftIcon`, `button`, `name`, `required`, `disabled`, `aria-*`…) go to the
 * `Input`; `className` and `style` go to the field.
 */
export declare const TextField: import("react").ForwardRefExoticComponent<TextFieldProps & import("react").RefAttributes<HTMLInputElement>>;
