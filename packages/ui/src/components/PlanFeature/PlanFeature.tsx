import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { IconCheck, IconMinus } from '../../icons';
import { Tag } from '../Tag';
import styles from './PlanFeature.module.css';

export const planFeatureStates = ['available', 'not-available'] as const;

export type PlanFeatureState = (typeof planFeatureStates)[number];

export interface PlanFeatureProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Whether the plan includes the feature (Figma "State"). `available` shows a
   * check, `not-available` a dash and quieter text.
   */
  state?: PlanFeatureState;
  /** Name of the feature (Figma "Primary_text"). */
  children: ReactNode;
  /**
   * Quieter text on the same line, after the name. Figma writes it with a
   * leading bullet ("• Secondary"): the bullet is part of the text you pass.
   */
  secondaryText?: ReactNode;
  /** A line of small text under the name: what the feature means, a limit, a note. */
  description?: ReactNode;
  /** Text at the end of the row, e.g. a quantity ("Unlimited", "5 seats") (Figma "Trail_text"). */
  trailText?: ReactNode;
  /**
   * Label of the tag at the end of the row, e.g. "New". Rendered as a
   * `secondary` `Tag`, size `sm`, greyed out when the feature is not available.
   */
  tag?: ReactNode;
  /**
   * What the check or the dash means, for assistive technology: it becomes the
   * accessible name of the icon, read before the feature. Defaults to
   * "Included" and "Not included"; pass your own to translate it, or an empty
   * string when the surrounding text already says it.
   */
  stateLabel?: string;
}

const defaultStateLabel: Record<PlanFeatureState, string> = {
  available: 'Included',
  'not-available': 'Not included',
};

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * One feature of a pricing plan: a check or a dash, the name of the feature
 * and optional secondary text, description, trailing text and tag. Stack them
 * inside a `PriceCard`, which turns them into a list.
 */
export const PlanFeature = forwardRef<HTMLDivElement, PlanFeatureProps>(function PlanFeature(
  {
    state = 'available',
    secondaryText,
    description,
    trailText,
    tag,
    stateLabel,
    className,
    children,
    ...rest
  },
  ref,
) {
  const available = state === 'available';
  const StateIcon = available ? IconCheck : IconMinus;
  const label = stateLabel ?? defaultStateLabel[state];

  return (
    <div
      ref={ref}
      data-state={state}
      className={clsx(styles.root, available ? styles.available : styles.notAvailable, className)}
      {...rest}
    >
      {/* The state is exposed, not just painted: without a label the icon is decorative. */}
      <StateIcon className={styles.icon} label={label === '' ? undefined : label} />
      <span className={styles.text}>
        <span className={styles.heading}>
          <span className={styles.name}>{children}</span>
          {isFilled(secondaryText) ? (
            <>
              {/* Collapsed by the flex layout; keeps the two texts apart when read aloud. */}{' '}
              <span className={styles.secondaryText}>{secondaryText}</span>
            </>
          ) : null}
        </span>
        {isFilled(description) ? <span className={styles.description}>{description}</span> : null}
      </span>
      {isFilled(trailText) ? <span className={styles.trailText}>{trailText}</span> : null}
      {isFilled(tag) ? (
        <Tag variant="secondary" size="sm" disabled={!available} className={styles.tag}>
          {tag}
        </Tag>
      ) : null}
    </div>
  );
});
