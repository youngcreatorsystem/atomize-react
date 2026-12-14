import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { Network, type NetworkName } from '../Network';
import {
  NetworkGroup,
  networkGroupSizes,
  type NetworkGroupProps,
  type NetworkGroupSize,
} from './NetworkGroup';

/** The networks Figma draws in the set, in its order. */
const figmaNetworks: [NetworkName, string][] = [
  ['ethereum', 'Ethereum'],
  ['zircuit', 'Zircuit'],
  ['base', 'Base'],
  ['optimism-mainnet', 'Optimism'],
  ['sol', 'Solana'],
];

const networks = (count = figmaNetworks.length) =>
  figmaNetworks.slice(0, count).map(([name, label]) => <Network key={name} name={name} label={label} />);

const sizeNotes: Record<NetworkGroupSize, string> = {
  xxs: '16px networks overlapping by 6px, closed by a 16px "+N" button.',
  xs: '24px networks overlapping by 8px, closed by a 24px "+N" button.',
  icon: 'Four 12px networks in a two by two grid that fills a 24px square. No "+N" button.',
};

export default defineStories<NetworkGroupProps>({
  title: 'NetworkGroup',
  level: 'molecules',
  component: NetworkGroup,
  description:
    'The networks something is available on: a row of overlapping marks closed by a "+N" button when there are more, or four marks packed into the space of an icon.',
  usage: [
    'Use it to show at a glance where a token, a pool or an app is available. Pass Network elements as children; the group sizes them, so leave size off the networks.',
    'Each network overlaps the one before it. Keep the row short with max: the networks left out are counted by the "+N" button. When you only have the first few, pass total and the button counts up to it.',
    'The "+N" button is a real button. Give it something to do through moreProps (onClick to open the full list) and an aria-label that says what the number counts, such as "5 more networks".',
    'The icon size stands where an icon would, at 24px. It draws the first four networks and has no button, so use it only when the exact list is available elsewhere.',
    'Name the group with aria-label or aria-labelledby when the context does not say what these marks are; it then becomes a group for assistive technology. Give each Network a label, unless the names are written next to the group.',
  ],
  figma: { page: 'Web3', components: ['Network_group'] },
  args: { size: 'xs', total: 10, 'aria-label': 'Supported networks', children: networks() },
  controls: {
    size: { type: 'radio', options: networkGroupSizes },
    max: { type: 'number', min: 0, max: 5, step: 1 },
    total: { type: 'number', min: 0, max: 99, step: 1 },
    'aria-label': { type: 'text', description: 'Names the group and gives it the group role.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...networkGroupSizes.map((size) => ({
      name: `Size ${size}`,
      description: sizeNotes[size],
      controls: false as const,
      render: () => (
        <NetworkGroup size={size} total={10} aria-label="Supported networks">
          {networks()}
        </NetworkGroup>
      ),
    })),
    {
      name: 'Sizes',
      description: 'The three sizes side by side, each as Figma draws it.',
      controls: false,
      render: () => (
        <Row align="end">
          {networkGroupSizes.map((size) => (
            <Labeled key={size} label={size}>
              <NetworkGroup size={size} total={10} aria-label={`Supported networks, ${size}`}>
                {networks()}
              </NetworkGroup>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Overflow',
      description:
        'max caps the networks drawn and the button counts the rest; total counts networks that were never passed. Without a surplus there is no button.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {(['xs', 'xxs'] as const).map((size) => (
            <Labeled key={size} label={`Size ${size}`}>
              <Row align="start">
                <Labeled label="Every network fits">
                  <NetworkGroup size={size} aria-label={`All networks, ${size}`}>
                    {networks()}
                  </NetworkGroup>
                </Labeled>
                <Labeled label="max={3}">
                  <NetworkGroup size={size} max={3} aria-label={`First three networks, ${size}`}>
                    {networks()}
                  </NetworkGroup>
                </Labeled>
                <Labeled label="total={24}">
                  <NetworkGroup
                    size={size}
                    total={24}
                    aria-label={`Networks of 24, ${size}`}
                    moreProps={{ 'aria-label': '21 more networks' }}
                  >
                    {networks(3)}
                  </NetworkGroup>
                </Labeled>
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'As an icon',
      description:
        'The icon size takes up to four networks. With fewer the grid fills from the top start corner; a fifth is not drawn.',
      controls: false,
      render: () => (
        <Row>
          {[1, 2, 3, 4, 5].map((count) => (
            <Labeled key={count} label={`${count} passed`}>
              <NetworkGroup size="icon" aria-label={`${count} networks as an icon`}>
                {networks(count)}
              </NetworkGroup>
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
