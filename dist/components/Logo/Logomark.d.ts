import { type HTMLAttributes } from 'react';
export declare const logomarkVariants: readonly ["default", "naked", "plus", "custom", "placeholder"];
export type LogomarkVariant = (typeof logomarkVariants)[number];
/** A number is treated as px. */
export declare const toLength: (size: number | string | undefined) => string | undefined;
export interface LogomarkProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /**
     * Figma "type". `default`, `plus` and `custom` sit on a tile (neutral, brand
     * colour, or the colour in the `--az-logomark-color` custom property);
     * `naked` is the glyph alone; `placeholder` stands in until a brand mark exists.
     */
    variant?: LogomarkVariant;
    /** Height and width. A number is treated as px. Defaults to the 192px Figma draws. */
    size?: number | string;
    /** Accessible name, e.g. the brand. Without it the mark is decorative. */
    label?: string;
}
/** The brand symbol on its own. */
export declare const Logomark: import("react").ForwardRefExoticComponent<LogomarkProps & import("react").RefAttributes<HTMLSpanElement>>;
