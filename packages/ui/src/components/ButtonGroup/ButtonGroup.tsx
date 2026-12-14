import { cloneElement, forwardRef, isValidElement, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { buttonSizes, type ButtonSize, type ButtonVariant } from '../Button';
import styles from './ButtonGroup.module.css';
import { flattenChildren } from './flattenChildren';

export const buttonGroupVariants = ['combined', 'spaced-out'] as const;
export const buttonGroupSizes = buttonSizes;

export type ButtonGroupVariant = (typeof buttonGroupVariants)[number];
export type ButtonGroupSize = ButtonSize;

export interface ButtonGroupProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * How the buttons sit together (Figma "Type"). `combined` joins them into one
   * bar: square inner corners and a single hairline between neighbours.
   * `spaced-out` keeps them whole, with a gap that follows the size.
   */
  variant?: ButtonGroupVariant;
  /** Size of every button in the group. It replaces the `size` of the buttons themselves. */
  size?: ButtonGroupSize;
  /**
   * The buttons. Pass `Button` or `IconButton` elements as direct children. A
   * button without a `variant` of its own is drawn `tertiary`, as in Figma.
   */
  children?: ReactNode;
}

const variantClass: Record<ButtonGroupVariant, string | undefined> = {
  combined: styles.combined,
  'spaced-out': styles.spacedOut,
};

/** What the group reads and sets on its buttons. */
interface GroupedButtonProps {
  size?: ButtonSize;
  variant?: ButtonVariant;
}

/**
 * A row of related buttons, joined into one bar or set apart, in five sizes.
 * The group sizes its buttons and draws them tertiary unless they say otherwise.
 */
export const ButtonGroup = forwardRef<HTMLDivElement, ButtonGroupProps>(function ButtonGroup(
  { variant = 'combined', size = 'md', className, children, ...rest },
  ref,
) {
  // A group is only worth announcing when it has a name.
  const labelled = Boolean(rest['aria-label'] ?? rest['aria-labelledby']);

  return (
    <div
      ref={ref}
      role={labelled ? 'group' : undefined}
      className={clsx(styles.root, styles[size], variantClass[variant], className)}
      {...rest}
    >
      {flattenChildren(children).map((child) =>
        isValidElement<GroupedButtonProps>(child)
          ? cloneElement(child, { size, variant: child.props.variant ?? 'tertiary' })
          : child,
      )}
    </div>
  );
});
