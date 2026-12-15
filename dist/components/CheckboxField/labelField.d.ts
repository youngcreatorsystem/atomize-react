import { type CSSProperties, type ReactNode } from 'react';
export declare const labelFieldSizes: readonly ["sm", "md"];
export declare const labelFieldDirections: readonly ["left", "right"];
export type LabelFieldSize = (typeof labelFieldSizes)[number];
export type LabelFieldDirection = (typeof labelFieldDirections)[number];
/**
 * The ids of a labelled control. The label names it (`aria-labelledby`), the
 * description describes it (`aria-describedby`, after any id the caller passed),
 * so a screen reader reads "Label, checkbox, checked, Description" instead of
 * one long name.
 */
export declare function useLabelField(id: string | undefined, description: ReactNode, describedBy: string | undefined): {
    controlId: string;
    labelId: string;
    descriptionId: string | undefined;
    describedBy: string | undefined;
};
export interface LabelFieldFrameProps {
    size: LabelFieldSize;
    direction: LabelFieldDirection;
    disabled: boolean;
    controlId: string;
    labelId: string;
    descriptionId: string | undefined;
    label: ReactNode;
    description: ReactNode;
    className: string | undefined;
    style: CSSProperties | undefined;
    /** The control: a `Checkbox`, `Radio` or `Toggle`. */
    children: ReactNode;
}
/**
 * The row: a native `<label>` around the control and its texts, so a press
 * anywhere on it reaches the control. The control always comes first in the
 * DOM; `direction` only changes where it is painted.
 */
export declare function LabelFieldFrame({ size, direction, disabled, controlId, labelId, descriptionId, label, description, className, style, children, }: LabelFieldFrameProps): import("react").JSX.Element;
