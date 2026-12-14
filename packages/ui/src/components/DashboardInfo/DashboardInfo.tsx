import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { IconArrowRightUp, IconInfo, IconUp } from '../../icons';
import { FeatureIcon } from '../FeatureIcon';
import styles from './DashboardInfo.module.css';

export interface DashboardInfoProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** What the figure measures, e.g. "All Revenue:". */
  label: ReactNode;
  /**
   * Small icon before the label; pass an `Icon*` component, sized and coloured
   * by the card. Defaults to the info icon Figma draws; `null` removes it.
   */
  labelIcon?: ReactNode;
  /** The figure itself, already formatted, e.g. "$1820.27" (Figma "Primary_text"). */
  value: ReactNode;
  /**
   * How much the figure moved, already formatted, e.g. "24%". Painted in the
   * success colour, the only one Figma draws.
   */
  change?: ReactNode;
  /**
   * Icon before `change`; pass an `Icon*` component. Defaults to the up arrow
   * Figma draws; `null` removes it. It is decorative: give it a `label`
   * (`<IconUp label="Up" />`) when the text alone does not say the direction.
   */
  changeIcon?: ReactNode;
  /**
   * Icon in the round badge of the top corner; pass an `Icon*` component.
   * Defaults to the arrow Figma draws; `null` removes the badge. It is
   * decorative: the card is not interactive.
   */
  icon?: ReactNode;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * A figure of a dashboard at a glance: what it measures, its value and how
 * much it moved, on a raised card.
 */
export const DashboardInfo = forwardRef<HTMLDivElement, DashboardInfoProps>(function DashboardInfo(
  {
    label,
    labelIcon = <IconInfo />,
    value,
    change,
    changeIcon = <IconUp />,
    icon = <IconArrowRightUp />,
    className,
    ...rest
  },
  ref,
) {
  return (
    <div ref={ref} className={clsx(styles.root, className)} {...rest}>
      {/* A name and its value: a description list keeps the two tied together. */}
      <dl className={styles.text}>
        <dt className={styles.label}>
          {isFilled(labelIcon) ? <span className={styles.labelIcon}>{labelIcon}</span> : null}
          <span className={styles.labelText}>{label}</span>
        </dt>
        <dd className={styles.value}>{value}</dd>
        {isFilled(change) ? (
          <dd className={styles.change}>
            {isFilled(changeIcon) ? <span className={styles.changeIcon}>{changeIcon}</span> : null}
            <span className={styles.changeText}>{change}</span>
          </dd>
        ) : null}
      </dl>
      {isFilled(icon) ? (
        // Figma pins this corner to the "Round" radius mode, whatever the theme.
        <span className={styles.badge} data-az-radius="round">
          <FeatureIcon variant="tertiary" size="xs">
            {icon}
          </FeatureIcon>
        </span>
      ) : null}
    </div>
  );
});
