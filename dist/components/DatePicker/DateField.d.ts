import { type ReactNode } from 'react';
import { type DateFieldPart } from './dates';
interface DateFieldProps {
    /** The day the field shows; `null` leaves it empty. */
    value: Date | null;
    /** Order of day, month and year in the locale. */
    order: readonly DateFieldPart[];
    /** Accessible name: the field has no visible label. */
    label: string;
    placeholder: string;
    rightIcon?: ReactNode;
    className?: string;
    /**
     * Called when the user leaves the field or presses Enter after editing it:
     * with the typed day, or `null` when the field was emptied. Text that is not
     * a date is dropped without a call.
     */
    onCommit: (date: Date | null) => void;
}
/**
 * Private part of DatePicker — the Figma "Input_field" of the footer: the
 * library `Input` on the dark surface, showing a day as "07 / 09 / 2025" and
 * accepting a typed one.
 */
export declare function DateField({ value, order, label, placeholder, rightIcon, className, onCommit, }: DateFieldProps): import("react").JSX.Element;
export {};
