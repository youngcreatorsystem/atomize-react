import { type HTMLAttributes, type ReactNode } from 'react';
export declare const hintLabelSizes: readonly ["sm", "md", "lg"];
export declare const hintLabelTones: readonly ["default", "danger"];
export type HintLabelSize = (typeof hintLabelSizes)[number];
export type HintLabelTone = (typeof hintLabelTones)[number];
export interface HintLabelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /** Type scale: `sm` Caption 2, `md` Para, `lg` Body 2. */
    size?: HintLabelSize;
    /**
     * Meaning of the message. `danger` is the error of an invalid field: it is
     * painted in the danger colour and announced by screen readers when it appears.
     */
    tone?: HintLabelTone;
    /** The message. */
    children?: ReactNode;
    /** Quieter text shown after the message, e.g. a character count. */
    supportText?: ReactNode;
    /** Icon before the text. Sized by the hint; pass an `Icon*` component. */
    icon?: ReactNode;
    /**
     * Link the hint to its field: give it an `id` and pass the same value to the
     * field's `aria-describedby`, so the message is read together with the field.
     */
    id?: string;
    /** Paints the hint as unavailable, for the hint of a disabled field. Visual only. */
    disabled?: boolean;
}
/**
 * Helper or error text under a field, with optional icon and support text.
 * Give it an `id` and reference it from the field with `aria-describedby`.
 */
export declare const HintLabel: import("react").ForwardRefExoticComponent<HintLabelProps & import("react").RefAttributes<HTMLDivElement>>;
