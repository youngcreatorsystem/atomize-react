import { type HTMLAttributes, type ReactNode } from 'react';
export declare const keyboardVariants: readonly ["upper-case", "lower-case", "numbers", "numeric", "emoji"];
export type KeyboardVariant = (typeof keyboardVariants)[number];
export interface KeyboardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * Which keyboard to draw (Figma "Type"). `upper-case` and `lower-case` are
     * the letters with shift engaged and at rest; `numbers` is the digits and
     * punctuation reached from "123"; `numeric` is the number pad, a digit over
     * its letters; `emoji` is the emoji grid with its search field and categories.
     */
    variant?: KeyboardVariant;
    /**
     * The bar at the bottom edge that stands for the home gesture (Figma
     * "Home_indicator"). Switch it off when the device frame around the keyboard
     * draws its own.
     */
    homeIndicator?: boolean;
    /**
     * The words in the row above the keys (Figma "Keyboard_autocorrection"), in
     * reading order. Defaults to the three Figma writes: "The", "Are", "I’m" on
     * `upper-case` and "the", "are", "I’m" on `lower-case` and `numbers`. The
     * other keyboards have no such row.
     */
    suggestions?: readonly ReactNode[];
    /**
     * Label of a 44px key after the space bar, e.g. `"@"` (Figma "second_key" of
     * the space bar). The letter and number keyboards only.
     */
    secondKey?: ReactNode;
    /**
     * Label of a second 44px key after the space bar, e.g. `"."` (Figma
     * "third_key" of the space bar). The letter and number keyboards only.
     */
    thirdKey?: ReactNode;
    /** Text of the search field of the `emoji` keyboard. Defaults to "Search Emoji", as in Figma. */
    searchPlaceholder?: ReactNode;
    /**
     * Accessible name, e.g. `"On-screen keyboard"`. With it the keyboard is
     * exposed as one image; without it the keyboard is decorative and hidden from
     * assistive tech. It is a picture either way: no key can be pressed.
     */
    label?: string;
}
/**
 * The mobile on-screen keyboard, for device mock-ups: letters, numbers, the
 * number pad and the emoji grid. It is a picture of the system keyboard: Figma
 * draws no pressed state and nothing in it can be pressed or focused.
 */
export declare const Keyboard: import("react").ForwardRefExoticComponent<KeyboardProps & import("react").RefAttributes<HTMLDivElement>>;
