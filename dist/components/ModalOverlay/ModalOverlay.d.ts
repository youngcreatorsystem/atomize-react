import { type HTMLAttributes } from 'react';
/**
 * ModalOverlay has no props of its own: it takes the native attributes of a
 * `<div>`.
 */
export type ModalOverlayProps = HTMLAttributes<HTMLDivElement>;
/**
 * The scrim behind a modal: it dims and blurs the page so the modal stands
 * out. It covers the whole viewport and is only the layer: opening, closing,
 * focus and scroll locking belong to the modal that renders it (for example
 * as the child of a Radix `Dialog.Overlay asChild`).
 */
export declare const ModalOverlay: import("react").ForwardRefExoticComponent<ModalOverlayProps & import("react").RefAttributes<HTMLDivElement>>;
