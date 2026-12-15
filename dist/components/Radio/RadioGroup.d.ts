import { type HTMLAttributes, type ReactNode } from 'react';
import type { RadioSize } from './Radio';
export interface RadioGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue'> {
    /**
     * Controlled value: the `value` of the selected `Radio`, or `null` for none.
     * Pair it with `onValueChange`.
     */
    value?: string | null;
    /** Value selected at first when uncontrolled. A form reset goes back to it. */
    defaultValue?: string;
    /** Called with the `value` of the radio the user selects. */
    onValueChange?: (value: string) => void;
    /**
     * Name the selected value is submitted under. It is also what ties the radios
     * together, so one is generated when you leave it out; set it whenever the
     * group sits in a form.
     */
    name?: string;
    /** Disables every radio in the group. */
    disabled?: boolean;
    /** A radio must be selected before the form can be submitted. */
    required?: boolean;
    /** Size of the radios in the group, unless one sets its own. */
    size?: RadioSize;
    /** The `Radio` controls, with their labels and any layout around them. */
    children?: ReactNode;
}
/**
 * Groups `Radio` controls into one choice: it owns the value and the `name`,
 * and is a single tab stop where the arrow keys move the selection.
 * Name the group with `aria-label` or `aria-labelledby`.
 *
 * It only groups: Figma draws no layout for a set of radios, so arrange the
 * children yourself (or through `className`).
 */
export declare const RadioGroup: import("react").ForwardRefExoticComponent<RadioGroupProps & import("react").RefAttributes<HTMLDivElement>>;
