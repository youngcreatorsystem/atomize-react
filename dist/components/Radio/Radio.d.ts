import { type InputHTMLAttributes } from 'react';
export declare const radioSizes: readonly ["sm", "md"];
export type RadioSize = (typeof radioSizes)[number];
export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'children' | 'value'> {
    /** Diameter of the circle. Inside a `RadioGroup` it defaults to the group's size. */
    size?: RadioSize;
    /**
     * What the radio stands for. Inside a `RadioGroup` it is required: the radio
     * is selected while the group's value equals it. In a form it is the value
     * submitted under the group's `name`.
     */
    value?: string;
    /** Controlled state of a radio used on its own. A `RadioGroup` sets it for you. */
    checked?: boolean;
    /** Initial state of a radio used on its own. A `RadioGroup` sets it for you. */
    defaultChecked?: boolean;
    /** Prevents interaction. A disabled `RadioGroup` disables every radio in it. */
    disabled?: boolean;
    /** Classes for the visible circle. Every other attribute goes to the `<input>`. */
    className?: string;
}
/**
 * One option of a set where only one can be selected. Put the options in a
 * `RadioGroup`, which owns the value, the `name` and the keyboard behaviour.
 * It has no label of its own: name it with a `<label>`, `aria-label` or
 * `aria-labelledby`.
 *
 * The `ref` and every native attribute (`id`, `aria-*`…) go to the
 * `<input type="radio">`; `className` and `style` go to the element that draws
 * the circle.
 */
export declare const Radio: import("react").ForwardRefExoticComponent<RadioProps & import("react").RefAttributes<HTMLInputElement>>;
