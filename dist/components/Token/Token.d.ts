import { type ArtMarkProps } from '../../assets/ArtMark';
import { tokenArt } from '../../assets/generated/web3';
export type TokenName = keyof typeof tokenArt;
export declare const tokenNames: TokenName[];
export interface TokenProps extends ArtMarkProps {
    /** Which token, by its ticker as written in Figma. */
    name: TokenName;
}
/** The logo of a crypto token. */
export declare const Token: import("react").ForwardRefExoticComponent<TokenProps & import("react").RefAttributes<HTMLSpanElement>>;
