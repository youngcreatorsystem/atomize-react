import { type ForwardedRef, type MouseEvent } from 'react';
/**
 * Wiring shared by the field boxes (Input, Textarea, FloatingInput…): the box
 * is a plain element around a native control, and pressing anywhere on it —
 * padding, icons, secondary text — puts focus in the control, as if the whole
 * box were the field. Presses on interactive content (the control itself, a
 * button or a link in a slot) are left alone.
 *
 * Returns the ref to give to the control (it also feeds the forwarded ref) and
 * the `onMouseDown` handler for the box.
 */
export declare function useFieldBox<T extends HTMLInputElement | HTMLTextAreaElement>(forwardedRef: ForwardedRef<T>): {
    setControlRef: (node: T | null) => void;
    handleBoxMouseDown: (event: MouseEvent<HTMLElement>) => void;
};
