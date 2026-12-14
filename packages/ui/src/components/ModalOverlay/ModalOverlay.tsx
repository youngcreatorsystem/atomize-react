import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './ModalOverlay.module.css';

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
export const ModalOverlay = forwardRef<HTMLDivElement, ModalOverlayProps>(function ModalOverlay(
  { className, ...rest },
  ref,
) {
  return <div ref={ref} className={clsx(styles.root, className)} {...rest} />;
});
