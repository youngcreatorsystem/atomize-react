import { defineStories, Labeled, Row } from '@atomize/story';
import { Wallet, walletNames, type WalletProps } from './Wallet';

export default defineStories<WalletProps>({
  title: 'Wallet',
  level: 'atoms',
  component: Wallet,
  description: 'The logo of a crypto wallet.',
  usage: [
    'Use it in wallet pickers and next to a connected address.',
    'The mark is decorative by default, because a name almost always sits next to it. When it stands alone, pass label.',
    'It is 24px unless size, or a parent through --az-mark-size, says otherwise. The artwork keeps its brand colours in every theme.',
  ],
  figma: { page: 'Web3', components: ['Wallet'] },
  args: { name: 'metamask' },
  controls: {
    name: { type: 'select', options: walletNames },
    size: { type: 'number', min: 12, max: 96, step: 4 },
    label: { type: 'text' },
  },
  stories: [
    { name: 'Playground' },
    {
      name: 'All',
      description: 'Every mark in the kit.',
      controls: false,
      layout: 'padded',
      render: () => (
        <Row>
          {walletNames.map((name) => (
            <Labeled key={name} label={name}>
              <Wallet name={name} size={40} />
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Sizes',
      controls: false,
      render: () => (
        <Row>
          {[16, 24, 32, 48].map((size) => (
            <Labeled key={size} label={`${size}px`}>
              <Wallet name="metamask" size={size} />
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
