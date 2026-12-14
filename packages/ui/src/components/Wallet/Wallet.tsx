import { forwardRef } from 'react';
import { ArtMark, type ArtMarkProps } from '../../assets/ArtMark';
import { walletArt } from '../../assets/generated/web3';

export type WalletName = keyof typeof walletArt;
export const walletNames = Object.keys(walletArt) as WalletName[];

export interface WalletProps extends ArtMarkProps {
  /** Which wallet, as written in Figma. */
  name: WalletName;
}

/** The logo of a crypto wallet. */
export const Wallet = forwardRef<HTMLSpanElement, WalletProps>(function Wallet({ name, ...rest }, ref) {
  return <ArtMark ref={ref} art={walletArt[name]} {...rest} />;
});
