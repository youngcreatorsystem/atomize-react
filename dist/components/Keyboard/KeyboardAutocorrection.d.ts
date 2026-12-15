import { type ReactNode } from 'react';
export interface KeyboardAutocorrectionProps {
    /** The suggested words, in reading order. Figma writes three. */
    suggestions: readonly ReactNode[];
}
/**
 * Figma: Mobile Keyboard / Keyboard_autocorrection. The row of suggested words
 * above the keys, with a hairline between neighbours. Private to `Keyboard`.
 */
export declare function KeyboardAutocorrection({ suggestions }: KeyboardAutocorrectionProps): import("react").JSX.Element;
