import type { ReactNode } from 'react';
export declare const keyboardGlyphs: {
    /** Shift, engaged. Figma: SF Symbol U+10019D in Keyboard_key 22121:16533 (Type=upper_case). */
    shiftFilled: import("react").JSX.Element;
    /** Shift, at rest. Figma: SF Symbol U+10019E in Keyboard_key 22122:36011 (Type=lower_case). */
    shift: import("react").JSX.Element;
    /** Delete backward. Figma: SF Symbol U+101088 in Keyboard_key 22121:16541, 22122:36020, 22122:36107. */
    delete: import("react").JSX.Element;
    /** Delete of the number pad. Figma: SF Symbol U+10019B in Keyboard_key 22122:36489 (Type=numeric). */
    deleteLeft: import("react").JSX.Element;
    /** Return. Figma: SF Symbol U+100147 in Keyboard_key 22121:16545, 22122:36024, 22122:36111. */
    return: import("react").JSX.Element;
    /** Dictation. Figma: SF Symbol U+1002B0, text 22121:16689 (27×28).  */
    mic: import("react").JSX.Element;
    /** Search field of the emoji keyboard. Figma: SF Symbol U+1002AB, text 22122:36262 (22×20).  */
    search: import("react").JSX.Element;
    /** Back to the letters, on the emoji keyboard. Figma: vector "ABC" 22122:36384 (36×14). */
    abc: import("react").JSX.Element;
};
export interface KeyboardEmojiCategory {
    /** Stable key of the category, also written to `data-category`. */
    name: string;
    /** The artwork. */
    glyph: ReactNode;
    /** The category the grid is showing: Figma fills its cell. */
    active?: boolean;
}
/** The row of categories under the emoji grid (Figma "Types"), in Figma's order. */
export declare const keyboardEmojiCategories: readonly KeyboardEmojiCategory[];
