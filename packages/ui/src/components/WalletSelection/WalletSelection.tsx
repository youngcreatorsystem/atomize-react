import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { ListItem } from '../ListItem';
import { Wallet, type WalletName } from '../Wallet';
import styles from './WalletSelection.module.css';

export interface WalletSelectionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** The wallet of the kit whose mark is drawn at the start. */
  wallet?: WalletName;
  /**
   * A mark of your own instead of `wallet`, for a wallet the kit does not draw.
   * It is sized by the row (28px) when it is an `ArtMark`, an `Avatar` or an image.
   */
  lead?: ReactNode;
  /** The name of the wallet. */
  children: ReactNode;
  /**
   * What pressing the row does, written at its end while it is hovered,
   * focused or pressed. It is always part of the accessible name. `null`
   * removes it.
   */
  action?: ReactNode;
}

/**
 * One wallet to connect with: its mark and name in a row that is a button, and
 * the action it performs shown at the end on hover and focus.
 */
export const WalletSelection = forwardRef<HTMLButtonElement, WalletSelectionProps>(function WalletSelection(
  { wallet, lead, children, action = 'Connect', className, type = 'button', ...rest },
  ref,
) {
  const hasAction = action !== null && action !== undefined && action !== false && action !== '';
  return (
    <ListItem
      asChild
      size="md"
      className={clsx(styles.root, className)}
      lead={lead ?? (wallet ? <Wallet name={wallet} /> : undefined)}
      right={hasAction ? <span className={styles.action}>{action}</span> : undefined}
    >
      <button ref={ref} type={type} {...rest}>
        {children}
      </button>
    </ListItem>
  );
});
