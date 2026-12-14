import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './FeatureIcon.module.css';

export const featureIconVariants = [
  'primary',
  'primary-light',
  'primary-flat',
  'secondary',
  'tertiary',
  'quaternary',
  'neutral',
] as const;
export const featureIconSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export type FeatureIconVariant = (typeof featureIconVariants)[number];
export type FeatureIconSize = (typeof featureIconSizes)[number];

export interface FeatureIconProps extends HTMLAttributes<HTMLSpanElement> {
  /** Visual emphasis of the container and colour of the icon (Figma "Type"). */
  variant?: FeatureIconVariant;
  /** Side of the square, with the radius and the icon size that follow it. */
  size?: FeatureIconSize;
  /**
   * The icon; pass an `Icon*` component, sized and coloured by the container.
   * It is decorative unless the icon is given a `label`.
   */
  children?: ReactNode;
}

const variantClass: Record<FeatureIconVariant, string | undefined> = {
  primary: styles.primary,
  'primary-light': styles.primaryLight,
  'primary-flat': styles.primaryFlat,
  secondary: styles.secondary,
  tertiary: styles.tertiary,
  quaternary: styles.quaternary,
  neutral: styles.neutral,
};

/**
 * An icon in a decorated square, to mark a feature, a section or the subject
 * of a message. Seven levels of emphasis and five sizes; it is not interactive.
 */
export const FeatureIcon = forwardRef<HTMLSpanElement, FeatureIconProps>(function FeatureIcon(
  { variant = 'primary', size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <span ref={ref} className={clsx(styles.root, styles[size], variantClass[variant], className)} {...rest}>
      {children}
    </span>
  );
});
