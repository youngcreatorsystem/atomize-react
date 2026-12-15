import { type ButtonHTMLAttributes, type ReactNode } from 'react';
import { type WalletName } from '../Wallet';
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
export declare const WalletSelection: import("react").ForwardRefExoticComponent<WalletSelectionProps & import("react").RefAttributes<HTMLButtonElement>>;
