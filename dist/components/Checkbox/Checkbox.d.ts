import { type InputHTMLAttributes } from 'react';
export declare const checkboxSizes: readonly ["sm", "md", "lg"];
export type CheckboxSize = (typeof checkboxSizes)[number];
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'children'> {
    /** Side of the box and of the mark inside it. */
    size?: CheckboxSize;
    /** Controlled state. Pair it with `onCheckedChange`. */
    checked?: boolean;
    /** Initial state when uncontrolled. A form reset goes back to it. */
    defaultChecked?: boolean;
    /**
     * Shows the mixed state (a dash), for a parent whose children are only partly
     * checked. It is exposed as `aria-checked="mixed"` and wins over `checked`
     * visually; the value submitted with a form is still `checked`. The prop is
     * the source of truth: switch it off yourself in `onCheckedChange`.
     */
    indeterminate?: boolean;
    /** Called with the new state when the user toggles the checkbox. */
    onCheckedChange?: (checked: boolean) => void;
    /** Prevents interaction and leaves the value out of the submitted form. */
    disabled?: boolean;
    /** Classes for the visible box. Every other attribute goes to the `<input>`. */
    className?: string;
}
/**
 * A box that is checked, unchecked or, for a parent of partly checked items,
 * indeterminate. It has no label of its own: name it with a `<label>`,
 * `aria-label` or `aria-labelledby`.
 *
 * The `ref` and every native attribute (`id`, `name`, `value`, `required`,
 * `aria-*`…) go to the `<input type="checkbox">`; `className` and `style` go to
 * the element that draws the box.
 */
export declare const Checkbox: import("react").ForwardRefExoticComponent<CheckboxProps & import("react").RefAttributes<HTMLInputElement>>;
