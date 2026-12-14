import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './TokenWithNetwork.module.css';

export const tokenWithNetworkSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export type TokenWithNetworkSize = (typeof tokenWithNetworkSizes)[number];

export interface TokenWithNetworkProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * Size of the token, with the badge that follows it: xs 28px, sm 32px,
   * md 36px, lg 40px, xl 44px.
   */
  size?: TokenWithNetworkSize;
  /** The token, e.g. `<Token name="usdc" />`. Sized by the component. */
  children?: ReactNode;
  /**
   * The network the token lives on, e.g. `<Network name="base" />`, drawn in a
   * round badge over the bottom end corner (Figma "Show_icon"). Sized by the
   * component. Without it the token stands alone.
   */
  network?: ReactNode;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * A token with the network it lives on in a small badge over its bottom end
 * corner, in five sizes.
 */
export const TokenWithNetwork = forwardRef<HTMLSpanElement, TokenWithNetworkProps>(function TokenWithNetwork(
  { size = 'md', network, className, children, ...rest },
  ref,
) {
  return (
    <span ref={ref} className={clsx(styles.root, styles[size], className)} {...rest}>
      {children}
      {hasContent(network) ? <span className={styles.badge}>{network}</span> : null}
    </span>
  );
});
