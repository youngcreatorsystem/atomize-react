import { type HTMLAttributes } from 'react';
export interface LogotypeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Height; the width follows. A number is treated as px. Defaults to the 192px Figma draws. */
    size?: number | string;
    /** Accessible name, e.g. the brand. Without it the wordmark is decorative. */
    label?: string;
}
/** The brand name as a wordmark. */
export declare const Logotype: import("react").ForwardRefExoticComponent<LogotypeProps & import("react").RefAttributes<HTMLSpanElement>>;
