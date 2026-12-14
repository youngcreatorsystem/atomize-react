import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Avatar as AvatarPrimitive } from 'radix-ui';
import clsx from 'clsx';
import { IconUserFilled } from '../../icons';
import styles from './Avatar.module.css';

export const avatarSizes = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl'] as const;

export type AvatarSize = (typeof avatarSizes)[number];

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Diameter, with the type scale of the text and the size of the icons that follow it. */
  size?: AvatarSize;
  /**
   * URL of the picture (Figma Type "image"). Until it has loaded, and if it
   * fails, the avatar shows `children` when given, otherwise the user icon.
   */
  src?: string;
  /**
   * Accessible name: who the avatar represents. Leave it out when the name is
   * already visible next to the avatar, which is then decorative.
   */
  alt?: string;
  /**
   * Text shown when there is no picture, typically one or two initials
   * (Figma Type "text"). Without it the avatar shows the user icon (Type "icon").
   */
  children?: ReactNode;
  /**
   * Icon over the top end corner, e.g. `<IconVerificationTick />` (Figma "Icon"
   * and "Select_icon"). Sized by the avatar. Not drawn at `xxs`, where Figma has none.
   */
  icon?: ReactNode;
  /**
   * Content of the bottom end corner, e.g. a `Status` dot (Figma "Status").
   * The avatar places it and reserves the box Figma draws for it.
   */
  status?: ReactNode;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * Represents a person or an entity with a picture, initials or an icon, in six
 * sizes, with optional corner icon and status. The picture falls back to the
 * initials or the icon while it loads and when it fails.
 */
export const Avatar = forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { size = 'md', src, alt = '', children, icon, status, className, ...rest },
  ref,
) {
  const hasText = hasContent(children);
  // The picture carries the name through its `alt`; the fallback is not an
  // image element, so it is named (or hidden, when decorative) explicitly.
  const fallbackA11y = alt
    ? ({ role: 'img', 'aria-label': alt } as const)
    : ({ 'aria-hidden': true } as const);

  return (
    <AvatarPrimitive.Root ref={ref} className={clsx(styles.root, styles[size], className)} {...rest}>
      {/* Always mounted: without `src` Radix reports an error and the fallback shows. */}
      <AvatarPrimitive.Image className={styles.image} src={src} alt={alt} />
      <AvatarPrimitive.Fallback
        className={clsx(styles.fallback, hasText ? styles.typeText : styles.typeIcon)}
        {...fallbackA11y}
      >
        {hasText ? <span className={styles.text}>{children}</span> : <IconUserFilled />}
      </AvatarPrimitive.Fallback>
      {hasContent(icon) && size !== 'xxs' ? <span className={styles.icon}>{icon}</span> : null}
      {hasContent(status) ? <span className={styles.status}>{status}</span> : null}
    </AvatarPrimitive.Root>
  );
});
