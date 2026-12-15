import { type CSSProperties, type ReactNode } from 'react';
import { type LabelFieldDirection, type LabelFieldSize } from '../CheckboxField/labelField';
import { type RadioProps } from '../Radio';
export declare const radioFieldSizes: readonly ["sm", "md"];
export declare const radioFieldDirections: readonly ["left", "right"];
export type RadioFieldSize = LabelFieldSize;
export type RadioFieldDirection = LabelFieldDirection;
export interface RadioFieldProps extends Omit<RadioProps, 'size' | 'className' | 'style'> {
    /** The name of the option, shown next to the circle. It is the radio's accessible name. */
    label: ReactNode;
    /** Quieter text under the label. Read after the radio as its description, not as part of its name. */
    description?: ReactNode;
    /**
     * Size of the circle, of the texts and of the gap between them. Inside a
     * `RadioGroup` it defaults to the group's size.
     */
    size?: RadioFieldSize;
    /**
     * Side the circle sits on: `left` puts it before the text, `right` after it,
     * at the end of the row. It follows the writing direction in RTL.
     */
    direction?: RadioFieldDirection;
    /** Classes for the row (the `<label>` around circle and text). Every other attribute goes to the `<input>`. */
    className?: string;
    /** Inline styles for the row. */
    style?: CSSProperties;
}
/**
 * A `Radio` with its label and an optional description. The whole row is a
 * native `<label>`: pressing the text selects the option. Put the options in a
 * `RadioGroup`, which owns the value, the `name` and the keyboard behaviour.
 *
 * The `ref` and every other prop (`value`, `disabled`, `aria-*`…) go to the
 * `Radio`; `className` and `style` go to the row.
 */
export declare const RadioField: import("react").ForwardRefExoticComponent<RadioFieldProps & import("react").RefAttributes<HTMLInputElement>>;
