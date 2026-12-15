import { type InputHTMLAttributes } from 'react';
export declare const toggleSizes: readonly ["sm", "md", "lg", "mobile"];
export type ToggleSize = (typeof toggleSizes)[number];
export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'role' | 'children'> {
    /** Width and height of the switch. `mobile` is the larger one Figma draws for touch screens. */
    size?: ToggleSize;
    /** Controlled state: `true` is on. Pair it with `onCheckedChange`. */
    checked?: boolean;
    /** Initial state when uncontrolled. A form reset goes back to it. */
    defaultChecked?: boolean;
    /** Called with the new state when the user flips the switch. */
    onCheckedChange?: (checked: boolean) => void;
    /** Prevents interaction and leaves the value out of the submitted form. */
    disabled?: boolean;
    /** Classes for the visible switch. Every other attribute goes to the `<input>`. */
    className?: string;
}
/**
 * A switch for a setting that is on or off and applies at once. It has no label
 * of its own: name it with a `<label>`, `aria-label` or `aria-labelledby`.
 *
 * The `ref` and every native attribute (`id`, `name`, `value`, `required`,
 * `aria-*`…) go to the `<input type="checkbox" role="switch">`; `className` and
 * `style` go to the element that draws the switch.
 */
export declare const Toggle: import("react").ForwardRefExoticComponent<ToggleProps & import("react").RefAttributes<HTMLInputElement>>;
