import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Indicator } from '../Indicator';
import styles from './NavIndicator.module.css';

export const navIndicatorCounts = [2, 3, 4] as const;

export type NavIndicatorCount = (typeof navIndicatorCounts)[number];

export interface NavIndicatorProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * How many items the indicator stands for: one dot each. Figma draws two
   * dots and lets the third and the fourth be switched on ("Dot_3", "Dot_4"),
   * so the row has two, three or four.
   */
  count?: NavIndicatorCount;
  /**
   * Zero-based position of the current item: its dot is drawn as the active
   * pill. Values outside the row are brought back to its first or last dot.
   */
  current?: number;
  /**
   * Accessible name, e.g. `"Slide 2 of 4"`. With it the row is exposed as one
   * image; without it the row is decorative and hidden from assistive tech,
   * so the position must then be available some other way.
   */
  label?: string;
}

const clamp = (value: number, max: number) =>
  Number.isFinite(value) ? Math.min(Math.max(Math.trunc(value), 0), max) : 0;

/**
 * A row of dots that shows where you are in a short sequence — the slides of a
 * carousel, the steps of an onboarding — with the current one drawn as a pill.
 * It only shows position: it is not a control.
 */
export const NavIndicator = forwardRef<HTMLSpanElement, NavIndicatorProps>(function NavIndicator(
  { count = 4, current = 0, label, className, ...rest },
  ref,
) {
  const active = clamp(current, count - 1);
  return (
    <span
      ref={ref}
      className={clsx(styles.root, className)}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    >
      {Array.from({ length: count }, (_, index) => (
        <Indicator key={index} state={index === active ? 'active' : 'inactive'} />
      ))}
    </span>
  );
});
