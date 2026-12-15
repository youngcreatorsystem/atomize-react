import { type HTMLAttributes, type ReactNode } from 'react';
export declare const walletGroupSizes: readonly ["xxs", "xs", "icon"];
export type WalletGroupSize = (typeof walletGroupSizes)[number];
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
export declare const WalletGroup: import("react").ForwardRefExoticComponent<WalletGroupProps & import("react").RefAttributes<HTMLSpanElement>>;
