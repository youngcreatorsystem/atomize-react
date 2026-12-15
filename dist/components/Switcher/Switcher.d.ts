import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
export declare const switcherVariants: readonly ["default", "secondary"];
export declare const switcherSizes: readonly ["xs", "sm", "md", "lg", "xl"];
/** Looks Figma draws for the selected item (`Switcher_item` "Type", minus `inactive`). */
export declare const switcherActiveVariants: readonly ["active-primary", "active-primary-light", "active-secondary", "active", "active-neutral"];
export type SwitcherVariant = (typeof switcherVariants)[number];
export type SwitcherSize = (typeof switcherSizes)[number];
export type SwitcherActiveVariant = (typeof switcherActiveVariants)[number];
export interface SwitcherProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'dir'> {
    /** Look of the track (Figma "Type"): translucent `default`, or raised `secondary`. */
    variant?: SwitcherVariant;
    /** Height, paddings, radius and type scale of the track and of its items. */
    size?: SwitcherSize;
    /**
     * Look of the selected item (Figma `Switcher_item` "Type"). Defaults to the
     * one Figma pairs with the track: `active` on `default`, `active-primary-light`
     * on `secondary`.
     */
    activeVariant?: SwitcherActiveVariant;
    /** Value of the selected item, when controlled. Use with `onValueChange`. */
    value?: string;
    /** Value of the item selected at first, when uncontrolled. */
    defaultValue?: string;
    /** Called with the value of the item the user selects. */
    onValueChange?: (value: string) => void;
    /** Name the selected value is submitted under, inside a form. */
    name?: string;
    /** Id of the form the switcher belongs to, when it is rendered outside of it. */
    form?: string;
    /** Blocks form submission until an item is selected. */
    required?: boolean;
    /** Disables every item. */
    disabled?: boolean;
    /** Reading direction, for arrow-key navigation. Inherited from the document by default. */
    dir?: 'ltr' | 'rtl';
    /** Whether arrow-key navigation wraps from the last item to the first. */
    loop?: boolean;
    /** The options: `Switcher.Item` elements. */
    children?: ReactNode;
}
export interface SwitcherItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'children'> {
    /** Value selected when the item is chosen, and submitted with the form. */
    value: string;
    /** Primary label. */
    children?: ReactNode;
    /** Quieter text shown after the label, e.g. a count. */
    secondaryText?: ReactNode;
    /** Icon before the label. Sized by the switcher; pass an `Icon*` component. */
    leftIcon?: ReactNode;
    /** Icon after the label. */
    rightIcon?: ReactNode;
    /** URL of a round image shown before the label (avatar, token logo…). */
    imageSrc?: string;
}
/** One option of a `Switcher`. Selected with a click, Space or the arrow keys. */
export declare const SwitcherItem: import("react").ForwardRefExoticComponent<SwitcherItemProps & import("react").RefAttributes<HTMLButtonElement>>;
/**
 * A segmented control: a track of mutually exclusive options, one of which is
 * always selected. It is a radio group, so it takes one tab stop, the arrow
 * keys move the selection, and inside a form it submits `name` and the
 * selected `value`. Give it a name with `aria-label` or `aria-labelledby`.
 */
export declare const Switcher: import("react").ForwardRefExoticComponent<SwitcherProps & import("react").RefAttributes<HTMLDivElement>> & {
    Item: import("react").ForwardRefExoticComponent<SwitcherItemProps & import("react").RefAttributes<HTMLButtonElement>>;
};
