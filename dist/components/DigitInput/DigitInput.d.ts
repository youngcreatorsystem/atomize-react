import { type InputHTMLAttributes } from 'react';
export declare const digitInputSizes: readonly ["md", "lg"];
export declare const digitInputSurfaces: readonly ["default", "dark"];
export type DigitInputSize = (typeof digitInputSizes)[number];
export type DigitInputSurface = (typeof digitInputSurfaces)[number];
export interface DigitInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
    /** Height, paddings and type scale: `md` is 60px tall, `lg` 88px. The width is the same. */
    size?: DigitInputSize;
    /**
     * The surface the cell sits on. `dark` is the fill Figma draws for a cell
     * placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel.
     */
    surface?: DigitInputSurface;
    /** Marks the digit as invalid: sets `aria-invalid` and paints the danger state. */
    invalid?: boolean;
    /** Called with the new value on every change. `onChange` still receives the native event. */
    onValueChange?: (value: string) => void;
}
/**
 * One cell of a one-time code or PIN: a native `<input>` that takes a single
 * character and brings up the numeric keypad. It is one field, not the whole
 * code: moving between cells, pasting and the group's label belong to the
 * field that lays several of them out. Give each cell an accessible name
 * (`aria-label="Digit 1 of 6"`).
 */
export declare const DigitInput: import("react").ForwardRefExoticComponent<DigitInputProps & import("react").RefAttributes<HTMLInputElement>>;
