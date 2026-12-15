import { type CSSProperties, type HTMLAttributes } from 'react';
import { type DigitInputSize, type DigitInputSurface } from '../DigitInput';
import { type FieldHintProps, type FieldLabelProps } from '../TextField/fieldFrame';
export declare const otpFieldSizes: readonly ["md", "lg"];
export declare const otpFieldSurfaces: readonly ["default", "dark"];
export type OtpFieldSize = DigitInputSize;
export type OtpFieldSurface = DigitInputSurface;
export interface OtpFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange'>, FieldLabelProps, FieldHintProps {
    /** Number of digits in the code, one cell each. */
    length?: number;
    /** Controlled value: the digits entered so far, as one string. Pair it with `onValueChange`. */
    value?: string;
    /** Initial value when uncontrolled. A form reset goes back to it. */
    defaultValue?: string;
    /** Called with the digits entered so far whenever they change. */
    onValueChange?: (value: string) => void;
    /** Called with the whole code when the last missing digit is entered, typed or pasted. */
    onComplete?: (value: string) => void;
    /** Height and type scale of the cells: `md` is 60px tall, `lg` 88px. The label follows. */
    size?: OtpFieldSize;
    /**
     * The surface the cells sit on. `dark` is the fill Figma draws for a cell
     * placed on a darker surface, e.g. inside a card or a panel.
     */
    surface?: OtpFieldSurface;
    /** Shows a dash in the middle of the code, splitting it in two groups. Decorative. */
    separator?: boolean;
    /** Marks the code as invalid and paints the cells in the danger state. An `error` does it for you. */
    invalid?: boolean;
    /** Prevents interaction and leaves the code out of the submitted form. */
    disabled?: boolean;
    /** Every digit must be entered before the form can be submitted. */
    required?: boolean;
    /** Name the code is submitted under, as one value, with a native form. */
    name?: string;
    /** `id` of the form the code belongs to, when the field is not inside it. */
    form?: string;
    /** Puts focus in the first empty cell when the field mounts. */
    autoFocus?: boolean;
    /**
     * `autocomplete` of the first cell. The default lets browsers and phones
     * offer the code received by SMS or e-mail.
     */
    autoComplete?: string;
    /**
     * Accessible name of each cell, from its position (starting at 1) and the
     * number of cells. Replace it to translate it.
     */
    cellLabel?: (index: number, length: number) => string;
    /** Classes for the field (the column of label, code and hint). Every other attribute goes to the group of cells. */
    className?: string;
    /** Inline styles for the field. */
    style?: CSSProperties;
}
/**
 * A one-time code or PIN: a row of `DigitInput` cells that behave as one
 * field, with a label above and a hint or an error below. The value is one
 * string of digits. Typing moves to the next cell, Backspace goes back, the
 * arrow keys move between cells, and a pasted or auto-filled code is spread
 * over the cells.
 *
 * The cells are a `role="group"` named by the label; the `ref` and every
 * native attribute go to that group, `className` and `style` to the field.
 */
export declare const OtpField: import("react").ForwardRefExoticComponent<OtpFieldProps & import("react").RefAttributes<HTMLDivElement>>;
