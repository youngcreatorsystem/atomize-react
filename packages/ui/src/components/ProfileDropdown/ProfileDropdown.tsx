import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { Avatar } from '../Avatar';
import { IconChevronDown } from '../../icons';
import styles from './ProfileDropdown.module.css';

export interface ProfileDropdownProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** The name of the profile, e.g. a handle. */
  children: ReactNode;
  /** Text after the name in a lower emphasis, e.g. a shortened address. */
  secondaryText?: ReactNode;
  /** The picture of the profile, drawn in a 28px avatar. */
  imageSrc?: string;
  /**
   * An element of your own at the start instead of the picture: an `Avatar`
   * with initials, a `Wallet`, a `Network`. Avatars and marks are sized by the
   * trigger (28px).
   */
  lead?: ReactNode;
  /**
   * The icon in the round badge at the end; a chevron by default. `null`
   * removes the badge. It is decorative: the trigger is one button.
   */
  icon?: ReactNode;
}

/**
 * The trigger of a profile menu: a picture, a name with an optional secondary
 * text, and a chevron. It is a single button; pass it to `Menu.Trigger` to
 * open a menu.
 */
export const ProfileDropdown = forwardRef<HTMLButtonElement, ProfileDropdownProps>(function ProfileDropdown(
  {
    children,
    secondaryText,
    imageSrc,
    lead,
    icon = <IconChevronDown />,
    className,
    type = 'button',
    ...rest
  },
  ref,
) {
  const filled = (node: ReactNode) => node !== null && node !== undefined && node !== false && node !== '';
  const start = filled(lead) ? lead : imageSrc ? <Avatar size="xs" src={imageSrc} /> : null;
  return (
    <button ref={ref} type={type} className={clsx(styles.root, className)} {...rest}>
      {start ? <span className={styles.left}>{start}</span> : null}
      <span className={styles.text}>
        <span className={styles.primary}>{children}</span>
        {filled(secondaryText) ? (
          <>
            {/* A real space, so the two texts are two words in the accessible name. */}{' '}
            <span className={styles.secondary}>{secondaryText}</span>
          </>
        ) : null}
      </span>
      {filled(icon) ? (
        <span className={styles.badge} aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </button>
  );
});
