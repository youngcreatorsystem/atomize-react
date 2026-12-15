import { type TextareaHTMLAttributes } from 'react';
import { type InputSize, type InputSurface } from '../Input';
export declare const textareaSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export declare const textareaSurfaces: readonly ["default", "dark"];
export type TextareaSize = InputSize;
export type TextareaSurface = InputSurface;
export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    /** Minimum height, paddings, radius and type scale. */
    size?: TextareaSize;
    /**
     * The surface the field sits on. `dark` is the fill Figma draws for a field
     * placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel.
     */
    surface?: TextareaSurface;
    /**
     * Marks the value as invalid: sets `aria-invalid` and paints the danger
     * state. Say what is wrong in a `HintLabel` linked with `aria-describedby`.
     */
    invalid?: boolean;
    /** Called with the new value on every change. `onChange` still receives the native event. */
    onValueChange?: (value: string) => void;
}
/**
 * A multi-line text field: the bare box, without label and hint. Five sizes
 * and two surfaces, with the states of `Input`. It starts at the minimum
 * height of its size and grows with the text where the browser supports
 * `field-sizing`. The ref and every native attribute go to the `<textarea>`;
 * `className` goes to the box.
 */
export declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
