import { type HTMLAttributes } from 'react';
import { type LogomarkVariant } from './Logomark';
export interface LogoProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Variant of the mark. Figma draws the logo with `default`. */
    variant?: LogomarkVariant;
    /** Height; the width follows. A number is treated as px. Defaults to the 192px Figma draws. */
    size?: number | string;
    /** Accessible name, e.g. the brand. Without it the logo is decorative. */
    label?: string;
}
/** The full logo: mark and wordmark side by side. */
export declare const Logo: import("react").ForwardRefExoticComponent<LogoProps & import("react").RefAttributes<HTMLSpanElement>>;
