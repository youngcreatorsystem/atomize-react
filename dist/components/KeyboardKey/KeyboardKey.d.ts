import { type HTMLAttributes, type ReactNode } from 'react';
export declare const keyboardKeyVariants: readonly ["default", "small", "small-blue", "numeric-abc", "symbols", "emoji", "key-emoji", "key-emoji-solid"];
export type KeyboardKeyVariant = (typeof keyboardKeyVariants)[number];
export interface KeyboardKeyProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /**
     * Which key of the on-screen keyboard to draw (Figma "Type"). `default` is a
     * letter key; `small` and `small-blue` are the wide keys with a short label
     * ("123", "return"), the blue one for the main action; `numeric-abc` is a key
     * of the number pad, a digit over its letters; `symbols` is the flat key of
     * the number pad that holds a row of glyphs; `emoji` is one cell of the emoji
     * grid; `key-emoji` and `key-emoji-solid` are the 28px glyph that switches to
     * the emoji keyboard, at rest and selected.
     */
    variant?: KeyboardKeyVariant;
    /**
     * What the key shows: a letter, a short label, a digit, an emoji. The
     * `symbols`, `key-emoji` and `key-emoji-solid` variants draw the glyphs of
     * the kit by default ("+ * #" and the emoji face); pass other glyphs to
     * replace them.
     */
    children?: ReactNode;
    /**
     * Small spaced-out caption under the digit of a `numeric-abc` key, e.g.
     * `"DEF"` (Figma "secondary_text"). Only that variant has room for it: the
     * other variants ignore it.
     */
    secondaryText?: ReactNode;
}
/**
 * One key of the mobile on-screen keyboard, as drawn in device mock-ups. It is
 * a static picture of a key: Figma draws no pressed, hover or focus state, so
 * it is not a control.
 */
export declare const KeyboardKey: import("react").ForwardRefExoticComponent<KeyboardKeyProps & import("react").RefAttributes<HTMLSpanElement>>;
