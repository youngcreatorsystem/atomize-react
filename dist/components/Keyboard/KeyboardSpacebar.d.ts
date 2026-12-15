import type { ReactNode } from 'react';
export interface KeyboardSpacebarProps {
    /** Label of the 44px key after the space bar, e.g. `"@"` (Figma "second_key"). Nothing leaves it out. */
    secondKey?: ReactNode;
    /** Label of the 44px key at the end, e.g. `"."` (Figma "third_key"). Nothing leaves it out. */
    thirdKey?: ReactNode;
}
/**
 * Figma: Mobile Keyboard / Keyboard_spacebar. The blank space bar, which takes
 * the room its row leaves, and up to two 44px keys after it. Private to
 * `Keyboard`.
 */
export declare function KeyboardSpacebar({ secondKey, thirdKey }: KeyboardSpacebarProps): import("react").JSX.Element;
