import { type HTMLAttributes, type ReactNode } from 'react';
export declare const infoNoteTones: readonly ["default", "info", "success", "warning", "danger"];
export declare const infoNoteSizes: readonly ["sm", "md", "lg"];
export type InfoNoteTone = (typeof infoNoteTones)[number];
export type InfoNoteSize = (typeof infoNoteSizes)[number];
export interface InfoNoteProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * Meaning of the note, carried by the colour of its surface, text and icon
     * (Figma "State"). Colour is the only signal: let the text say what it means.
     */
    tone?: InfoNoteTone;
    /** Paddings, radius, icon size and type scale. */
    size?: InfoNoteSize;
    /** The message. It wraps onto as many lines as it needs. */
    children?: ReactNode;
    /** Icon before the text. Sized and coloured by the note; pass an `Icon*` component. */
    icon?: ReactNode;
}
/**
 * A short, tinted remark placed next to the content it comments on. Five tones
 * and three sizes, with an optional icon; it is static and has no actions.
 */
export declare const InfoNote: import("react").ForwardRefExoticComponent<InfoNoteProps & import("react").RefAttributes<HTMLDivElement>>;
