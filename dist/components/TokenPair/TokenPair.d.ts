import { type HTMLAttributes, type ReactNode } from 'react';
export declare const tokenPairSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export type TokenPairSize = (typeof tokenPairSizes)[number];
export interface TokenPairProps extends HTMLAttributes<HTMLSpanElement> {
    /** Size of the two tokens and how much they overlap: xs 16px, sm 20px, md 24px, lg 32px, xl 40px. */
    size?: TokenPairSize;
    /**
     * The two tokens, in order, e.g. `<Token name="usdc" /><Token name="usdt" />`.
     * The second overlaps the first and casts a shadow on it. Sized by the
     * component. A single token stands alone (Figma "Show_icon" off).
     */
    children?: ReactNode;
}
/** Two overlapping tokens: a trading pair, a liquidity pool, a swap. Five sizes. */
export declare const TokenPair: import("react").ForwardRefExoticComponent<TokenPairProps & import("react").RefAttributes<HTMLSpanElement>>;
