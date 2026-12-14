import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { Network } from '../Network';
import { Token } from '../Token';
import {
  TokenWithNetwork,
  tokenWithNetworkSizes,
  type TokenWithNetworkProps,
  type TokenWithNetworkSize,
} from './TokenWithNetwork';

const sizeNotes: Record<TokenWithNetworkSize, string> = {
  xs: 'A 28px token with a 10px network in a 14px badge.',
  sm: 'A 32px token with a 10px network in a 14px badge.',
  md: 'A 36px token with a 12px network in a 16px badge.',
  lg: 'A 40px token with a 12px network in a 16px badge.',
  xl: 'A 44px token with a 16px network in a 20px badge.',
};

export default defineStories<TokenWithNetworkProps>({
  title: 'TokenWithNetwork',
  level: 'molecules',
  component: TokenWithNetwork,
  description:
    'A token with the network it lives on in a small badge over its bottom end corner, in five sizes.',
  usage: [
    'Use it wherever the same token exists on several networks and the difference matters: balances, token selectors, bridge and swap forms.',
    'The token is the child and the network goes in the network prop: <TokenWithNetwork network={<Network name="base" />}><Token name="usdc" /></TokenWithNetwork>. The component sizes both, so leave size off the marks.',
    'Without a network the token stands alone at the same size, which keeps a column of tokens aligned when only some of them need a badge.',
    'The marks are decorative by default, because the token and network names are almost always written next to them. When the mark stands alone, give Token and Network a label, or name the whole thing with role="img" and aria-label.',
  ],
  figma: { page: 'Web3', components: ['Token_with_network'] },
  args: {
    size: 'md',
    children: <Token name="cow" label="CoW" />,
    network: <Network name="ethereum" label="on Ethereum" />,
  },
  controls: {
    size: { type: 'radio', options: tokenWithNetworkSizes },
  },
  stories: [
    { name: 'Playground', description: 'The size is editable from the Controls panel.' },
    ...tokenWithNetworkSizes.map((size) => ({
      name: `Size ${size}`,
      description: sizeNotes[size],
      controls: false as const,
      render: () => (
        <TokenWithNetwork size={size} network={<Network name="ethereum" label="on Ethereum" />}>
          <Token name="cow" label="CoW" />
        </TokenWithNetwork>
      ),
    })),
    {
      name: 'Sizes',
      description:
        'The token grows 4px a step, from 28 to 44px. The badge has three sizes: 14px at xs and sm, 16px at md and lg, 20px at xl.',
      controls: false,
      render: () => (
        <Row align="end">
          {tokenWithNetworkSizes.map((size) => (
            <Labeled key={size} label={size}>
              <TokenWithNetwork size={size} network={<Network name="ethereum" label="on Ethereum" />}>
                <Token name="cow" label={`CoW, ${size}`} />
              </TokenWithNetwork>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Compositions',
      description: 'Any token with any network, and the same token without a badge (Figma "Show_icon" off).',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="One token on several networks">
            <Row>
              <TokenWithNetwork network={<Network name="ethereum" label="on Ethereum" />}>
                <Token name="usdc" label="USDC" />
              </TokenWithNetwork>
              <TokenWithNetwork network={<Network name="base" label="on Base" />}>
                <Token name="usdc" label="USDC" />
              </TokenWithNetwork>
              <TokenWithNetwork network={<Network name="arbitrum" label="on Arbitrum" />}>
                <Token name="usdc" label="USDC" />
              </TokenWithNetwork>
              <TokenWithNetwork network={<Network name="sol" label="on Solana" />}>
                <Token name="usdc" label="USDC" />
              </TokenWithNetwork>
            </Row>
          </Labeled>
          <Labeled label="Without a network">
            <Row>
              <TokenWithNetwork>
                <Token name="eth" label="ETH" />
              </TokenWithNetwork>
              <TokenWithNetwork network={<Network name="optimism-mainnet" label="on Optimism" />}>
                <Token name="eth" label="ETH" />
              </TokenWithNetwork>
            </Row>
          </Labeled>
        </Stack>
      ),
    },
  ],
});
