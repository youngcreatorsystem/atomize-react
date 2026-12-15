import { type ButtonHTMLAttributes, type ComponentPropsWithoutRef, type CSSProperties, type ReactNode } from 'react';
import { Select as SelectPrimitive } from 'radix-ui';
import { type HintLabelSize } from '../HintLabel';
import { type InputSize } from '../Input';
import { type InputLabelSize } from '../InputLabel';
export declare const selectSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export declare const selectVariants: readonly ["default", "dark", "focus", "primary-light"];
export declare const selectSides: readonly ["top", "right", "bottom", "left"];
export declare const selectAligns: readonly ["start", "center", "end"];
export type SelectSize = InputSize;
export type SelectVariant = (typeof selectVariants)[number];
export type SelectSide = (typeof selectSides)[number];
export type SelectAlign = (typeof selectAligns)[number];
type RadixContentProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Content>;
export interface SelectProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'value' | 'defaultValue' | 'type' | 'role' | 'dir'> {
    /** The options: `Select.Item` elements. */
    children?: ReactNode;
    /** The selected value, when controlled. Pair it with `onValueChange`. */
    value?: string;
    /** The value selected at first, when uncontrolled. */
    defaultValue?: string;
    /** Called with the value of the option the user picks. */
    onValueChange?: (value: string) => void;
    /** Whether the list is open, when controlled. Pair it with `onOpenChange`. */
    open?: boolean;
    /** Whether the list starts open, when uncontrolled. */
    defaultOpen?: boolean;
    /** Called when the list opens or closes. */
    onOpenChange?: (open: boolean) => void;
    /** Text shown while no option is selected (Figma "Select option"). */
    placeholder?: ReactNode;
    /** Name the value is submitted under in a native form. */
    name?: string;
    /** `id` of the form the select belongs to, when it is not inside it. */
    form?: string;
    /** Makes a value mandatory when the form is submitted. */
    required?: boolean;
    /** Hint for the browser's autofill, as on a native `<select>`. */
    autoComplete?: string;
    /** Prevents interaction and paints the disabled state, label and hint included. */
    disabled?: boolean;
    /**
     * Marks the value as invalid: sets `aria-invalid` and paints the danger
     * state. Passing an `error` does it too, and says what is wrong.
     */
    invalid?: boolean;
    /** Height, paddings, radius, icon size and type scale of the trigger: the sizes of `Input`. */
    size?: SelectSize;
    /**
     * Look of the trigger at rest (Figma "State"): `default`; `dark`
     * ("default_dark") on a darker surface; `focus`, the quieter look Figma uses
     * in the pagination and in the browser window; `primary-light`
     * ("primary_light"), tinted with the primary colour.
     */
    variant?: SelectVariant;
    /** Stretches the select to the width of its container. By default it is as wide as its content. */
    fullWidth?: boolean;
    /** Icon before the value. Sized by the select; pass an `Icon*` component. */
    leftIcon?: ReactNode;
    /** URL of a round image shown before the value (token logo, avatar…). Decorative. */
    imageSrc?: string;
    /** Quieter text shown after the value, e.g. a unit. Not part of the value. */
    secondaryText?: ReactNode;
    /** Icon after the value. Defaults to a chevron; pass `null` to remove it. Decorative. */
    rightIcon?: ReactNode;
    /**
     * The name of the select, shown above it in a native `<label>` tied to the
     * trigger. Without one, name the select with `aria-label` or `aria-labelledby`.
     */
    label?: ReactNode;
    /** Quieter text after the label, e.g. "(optional)". Part of the accessible name. */
    labelSupportText?: ReactNode;
    /** Icon after the label text. Sized by the label; pass an `Icon*` component. */
    labelIcon?: ReactNode;
    /** Type scale of the label: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md`. */
    labelSize?: InputLabelSize;
    /** Helper text under the select. It is read with the select, as its description. */
    hint?: ReactNode;
    /** Quieter text after the hint or the error. */
    hintSupportText?: ReactNode;
    /** Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. */
    hintIcon?: ReactNode;
    /** Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md`. */
    hintSize?: HintLabelSize;
    /**
     * What is wrong with the value. It takes the place of the hint, paints the
     * select in the danger state, marks it invalid and is announced by screen
     * readers when it appears.
     */
    error?: ReactNode;
    /** Side of the trigger the list opens on. It flips when there is no room. */
    side?: SelectSide;
    /** Distance between the trigger and the list, in pixels. */
    sideOffset?: number;
    /** How the list lines up with the trigger along that side. */
    align?: SelectAlign;
    /** Shift from the `start` or `end` alignment, in pixels. */
    alignOffset?: number;
    /** Flips the side and shifts the list to keep it inside the viewport. */
    avoidCollisions?: boolean;
    /** Distance to keep from the edges of the viewport when avoiding collisions, in pixels. */
    collisionPadding?: RadixContentProps['collisionPadding'];
    /** Element the list is portalled into. Defaults to `document.body`. */
    container?: Element | DocumentFragment | null;
    /** Reading direction, for the placement and the keyboard. Inherited from Radix's `Direction.Provider` when not set. */
    dir?: 'ltr' | 'rtl';
    /** Classes for the select (the column of label, trigger and hint). Every other attribute goes to the trigger. */
    className?: string;
    /** Inline styles for the select. */
    style?: CSSProperties;
}
/**
 * A field that picks one option from a list, with `Select.Item` options.
 * Radix Select gives it the keyboard, typeahead, focus management and a
 * hidden native `<select>` for forms; the trigger is the kit's input box and
 * the options are `ListItem`s on the `Menu` surface.
 *
 * The `ref` and every other attribute (`id`, `aria-*`, `onFocus`…) go to the
 * trigger, a `<button role="combobox">`; `className` and `style` go to the
 * column that holds label, trigger and hint.
 */
export declare const Select: import("react").ForwardRefExoticComponent<SelectProps & import("react").RefAttributes<HTMLButtonElement>> & {
    Item: import("react").ForwardRefExoticComponent<import("./SelectItem").SelectItemProps & import("react").RefAttributes<HTMLDivElement>>;
};
export {};
