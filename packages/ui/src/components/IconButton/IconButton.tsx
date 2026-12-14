import { cloneElement, forwardRef, isValidElement, type ReactElement, type ReactNode } from 'react';
import clsx from 'clsx';
import {
  Button,
  buttonSizes,
  buttonVariants,
  type ButtonProps,
  type ButtonSize,
  type ButtonVariant,
} from '../Button';
import buttonStyles from '../Button/Button.module.css';

export const iconButtonVariants = buttonVariants;
export const iconButtonSizes = buttonSizes;

export type IconButtonVariant = ButtonVariant;
export type IconButtonSize = ButtonSize;

type NativeProps = Omit<
  Extract<ButtonProps, { tone?: 'default' }>,
  | 'tone'
  | 'variant'
  | 'size'
  | 'children'
  | 'secondaryText'
  | 'leftIcon'
  | 'rightIcon'
  | 'imageSrc'
  | 'fullWidth'
>;

export interface IconButtonProps extends NativeProps {
  /** Visual emphasis (Figma "Type"). */
  variant?: IconButtonVariant;
  /** Side of the square, radius and icon size. */
  size?: IconButtonSize;
  /**
   * The icon; pass an `Icon*` component, sized by the button. With `asChild`,
   * the single element to render instead of a `<button>`, wrapping the icon.
   */
  children: ReactNode;
  /** What the button does. There is no visible text, so this is its only name. */
  'aria-label': string;
}

/**
 * A square button that shows only an icon. Same emphasis levels, sizes and
 * states as `Button`; the name comes from `aria-label`.
 */
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { variant = 'primary', size = 'md', asChild = false, className, children, ...rest },
  ref,
) {
  const classes = clsx(buttonStyles.iconOnly, className);

  if (asChild && isValidElement(children)) {
    // Button turns the child's own children into the label; here they are the icon.
    const child = children as ReactElement<{ children?: ReactNode }>;
    return (
      <Button
        ref={ref}
        variant={variant}
        size={size}
        asChild
        className={classes}
        leftIcon={child.props.children}
        {...rest}
      >
        {cloneElement(child, undefined, null)}
      </Button>
    );
  }

  return <Button ref={ref} variant={variant} size={size} className={classes} leftIcon={children} {...rest} />;
});
