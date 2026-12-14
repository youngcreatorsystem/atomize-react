import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { Token } from '../Token';
import { TokenPair, tokenPairSizes, type TokenPairProps, type TokenPairSize } from './TokenPair';

const sizeNotes: Record<TokenPairSize, string> = {
  xs: 'Two 16px tokens overlapping by 8px.',
  sm: 'Two 20px tokens overlapping by 8px.',
  md: 'Two 24px tokens overlapping by 8px.',
  lg: 'Two 32px tokens overlapping by 12px.',
  xl: 'Two 40px tokens overlapping by 12px.',
};

export default defineStories<TokenPairProps>({
  title: 'TokenPair',
  level: 'molecules',
  component: TokenPair,
  description: 'Two overlapping tokens: a trading pair, a liquidity pool, a swap. Five sizes.',
  usage: [
    'Use it where two tokens act as one thing: the two sides of a pool, a market, a swap route. Pass the two Token elements as children, in the order the pair is read (USDC then USDT for USDC/USDT).',
    'The second token overlaps the first and casts a small shadow on it. The component sizes both, so leave size off the tokens.',
    'The tokens are decorative by default, because the pair is almost always written next to them ("USDC / USDT"). When the marks stand alone, give each Token a label, or name the pair with role="img" and aria-label.',
    'It is drawn for two tokens. A single child stands alone; for longer rows of marks use NetworkGroup or WalletGroup.',
  ],
  figma: { page: 'Web3', components: ['Token_pair'] },
  args: {
    size: 'md',
    children: [<Token key="usdc" name="usdc" label="USDC" />, <Token key="usdt" name="usdt" label="USDT" />],
  },
  controls: {
    size: { type: 'radio', options: tokenPairSizes },
  },
  stories: [
    { name: 'Playground', description: 'The size is editable from the Controls panel.' },
    ...tokenPairSizes.map((size) => ({
      name: `Size ${size}`,
      description: sizeNotes[size],
      controls: false as const,
      render: () => (
        <TokenPair size={size}>
          <Token name="usdc" label="USDC" />
          <Token name="usdt" label="USDT" />
        </TokenPair>
      ),
    })),
    {
      name: 'Sizes',
      description: '16, 20, 24, 32 and 40px tokens. They overlap by 8px up to md and by 12px at lg and xl.',
      controls: false,
      render: () => (
        <Row align="end">
          {tokenPairSizes.map((size) => (
            <Labeled key={size} label={size}>
              <TokenPair size={size}>
                <Token name="usdc" label={`USDC, ${size}`} />
                <Token name="usdt" label={`USDT, ${size}`} />
              </TokenPair>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Compositions',
      description: 'Any two tokens, and a single one (Figma "Show_icon" off).',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Pairs">
            <Row>
              <TokenPair size="lg">
                <Token name="eth" label="ETH" />
                <Token name="dai" label="DAI" />
              </TokenPair>
              <TokenPair size="lg">
                <Token name="wbtc" label="WBTC" />
                <Token name="usdc" label="USDC" />
              </TokenPair>
              <TokenPair size="lg">
                <Token name="uni" label="UNI" />
                <Token name="aave" label="AAVE" />
              </TokenPair>
            </Row>
          </Labeled>
          <Labeled label="A single token">
            <TokenPair size="lg">
              <Token name="eth" label="ETH" />
            </TokenPair>
          </Labeled>
        </Stack>
      ),
    },
  ],
});
