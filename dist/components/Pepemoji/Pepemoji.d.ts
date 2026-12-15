import { type HTMLAttributes } from 'react';
import { pepemojiSources } from '../../assets/generated/pepemoji';
export type PepemojiName = keyof typeof pepemojiSources;
export declare const pepemojiNames: PepemojiName[];
/**
 * Fetches images ahead of time, e.g. before opening a picker, so they appear
 * at once. Resolves when all of them are ready.
 */
export declare function preloadPepemoji(names?: readonly PepemojiName[]): Promise<void>;
export interface PepemojiProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Which sticker, as named in Figma. */
    name: PepemojiName;
    /**
     * Width and height. A number is treated as px.
     * @default 56px
     */
    size?: number | string;
    /**
     * Accessible name, e.g. "Happy". Without it the sticker is decorative and
     * hidden from assistive tech: give one whenever it carries the message.
     */
    label?: string;
}
/**
 * A Pepe sticker from the kit. The image loads on first use; until then the
 * component is an empty box of its final size, so nothing moves when it arrives.
 */
export declare const Pepemoji: import("react").ForwardRefExoticComponent<PepemojiProps & import("react").RefAttributes<HTMLSpanElement>>;
