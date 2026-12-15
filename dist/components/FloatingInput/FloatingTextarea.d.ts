import { type ReactNode, type TextareaHTMLAttributes } from 'react';
import { type FloatingInputSize, type FloatingInputSurface } from './FloatingInput';
export declare const floatingTextareaSizes: readonly ["md", "lg"];
export declare const floatingTextareaSurfaces: readonly ["default", "dark"];
export type FloatingTextareaSize = FloatingInputSize;
export type FloatingTextareaSurface = FloatingInputSurface;
export interface FloatingTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    /**
     * The name of the field, shown inside the box: it rests on the first line
     * and floats above the text when the field has focus or a value. It is a
     * real `<label>` tied to the textarea.
     */
    label: ReactNode;
    /** Minimum height, paddings, radius and type scale. */
    size?: FloatingTextareaSize;
    /**
     * The surface the field sits on. `dark` is the fill Figma draws for a field
     * placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel.
     */
    surface?: FloatingTextareaSurface;
    /**
     * Marks the value as invalid: sets `aria-invalid` and paints the danger
     * state. Say what is wrong in a `HintLabel` linked with `aria-describedby`.
     */
    invalid?: boolean;
    /** Called with the new value on every change. `onChange` still receives the native event. */
    onValueChange?: (value: string) => void;
}
/**
 * A multi-line text field with its label inside the box (Figma
 * "Input_cell_special", Type=textarea). It starts at the minimum height of its
 * size and grows with the text where the browser supports `field-sizing`. The
 * ref and every native attribute go to the `<textarea>`; `className` goes to the box.
 */
export declare const FloatingTextarea: import("react").ForwardRefExoticComponent<FloatingTextareaProps & import("react").RefAttributes<HTMLTextAreaElement>>;
