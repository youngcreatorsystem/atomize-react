import { type CSSProperties } from 'react';
import { type FloatingInputProps, type FloatingInputSize, type FloatingInputSurface } from '../FloatingInput';
import { type FieldHintProps } from '../TextField/fieldFrame';
export declare const floatingTextFieldSizes: readonly ["md", "lg"];
export declare const floatingTextFieldSurfaces: readonly ["default", "dark"];
export type FloatingTextFieldSize = FloatingInputSize;
export type FloatingTextFieldSurface = FloatingInputSurface;
export interface FloatingTextFieldProps extends Omit<FloatingInputProps, 'className' | 'style'>, FieldHintProps {
    /** Classes for the field (the column of input and hint). Every other attribute goes to the `<input>`. */
    className?: string;
    /** Inline styles for the field. */
    style?: CSSProperties;
}
/**
 * A single-line text field with its label inside the box: a `FloatingInput`
 * with a hint or an error below, wired together. The hint and the error are
 * the input's description, and an `error` makes it invalid.
 *
 * The `ref` and every other prop (`label`, `labelSupportText`, `value`,
 * `onValueChange`, `size`, `surface`, `leftIcon`, `button`, `name`,
 * `required`, `disabled`, `aria-*`…) go to the `FloatingInput`; `className`
 * and `style` go to the field.
 */
export declare const FloatingTextField: import("react").ForwardRefExoticComponent<FloatingTextFieldProps & import("react").RefAttributes<HTMLInputElement>>;
