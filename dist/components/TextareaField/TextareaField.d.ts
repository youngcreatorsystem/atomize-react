import { type CSSProperties } from 'react';
import { type TextareaProps, type TextareaSize, type TextareaSurface } from '../Textarea';
import { type FieldHintProps, type FieldLabelProps } from '../TextField/fieldFrame';
export declare const textareaFieldSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export declare const textareaFieldSurfaces: readonly ["default", "dark"];
export type TextareaFieldSize = TextareaSize;
export type TextareaFieldSurface = TextareaSurface;
export interface TextareaFieldProps extends Omit<TextareaProps, 'className' | 'style'>, FieldLabelProps, FieldHintProps {
    /** Classes for the field (the column of label, textarea and hint). Every other attribute goes to the `<textarea>`. */
    className?: string;
    /** Inline styles for the field. */
    style?: CSSProperties;
}
/**
 * A multi-line text field: a `Textarea` with its label above and a hint or an
 * error below, wired together. The label is tied to the textarea, the hint and
 * the error are its description, and an `error` makes it invalid.
 *
 * The `ref` and every other prop (`value`, `onValueChange`, `size`, `surface`,
 * `rows`, `name`, `required`, `disabled`, `aria-*`…) go to the `Textarea`;
 * `className` and `style` go to the field.
 */
export declare const TextareaField: import("react").ForwardRefExoticComponent<TextareaFieldProps & import("react").RefAttributes<HTMLTextAreaElement>>;
