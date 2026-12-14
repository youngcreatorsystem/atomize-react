import { forwardRef } from 'react';
import { ArtMark, type ArtMarkProps } from '../../assets/ArtMark';
import { tokenArt } from '../../assets/generated/web3';

export type TokenName = keyof typeof tokenArt;
export const tokenNames = Object.keys(tokenArt) as TokenName[];

export interface TokenProps extends ArtMarkProps {
  /** Which token, by its ticker as written in Figma. */
  name: TokenName;
}

/** The logo of a crypto token. */
export const Token = forwardRef<HTMLSpanElement, TokenProps>(function Token({ name, ...rest }, ref) {
  return <ArtMark ref={ref} art={tokenArt[name]} {...rest} />;
});
