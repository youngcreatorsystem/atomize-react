import { type CSSProperties, type ReactNode } from 'react';
import { type HintLabelSize } from '../HintLabel';
import { type InputLabelSize } from '../InputLabel';
/** The label above a field. */
export interface FieldLabelProps {
    /**
     * The name of the field, shown above it in a native `<label>` tied to the
     * control. Without one, name the control with `aria-label`.
     */
    label?: ReactNode;
    /** Quieter text after the label, e.g. "(optional)" or a unit. Part of the accessible name. */
    labelSupportText?: ReactNode;
    /** Icon after the label text. Sized by the label; pass an `Icon*` component. */
    labelIcon?: ReactNode;
    /**
     * Type scale of the label: `sm` Caption 2, `md` Para, `lg` Body 2. Figma
     * draws `md` next to a control of any size; the large code field uses `lg`.
     */
    labelSize?: InputLabelSize;
}
/** The message under a field. */
export interface FieldHintProps {
    /** Helper text under the field. It is read with the field, as its description. */
    hint?: ReactNode;
    /** Quieter text after the hint or the error, e.g. a character count. */
    hintSupportText?: ReactNode;
    /** Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. */
    hintIcon?: ReactNode;
    /** Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma always draws `md`. */
    hintSize?: HintLabelSize;
    /**
     * What is wrong with the value. It takes the place of the hint, paints the
     * field in the danger state, marks it invalid and is announced by screen
     * readers when it appears.
     */
    error?: ReactNode;
}
export interface FieldWiringOptions {
    /** The `id` the caller gave the control, if any. */
    id?: string;
    hint?: ReactNode;
    hintSupportText?: ReactNode;
    error?: ReactNode;
    /** The `aria-describedby` the caller gave the control: kept, before the message. */
    describedBy?: string;
    /** The `aria-errormessage` the caller gave the control: used while the field has no `error`. */
    errorMessage?: string;
}
export interface FieldWiring {
    /** `id` of the control, and `htmlFor` of the label. */
    controlId: string;
    /** `id` of the label, for controls that are named with `aria-labelledby`. */
    labelId: string;
    /** `id` of the hint or the error, when one is shown. */
    messageId: string | undefined;
    /** An `error` is shown: the control is invalid. */
    hasError: boolean;
    /** `aria-describedby` for the control. */
    describedBy: string | undefined;
    /** `aria-errormessage` for the control. */
    errorMessage: string | undefined;
}
/**
 * Generates the ids of a field and works out how the control refers to its
 * message. The error is referenced both as `aria-errormessage` and in
 * `aria-describedby`, because not every screen reader reads the former. The
 * hint and the error get different ids, so the error is a new element when it
 * replaces the hint and its `role="alert"` is announced.
 */
export declare function useFieldWiring({ id, hint, hintSupportText, error, describedBy, errorMessage, }: FieldWiringOptions): FieldWiring;
export interface FieldFrameProps extends FieldLabelProps, FieldHintProps {
    /** The result of `useFieldWiring`. */
    wiring: FieldWiring;
    /** Paints label and hint as unavailable. */
    disabled: boolean;
    className: string | undefined;
    style: CSSProperties | undefined;
    /** Extra classes for the hint, for fields that place it differently. */
    hintClassName?: string;
    /** The control. */
    children: ReactNode;
}
/** The column: an `InputLabel` (when there is a label), the control, a `HintLabel` (when there is a message). */
export declare function FieldFrame({ wiring, label, labelSupportText, labelIcon, labelSize, hint, hintSupportText, hintIcon, hintSize, error, disabled, className, style, hintClassName, children, }: FieldFrameProps): import("react").JSX.Element;
