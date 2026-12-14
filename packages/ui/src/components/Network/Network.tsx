import { forwardRef } from 'react';
import { ArtMark, type ArtMarkProps } from '../../assets/ArtMark';
import { networkArt } from '../../assets/generated/web3';

export type NetworkName = keyof typeof networkArt;
export const networkNames = Object.keys(networkArt) as NetworkName[];

export interface NetworkProps extends ArtMarkProps {
  /** Which network, as written in Figma. */
  name: NetworkName;
}

/** The logo of a blockchain network. */
export const Network = forwardRef<HTMLSpanElement, NetworkProps>(function Network({ name, ...rest }, ref) {
  return <ArtMark ref={ref} art={networkArt[name]} {...rest} />;
});
