import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Indicator.module.css';

export const indicatorStates = ['active', 'active-2', 'inactive'] as const;

export type IndicatorState = (typeof indicatorStates)[number];

export interface IndicatorProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Whether the indicator marks the current item. `inactive` is a faint dot;
   * `active` stretches it into a hollow pill and `active-2` into a solid one,
   * two alternative looks for the current item.
   */
  state?: IndicatorState;
  /**
   * Accessible name, e.g. `"Slide 2"`. With it the indicator is exposed as an
   * image, marked as current when active; without it the indicator is
   * decorative and hidden from assistive tech.
   */
  label?: string;
}

const stateClass: Record<IndicatorState, string | undefined> = {
  active: styles.active,
  'active-2': styles.active2,
  inactive: styles.inactive,
};

/**
 * One step of a position indicator: a dot for each item of a carousel, an
 * onboarding flow or a set of pages, with the current one drawn as a pill.
 */
export const Indicator = forwardRef<HTMLSpanElement, IndicatorProps>(function Indicator(
  { state = 'inactive', label, className, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={clsx(styles.root, stateClass[state], className)}
      {...(label
        ? { role: 'img', 'aria-label': label, 'aria-current': state === 'inactive' ? undefined : true }
        : { 'aria-hidden': true })}
      {...rest}
    >
      <span className={styles.shape} />
    </span>
  );
});
