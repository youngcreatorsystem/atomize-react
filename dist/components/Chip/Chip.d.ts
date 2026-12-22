import { type ButtonHTMLAttributes, type MouseEvent, type ReactNode } from 'react';
export declare const chipSizes: readonly ["xs", "sm", "md", "lg"];
export type ChipSize = (typeof chipSizes)[number];
export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-pressed'> {
    /** Height, paddings, radius and type scale. */
    size?: ChipSize;
    /** Whether the chip is on (Figma "Type" selected). Makes it controlled; pair it with `onSelectedChange`. */
    selected?: boolean;
    /** Whether the chip starts on, when it keeps its own state. */
    defaultSelected?: boolean;
    /** Called with the next state when the user toggles the chip. */
    onSelectedChange?: (selected: boolean) => void;
    /** Primary label. */
    children?: ReactNode;
    /** Quieter text shown after the label, e.g. a count. */
    secondaryText?: ReactNode;
    /** Icon before the label. Sized by the chip; pass an `Icon*` component. */
    leftIcon?: ReactNode;
    /** Icon after the label. */
    rightIcon?: ReactNode;
    /** URL of a small round image shown before the label (logo, flag…). */
    imageSrc?: string;
    /**
     * Avatar shown at the start (Figma "Chip_special"). The chip becomes a pill
     * and sizes the avatar; pass an `Avatar` or an `<img>`. Takes the place of
     * `leftIcon` and `imageSrc`.
     */
    avatar?: ReactNode;
    /**
     * Paints the chip as lifted (Figma "drag" state). Visual only: set it from
     * your drag-and-drop code while the chip is being moved.
     */
    dragging?: boolean;
    /**
     * Adds a remove button after the label and is called when it is activated.
     * The chip then renders a wrapper holding two sibling buttons: `className`
     * and `style` go to the wrapper, the ref and every other attribute to the
     * toggle button.
     */
    onRemove?: (event: MouseEvent<HTMLButtonElement>) => void;
    /** Accessible name of the remove button; the chip's own name is appended to it. */
    removeLabel?: string;
}
/**
 * A compact toggle for filters and multiple choices: pressing it switches it
 * on or off. Four sizes (`lg` is the answer pill of a form), with optional icons, image, avatar, secondary text
 * and a remove button.
 */
export declare const Chip: import("react").ForwardRefExoticComponent<ChipProps & import("react").RefAttributes<HTMLButtonElement>>;
