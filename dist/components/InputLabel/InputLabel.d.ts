import { type LabelHTMLAttributes, type ReactNode } from 'react';
export declare const inputLabelSizes: readonly ["sm", "md", "lg"];
export type InputLabelSize = (typeof inputLabelSizes)[number];
export interface InputLabelProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'children'> {
    /** Type scale: `sm` Caption 2, `md` Para, `lg` Body 2. Pick the one that matches the field. */
    size?: InputLabelSize;
    /** The name of the field. */
    children?: ReactNode;
    /** Quieter text shown after the name, e.g. "(optional)" or a unit. Part of the label's accessible name. */
    supportText?: ReactNode;
    /** Icon after the text. Sized by the label; pass an `Icon*` component. */
    icon?: ReactNode;
    /** `id` of the field this label names. Clicking the label focuses that field. */
    htmlFor?: string;
    /**
     * Paints the label as unavailable, for the label of a disabled field. Visual
     * only: the field itself carries the `disabled` attribute.
     */
    disabled?: boolean;
}
/**
 * The label above a field: a native `<label>` tied to its control with
 * `htmlFor`, with optional support text and icon. Three sizes.
 */
export declare const InputLabel: import("react").ForwardRefExoticComponent<InputLabelProps & import("react").RefAttributes<HTMLLabelElement>>;
