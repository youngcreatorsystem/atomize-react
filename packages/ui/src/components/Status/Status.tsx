import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Status.module.css';

export const statusVariants = ['success', 'warning', 'danger', 'disabled'] as const;

export type StatusVariant = (typeof statusVariants)[number];

export interface StatusProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Meaning of the dot, carried by its colour (Figma "Type"). */
  variant?: StatusVariant;
  /**
   * Draws a ring in the colour of the page around the dot, to detach it from
   * what it overlaps: an avatar, a thumbnail, an icon.
   */
  outline?: boolean;
  /**
   * Accessible name, e.g. `"Online"`. The dot speaks through colour alone:
   * without a label it is decorative and hidden from assistive tech, so the
   * status must then be written next to it.
   */
  label?: string;
}

/**
 * A small coloured dot that shows the state of what it sits next to or on top
 * of: available, away, busy, offline.
 */
export const Status = forwardRef<HTMLSpanElement, StatusProps>(function Status(
  { variant = 'success', outline = false, label, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={clsx(styles.root, styles[variant], outline && styles.outline, className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    />
  );
});
