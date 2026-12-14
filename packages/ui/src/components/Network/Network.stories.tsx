import { defineStories, Labeled, Row } from '@atomize/story';
import { Network, networkNames, type NetworkProps } from './Network';

export default defineStories<NetworkProps>({
  title: 'Network',
  level: 'atoms',
  component: Network,
  description: 'The logo of a blockchain network.',
  usage: [
    'Use it next to a network name, or as a badge on a token to say which chain it lives on.',
    'The mark is decorative by default, because a name almost always sits next to it. When it stands alone, pass label.',
    'It is 24px unless size, or a parent through --az-mark-size, says otherwise. The artwork keeps its brand colours in every theme.',
  ],
  figma: { page: 'Web3', components: ['Network'] },
  args: { name: 'ethereum' },
  controls: {
    name: { type: 'select', options: networkNames },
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
          {networkNames.map((name) => (
            <Labeled key={name} label={name}>
              <Network name={name} size={40} />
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
              <Network name="ethereum" size={size} />
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
