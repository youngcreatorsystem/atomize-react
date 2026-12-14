import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './ModalDragger.module.css';

/**
 * ModalDragger has no props of its own: it takes the native attributes of a
 * `<span>`, without children.
 */
export type ModalDraggerProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;

/**
 * The small pill at the top of a mobile sheet or modal that hints it can be
 * dragged. It is only the mark: it is decorative, hidden from assistive tech,
 * and does not drag anything by itself.
 */
export const ModalDragger = forwardRef<HTMLSpanElement, ModalDraggerProps>(function ModalDragger(
  { className, ...rest },
  ref,
) {
  return <span ref={ref} className={clsx(styles.root, className)} aria-hidden="true" {...rest} />;
});
