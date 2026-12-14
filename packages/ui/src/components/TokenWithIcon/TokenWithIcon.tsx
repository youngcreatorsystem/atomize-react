import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { TokenWithNetwork, tokenWithNetworkSizes, type TokenWithNetworkSize } from '../TokenWithNetwork';

export const tokenWithIconSizes = tokenWithNetworkSizes;

export type TokenWithIconSize = TokenWithNetworkSize;

export interface TokenWithIconProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * Size of the token, with the badge that follows it: xs 28px, sm 32px,
   * md 36px, lg 40px, xl 44px.
   */
  size?: TokenWithIconSize;
  /** The token, e.g. `<Token name="usdc" />`. Sized by the component. */
  children?: ReactNode;
  /**
   * Icon drawn in a round badge over the bottom end corner of the token (Figma
   * "Show_icon"); pass an `Icon*` component, sized and coloured by the badge.
   * Without it the token stands alone.
   */
  icon?: ReactNode;
}

/**
 * A token with an icon in a small badge over its bottom end corner, in five
 * sizes: what is happening to the token, or what kind of token it is.
 */
export const TokenWithIcon = forwardRef<HTMLSpanElement, TokenWithIconProps>(function TokenWithIcon(
  { icon, ...rest },
  ref,
) {
  // Figma draws Token_with_icon and Token_with_network with the same badge;
  // only its content differs, and the badge sizes an icon as it sizes a network.
  return <TokenWithNetwork ref={ref} {...rest} network={icon} />;
});
