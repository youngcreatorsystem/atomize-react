import { type CSSProperties, type ReactNode } from 'react';
import { type LabelFieldDirection, type LabelFieldSize } from '../CheckboxField/labelField';
import { type ToggleProps } from '../Toggle';
export declare const toggleFieldSizes: readonly ["sm", "md"];
export declare const toggleFieldDirections: readonly ["left", "right"];
export type ToggleFieldSize = LabelFieldSize;
export type ToggleFieldDirection = LabelFieldDirection;
export interface ToggleFieldProps extends Omit<ToggleProps, 'size' | 'className' | 'style'> {
    /** The name of the setting, shown next to the switch. It is the switch's accessible name. */
    label: ReactNode;
    /** Quieter text under the label. Read after the switch as its description, not as part of its name. */
    description?: ReactNode;
    /** Size of the switch, of the texts and of the gap between them. */
    size?: ToggleFieldSize;
    /**
     * Side the switch sits on: `left` puts it before the text, `right` after it,
     * at the end of the row. It follows the writing direction in RTL.
     */
    direction?: ToggleFieldDirection;
    /** Classes for the row (the `<label>` around switch and text). Every other attribute goes to the `<input>`. */
    className?: string;
    /** Inline styles for the row. */
    style?: CSSProperties;
}
/**
 * A `Toggle` with its label and an optional description. The whole row is a
 * native `<label>`: pressing the text flips the switch.
 *
 * The `ref` and every other prop (`checked`, `onCheckedChange`, `name`,
 * `value`, `required`, `disabled`, `aria-*`…) go to the `Toggle`; `className`
 * and `style` go to the row.
 */
export declare const ToggleField: import("react").ForwardRefExoticComponent<ToggleFieldProps & import("react").RefAttributes<HTMLInputElement>>;
