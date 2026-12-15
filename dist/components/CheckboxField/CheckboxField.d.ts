import { type CSSProperties, type ReactNode } from 'react';
import { type CheckboxProps } from '../Checkbox';
import { type LabelFieldDirection, type LabelFieldSize } from './labelField';
export declare const checkboxFieldSizes: readonly ["sm", "md"];
export declare const checkboxFieldDirections: readonly ["left", "right"];
export type CheckboxFieldSize = LabelFieldSize;
export type CheckboxFieldDirection = LabelFieldDirection;
export interface CheckboxFieldProps extends Omit<CheckboxProps, 'size' | 'className' | 'style'> {
    /** The name of the option, shown next to the box. It is the checkbox's accessible name. */
    label: ReactNode;
    /** Quieter text under the label. Read after the checkbox as its description, not as part of its name. */
    description?: ReactNode;
    /** Size of the box, of the texts and of the gap between them. */
    size?: CheckboxFieldSize;
    /**
     * Side the box sits on: `left` puts it before the text, `right` after it,
     * at the end of the row. It follows the writing direction in RTL.
     */
    direction?: CheckboxFieldDirection;
    /** Classes for the row (the `<label>` around box and text). Every other attribute goes to the `<input>`. */
    className?: string;
    /** Inline styles for the row. */
    style?: CSSProperties;
}
/**
 * A `Checkbox` with its label and an optional description. The whole row is a
 * native `<label>`: pressing the text toggles the box.
 *
 * The `ref` and every other prop (`checked`, `onCheckedChange`, `indeterminate`,
 * `name`, `value`, `required`, `disabled`, `aria-*`…) go to the `Checkbox`;
 * `className` and `style` go to the row.
 */
export declare const CheckboxField: import("react").ForwardRefExoticComponent<CheckboxFieldProps & import("react").RefAttributes<HTMLInputElement>>;
