import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { flattenChildren } from '../ButtonGroup/flattenChildren';
import styles from './WalletGroup.module.css';

export const walletGroupSizes = ['xxs', 'xs', 'icon'] as const;

export type WalletGroupSize = (typeof walletGroupSizes)[number];

/** Figma fills the 24px box of the `icon` size with a two by two grid. */
const ICON_CAPACITY = 4;

export interface WalletGroupProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `xxs` and `xs` are rows of 16px and 20px wallets, 2px apart. `icon` packs
   * the first four wallets into a 24px square, to stand where an icon would.
   */
  size?: WalletGroupSize;
  /** The wallets, in order. Pass `Wallet` elements; the group sizes them. */
  children?: ReactNode;
}

/**
 * The wallets something supports: a row of marks side by side, or four marks
 * packed into the space of an icon.
 */
export const WalletGroup = forwardRef<HTMLSpanElement, WalletGroupProps>(function WalletGroup(
  { size = 'xs', className, children, ...rest },
  ref,
) {
  const wallets = flattenChildren(children);
  // A group is only worth announcing when it has a name.
  const labelled = Boolean(rest['aria-label'] ?? rest['aria-labelledby']);

  return (
    <span
      ref={ref}
      role={labelled ? 'group' : undefined}
      className={clsx(styles.root, styles[size], className)}
      {...rest}
    >
      {size === 'icon' ? wallets.slice(0, ICON_CAPACITY) : wallets}
    </span>
  );
});
