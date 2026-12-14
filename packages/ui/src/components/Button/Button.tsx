import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ButtonHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Slot } from 'radix-ui';
import clsx from 'clsx';
import styles from './Button.module.css';

export const buttonVariants = [
  'primary',
  'primary-light',
  'secondary',
  'tertiary',
  'quaternary',
  'neutral',
  'flat',
  'primary-flat',
] as const;
export const buttonSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
export const buttonTones = ['default', 'success', 'danger'] as const;
/** Variants Figma draws for the success and danger tones. */
export const buttonTonedVariants = [
  'primary',
  'primary-light',
  'secondary',
  'tertiary',
  'quaternary',
] as const;

export type ButtonVariant = (typeof buttonVariants)[number];
export type ButtonSize = (typeof buttonSizes)[number];
export type ButtonTone = (typeof buttonTones)[number];
export type ButtonTonedVariant = (typeof buttonTonedVariants)[number];

interface ButtonBaseProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Height, paddings, radius and type scale. */
  size?: ButtonSize;
  /** Primary label. */
  children?: ReactNode;
  /** Quieter text shown after the label, e.g. a count or a shortcut. */
  secondaryText?: ReactNode;
  /** Icon before the label. Sized by the button; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** Icon after the label. */
  rightIcon?: ReactNode;
  /** URL of a round image shown before the label (avatar, token logo…). */
  imageSrc?: string;
  /** Stretch to the width of the container. */
  fullWidth?: boolean;
  /**
   * Render the single child element instead of a `<button>`, keeping the
   * button's look and props. Use it for links: `<Button asChild><a href="…">…</a></Button>`.
   */
  asChild?: boolean;
}

interface ButtonDefaultToneProps extends ButtonBaseProps {
  /** Semantic colour. `success` and `danger` support a subset of variants. */
  tone?: 'default';
  /** Visual emphasis (Figma "Type"). */
  variant?: ButtonVariant;
}

interface ButtonTonedProps extends ButtonBaseProps {
  tone: 'success' | 'danger';
  variant?: ButtonTonedVariant;
}

export type ButtonProps = ButtonDefaultToneProps | ButtonTonedProps;

const variantClass: Record<ButtonVariant, string | undefined> = {
  primary: styles.primary,
  'primary-light': styles.primaryLight,
  secondary: styles.secondary,
  tertiary: styles.tertiary,
  quaternary: styles.quaternary,
  neutral: styles.neutral,
  flat: styles.flat,
  'primary-flat': styles.primaryFlat,
};

/**
 * Triggers an action. Eight levels of emphasis, five sizes and three tones,
 * with optional icons, image and secondary text.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    tone = 'default',
    size = 'md',
    secondaryText,
    leftIcon,
    rightIcon,
    imageSrc,
    fullWidth = false,
    asChild = false,
    className,
    children,
    type,
    disabled,
    ...rest
  },
  ref,
) {
  const hasLeft = Boolean(imageSrc) || Boolean(leftIcon);
  // The types already forbid a tone on variants Figma does not draw it for;
  // untyped callers fall back to the default tone instead of a half-styled button.
  const toned = tone !== 'default' && (buttonTonedVariants as readonly string[]).includes(variant);
  const classes = clsx(
    styles.root,
    styles[size],
    variantClass[variant],
    toned && [styles.toned, styles[tone]],
    fullWidth && styles.fullWidth,
    className,
  );

  const content = (label: ReactNode) => (
    <>
      {hasLeft ? (
        <span className={styles.left}>
          {imageSrc ? <img className={styles.image} src={imageSrc} alt="" /> : null}
          {leftIcon}
        </span>
      ) : null}
      {label !== undefined && label !== null && label !== false ? (
        <span className={styles.text}>
          <span className={styles.primaryText}>{label}</span>
          {secondaryText ? (
            <>
              {/* Collapsed by the flex layout; keeps the two texts apart in the accessible name. */}{' '}
              <span className={styles.secondaryText}>{secondaryText}</span>
            </>
          ) : null}
        </span>
      ) : null}
      {rightIcon ? <span className={styles.right}>{rightIcon}</span> : null}
    </>
  );

  if (asChild && isValidElement(children)) {
    // The child keeps its own element (e.g. <a>) and receives the button's
    // structure as children. A link cannot be natively disabled, so that
    // state is conveyed with aria-disabled.
    const child = children as ReactElement<{ children?: ReactNode }>;
    return (
      <Slot.Root ref={ref as never} className={classes} aria-disabled={disabled || undefined} {...rest}>
        {cloneElement(child, undefined, content(child.props.children))}
      </Slot.Root>
    );
  }

  return (
    <button ref={ref} type={type ?? 'button'} className={classes} disabled={disabled} {...rest}>
      {content(children)}
    </button>
  );
});
