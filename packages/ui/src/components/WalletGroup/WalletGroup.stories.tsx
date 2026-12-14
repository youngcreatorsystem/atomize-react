import { defineStories, Labeled, Row } from '@atomize/story';
import { Wallet, type WalletName } from '../Wallet';
import { WalletGroup, walletGroupSizes, type WalletGroupProps, type WalletGroupSize } from './WalletGroup';

/** The wallets Figma draws in the rows of the set, in its order. */
const figmaWallets: [WalletName, string][] = [
  ['metamask', 'MetaMask'],
  ['coinbase', 'Coinbase Wallet'],
  ['rainbow', 'Rainbow'],
  ['wallet-connect', 'WalletConnect'],
  ['phantom', 'Phantom'],
  ['trust', 'Trust Wallet'],
];

const wallets = (count = figmaWallets.length) =>
  figmaWallets.slice(0, count).map(([name, label]) => <Wallet key={name} name={name} label={label} />);

const sizeNotes: Record<WalletGroupSize, string> = {
  xxs: '16px wallets, 2px apart.',
  xs: '20px wallets, 2px apart.',
  icon: 'Four 12px wallets in a two by two grid that fills a 24px square.',
};

export default defineStories<WalletGroupProps>({
  title: 'WalletGroup',
  level: 'molecules',
  component: WalletGroup,
  description:
    'The wallets something supports: a row of marks side by side, or four marks packed into the space of an icon.',
  usage: [
    'Use it to show which wallets can connect, next to a "Connect wallet" action or in a list of sign-in options. Pass Wallet elements as children; the group sizes them, so leave size off the wallets.',
    'Unlike networks, wallets do not overlap: their marks are rounded squares that would hide each other. The row has no "+N" button, so pass only the wallets you want shown.',
    'The icon size stands where an icon would, at 24px, and draws the first four wallets.',
    'Name the group with aria-label or aria-labelledby when the context does not say what these marks are; it then becomes a group for assistive technology. Give each Wallet a label, unless the names are written next to the group.',
  ],
  figma: { page: 'Web3', components: ['Wallet_group'] },
  args: { size: 'xs', 'aria-label': 'Supported wallets', children: wallets() },
  controls: {
    size: { type: 'radio', options: walletGroupSizes },
    'aria-label': { type: 'text', description: 'Names the group and gives it the group role.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...walletGroupSizes.map((size) => ({
      name: `Size ${size}`,
      description: sizeNotes[size],
      controls: false as const,
      render: () => (
        <WalletGroup size={size} aria-label="Supported wallets">
          {wallets()}
        </WalletGroup>
      ),
    })),
    {
      name: 'Sizes',
      description: 'The three sizes side by side, each as Figma draws it.',
      controls: false,
      render: () => (
        <Row align="end">
          {walletGroupSizes.map((size) => (
            <Labeled key={size} label={size}>
              <WalletGroup size={size} aria-label={`Supported wallets, ${size}`}>
                {wallets()}
              </WalletGroup>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'As an icon',
      description:
        'The icon size takes up to four wallets. With fewer the grid fills from the top start corner; a fifth is not drawn.',
      controls: false,
      render: () => (
        <Row>
          {[1, 2, 3, 4, 5].map((count) => (
            <Labeled key={count} label={`${count} passed`}>
              <WalletGroup size="icon" aria-label={`${count} wallets as an icon`}>
                {wallets(count)}
              </WalletGroup>
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
