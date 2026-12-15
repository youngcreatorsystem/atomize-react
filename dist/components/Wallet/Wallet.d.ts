import { type ArtMarkProps } from '../../assets/ArtMark';
import { walletArt } from '../../assets/generated/web3';
export type WalletName = keyof typeof walletArt;
export declare const walletNames: WalletName[];
export interface WalletProps extends ArtMarkProps {
    /** Which wallet, as written in Figma. */
    name: WalletName;
}
/** The logo of a crypto wallet. */
export declare const Wallet: import("react").ForwardRefExoticComponent<WalletProps & import("react").RefAttributes<HTMLSpanElement>>;
