import { type ArtMarkProps } from '../../assets/ArtMark';
import { networkArt } from '../../assets/generated/web3';
export type NetworkName = keyof typeof networkArt;
export declare const networkNames: NetworkName[];
export interface NetworkProps extends ArtMarkProps {
    /** Which network, as written in Figma. */
    name: NetworkName;
}
/** The logo of a blockchain network. */
export declare const Network: import("react").ForwardRefExoticComponent<NetworkProps & import("react").RefAttributes<HTMLSpanElement>>;
