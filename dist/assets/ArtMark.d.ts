import { type HTMLAttributes } from 'react';
import type { ArtComponent } from './createArt';
export interface ArtMarkProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /**
     * Width and height. A number is treated as px. Defaults to the
     * `--az-mark-size` custom property (set by parent components) or 24px.
     */
    size?: number | string;
    /** Accessible name. Without it the mark is decorative and hidden from assistive tech. */
    label?: string;
}
/** Internal: the element shared by Token, Network and Wallet. */
export declare const ArtMark: import("react").ForwardRefExoticComponent<ArtMarkProps & {
    art: ArtComponent;
} & import("react").RefAttributes<HTMLSpanElement>>;
