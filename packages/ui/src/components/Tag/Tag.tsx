import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './Tag.module.css';

export const tagVariants = [
  'primary',
  'primary-light',
  'secondary',
  'tertiary',
  'neutral',
  'info',
  'success',
  'warning',
  'danger',
] as const;
export const tagSizes = ['xs', 'sm', 'md'] as const;
/** Sizes Figma draws for a tag with an avatar (Tag_special). */
export const tagAvatarSizes = ['sm', 'md'] as const;

export type TagVariant = (typeof tagVariants)[number];
export type TagSize = (typeof tagSizes)[number];
export type TagAvatarSize = (typeof tagAvatarSizes)[number];

interface TagBaseProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Colour and emphasis (Figma "Type"): five neutral or brand levels and four semantic tones. */
  variant?: TagVariant;
  /** Primary label. */
  children?: ReactNode;
  /** Quieter text shown after the label, e.g. a count. */
  secondaryText?: ReactNode;
  /** Icon after the label. Sized by the tag; pass an `Icon*` component. */
  rightIcon?: ReactNode;
  /**
   * Paints the tag as unavailable. A tag is a static label, so this is visual
   * only: the reason must also be clear from the text around it.
   */
  disabled?: boolean;
}

interface TagPlainProps extends TagBaseProps {
  /** Height, paddings, radius and type scale. `xs` is not available with an `avatar`. */
  size?: TagSize;
  /** Icon before the label. Sized by the tag; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** URL of a small round image shown before the label (logo, flag…). */
  imageSrc?: string;
  /**
   * Avatar shown at the start (Figma "Tag_special"). The tag becomes a pill and
   * sizes the avatar; pass an `Avatar` or an `<img>`. Takes the place of
   * `leftIcon` and `imageSrc`, and needs `size` `sm` or `md`.
   */
  avatar?: undefined;
}

interface TagAvatarProps extends TagBaseProps {
  size?: TagAvatarSize;
  avatar: ReactNode;
  leftIcon?: undefined;
  imageSrc?: undefined;
}

export type TagProps = TagPlainProps | TagAvatarProps;

const variantClass: Record<TagVariant, string | undefined> = {
  primary: styles.primary,
  'primary-light': styles.primaryLight,
  secondary: styles.secondary,
  tertiary: styles.tertiary,
  neutral: styles.neutral,
  info: styles.info,
  success: styles.success,
  warning: styles.warning,
  danger: styles.danger,
};

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false;

/**
 * A static label that classifies or qualifies the content next to it. Nine
 * variants and three sizes, with optional icons, image, avatar and secondary text.
 */
export const Tag = forwardRef<HTMLSpanElement, TagProps>(function Tag(
  {
    variant = 'primary',
    size = 'md',
    secondaryText,
    leftIcon,
    rightIcon,
    imageSrc,
    avatar,
    disabled = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  const hasAvatar = isFilled(avatar);
  // The types already forbid an avatar on the xs tag, which Figma does not draw;
  // untyped callers get the smallest size that has one instead of a broken layout.
  const resolvedSize: TagSize = hasAvatar && size === 'xs' ? 'sm' : size;
  const hasLeft = !hasAvatar && (Boolean(imageSrc) || isFilled(leftIcon));

  return (
    <span
      ref={ref}
      className={clsx(
        styles.root,
        styles[resolvedSize],
        variantClass[variant],
        hasAvatar && styles.withAvatar,
        className,
      )}
      data-disabled={disabled ? '' : undefined}
      {...rest}
    >
      {hasAvatar ? <span className={styles.avatar}>{avatar}</span> : null}
      {hasLeft ? (
        <span className={styles.left}>
          {imageSrc ? <img className={styles.image} src={imageSrc} alt="" /> : null}
          {leftIcon}
        </span>
      ) : null}
      {isFilled(children) || isFilled(secondaryText) ? (
        <span className={styles.text}>
          {isFilled(children) ? <span className={styles.primaryText}>{children}</span> : null}
          {isFilled(secondaryText) ? (
            <>
              {/* Collapsed by the flex layout; keeps the two texts apart when read aloud. */}{' '}
              <span className={styles.secondaryText}>{secondaryText}</span>
            </>
          ) : null}
        </span>
      ) : null}
      {isFilled(rightIcon) ? <span className={styles.right}>{rightIcon}</span> : null}
    </span>
  );
});
