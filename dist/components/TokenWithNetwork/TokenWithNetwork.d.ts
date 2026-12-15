import { type HTMLAttributes, type ReactNode } from 'react';
export declare const tokenWithNetworkSizes: readonly ["xs", "sm", "md", "lg", "xl"];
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
/**
 * A token with the network it lives on in a small badge over its bottom end
 * corner, in five sizes.
 */
export declare const TokenWithNetwork: import("react").ForwardRefExoticComponent<TokenWithNetworkProps & import("react").RefAttributes<HTMLSpanElement>>;
