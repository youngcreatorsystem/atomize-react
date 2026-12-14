import { forwardRef, useId, type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
import clsx from 'clsx';
import { IconCross } from '../../icons';
import { FeatureIcon } from '../FeatureIcon';
import { IconButton } from '../IconButton';
import styles from './Alert.module.css';

export const alertTones = ['default', 'info', 'success', 'warning', 'danger'] as const;

export type AlertTone = (typeof alertTones)[number];

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
  /**
   * Meaning of the message (Figma "State"). It colours the icon and decides how
   * the alert is announced when it appears: `warning` and `danger` interrupt
   * (`role="alert"`), the others wait for a pause (`role="status"`). Pass
   * `role` to change that.
   */
  tone?: AlertTone;
  /** The message in a few words (Figma "Primary_text"). */
  title: ReactNode;
  /** Quieter text under the title: what happened and what to do about it. */
  description?: ReactNode;
  /**
   * Icon shown above the text, in a round tinted badge that follows the tone.
   * Pass an `Icon*` component; it is decorative.
   */
  icon?: ReactNode;
  /**
   * Actions at the start of the bottom row. Figma draws a `tertiary` `Button`
   * and a `secondary` `Link`, both size `sm`.
   */
  leftActions?: ReactNode;
  /**
   * Actions at the end of the bottom row. Figma draws a `secondary` and a
   * `primary-light` `Button`, size `sm`; the second takes the `success` or
   * `danger` tone in the alerts of that tone.
   */
  rightActions?: ReactNode;
  /**
   * Adds a close button in the top corner and is called when it is activated.
   * The alert does not hide itself: stop rendering it in the handler.
   */
  onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Accessible name of the close button. */
  closeLabel?: string;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * A message that stays in the page until it is dealt with: a title with
 * optional icon, description, actions and close button, in five tones.
 */
export const Alert = forwardRef<HTMLDivElement, AlertProps>(function Alert(
  {
    tone = 'default',
    title,
    description,
    icon,
    leftActions,
    rightActions,
    onClose,
    closeLabel = 'Close',
    className,
    ...rest
  },
  ref,
) {
  const titleId = useId();
  const hasIcon = isFilled(icon);
  const hasLeft = isFilled(leftActions);
  const hasRight = isFilled(rightActions);

  return (
    <div
      ref={ref}
      // Read out when it appears: at once if something is wrong, politely otherwise.
      role={tone === 'warning' || tone === 'danger' ? 'alert' : 'status'}
      className={clsx(styles.root, tone !== 'default' && [styles.toned, styles[tone]], className)}
      {...rest}
    >
      <div className={styles.card}>
        {hasIcon ? (
          <FeatureIcon variant="primary-light" size="xs" className={styles.icon}>
            {icon}
          </FeatureIcon>
        ) : null}
        <div className={clsx(styles.text, onClose && !hasIcon && styles.besideClose)}>
          <div id={titleId} className={styles.title}>
            {title}
          </div>
          {isFilled(description) ? <div className={styles.description}>{description}</div> : null}
        </div>
        {hasLeft || hasRight ? (
          <div className={styles.actions}>
            {hasLeft ? <div className={styles.left}>{leftActions}</div> : null}
            {hasRight ? <div className={styles.right}>{rightActions}</div> : null}
          </div>
        ) : null}
        {onClose ? (
          <span className={styles.close}>
            {/* Named "Close" and described by the title, to tell several alerts apart. */}
            <IconButton
              variant="tertiary"
              size="xs"
              aria-label={closeLabel}
              aria-describedby={titleId}
              onClick={onClose}
            >
              <IconCross />
            </IconButton>
          </span>
        ) : null}
      </div>
    </div>
  );
});
