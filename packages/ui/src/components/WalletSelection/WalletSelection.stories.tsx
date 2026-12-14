import { defineStories, Labeled, Stack } from '@atomize/story';
import { Avatar } from '../Avatar';
import { walletNames, type WalletName } from '../Wallet';
import { WalletSelection, type WalletSelectionProps } from './WalletSelection';

const labels: Record<WalletName, string> = Object.fromEntries(
  walletNames.map((name) => [
    name,
    name
      .split('-')
      .map((word) => word[0]!.toUpperCase() + word.slice(1))
      .join(' '),
  ]),
) as Record<WalletName, string>;

/** Figma draws the row 360px wide; the row itself fills what it is put in. */
const column = { inlineSize: '22.5rem', maxInlineSize: '100%' };

export default defineStories<WalletSelectionProps>({
  title: 'WalletSelection',
  level: 'organisms',
  component: WalletSelection,
  description:
    'One wallet to connect with: its mark and name in a row that is a button. What pressing it does is written at the end while the row is hovered, focused or pressed.',
  usage: [
    'Stack one row per wallet in a "Connect wallet" dialog or panel. The row fills the width of its container; Figma draws it 360px wide.',
    'Pass wallet for a mark of the kit, or lead for a mark of your own. The name is the children.',
    'The action text ("Connect") is always part of the accessible name, so the button reads "MetaMask Connect" even while the text is not shown. Change it with action, or pass null to remove it.',
    'It is a native button: onClick, disabled and the other button attributes work as usual.',
  ],
  figma: { page: 'Web3', components: ['Wallet_selection'] },
  args: { wallet: 'metamask', children: 'Metamask', action: 'Connect', disabled: false },
  controls: {
    wallet: { type: 'select', options: walletNames },
    children: { type: 'text' },
    action: { type: 'text' },
    disabled: { type: 'boolean' },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'Every prop, editable from the Controls panel. The row is put in a 360px column, as Figma draws it.',
      render: (args) => (
        <div style={column}>
          <WalletSelection {...args} />
        </div>
      ),
    },
    {
      name: 'States',
      description:
        'Figma State=default and State=hover: hovering the row tints it, strengthens the name and shows the action. Keyboard focus and pressing show the action too; Figma draws neither, nor a disabled row.',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Default (hover, focus or press it)">
            <div style={column}>
              <WalletSelection wallet="metamask">Metamask</WalletSelection>
            </div>
          </Labeled>
          <Labeled label="Disabled">
            <div style={column}>
              <WalletSelection wallet="metamask" disabled>
                Metamask
              </WalletSelection>
            </div>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Wallets',
      description: 'A row for each wallet of the kit, stacked as in a connect dialog.',
      controls: false,
      render: () => (
        <div role="group" aria-label="Connect a wallet" style={column}>
          {walletNames.map((name) => (
            <WalletSelection key={name} wallet={name}>
              {labels[name]}
            </WalletSelection>
          ))}
        </div>
      ),
    },
    {
      name: 'Custom mark and action',
      description: 'A mark of your own in lead, another action text, and a row without an action.',
      controls: false,
      render: () => (
        <div style={column}>
          <WalletSelection lead={<Avatar size="xs">LG</Avatar>} action="Install">
            Ledger
          </WalletSelection>
          <WalletSelection wallet="rainbow" action={null}>
            Rainbow
          </WalletSelection>
        </div>
      ),
    },
  ],
});
