import { defineStories, Labeled, Row } from '@atomize/story';
import { Pepemoji, pepemojiNames, type PepemojiProps } from './Pepemoji';

export default defineStories<PepemojiProps>({
  title: 'Pepemoji',
  level: 'atoms',
  component: Pepemoji,
  description: 'One of the 32 Pepe stickers of the kit, for chats, reactions and empty states.',
  usage: [
    'Use it where a sticker carries a reaction or a mood. When it is the message, give it a label; next to text that already says the same, leave it decorative.',
    'The stickers are raster images. Each one is downloaded the first time it is shown, so an app only pays for the ones it uses; call preloadPepemoji() before opening a picker to have them all ready.',
    'It is 56px, the size drawn in Figma, unless size says otherwise. The images hold up to 168px.',
  ],
  figma: { page: 'Web3', components: ['Pepemoji'] },
  args: { name: 'happy' },
  controls: {
    name: { type: 'select', options: pepemojiNames },
    size: { type: 'number', min: 24, max: 168, step: 8 },
    label: { type: 'text' },
  },
  stories: [
    { name: 'Playground' },
    {
      name: 'All',
      description: 'Every sticker in the kit, by its Figma name.',
      controls: false,
      layout: 'padded',
      render: () => (
        <Row>
          {pepemojiNames.map((name) => (
            <Labeled key={name} label={name}>
              <Pepemoji name={name} />
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Sizes',
      controls: false,
      render: () => (
        <Row align="end">
          {[24, 40, 56, 96].map((size) => (
            <Labeled key={size} label={`${size}px`}>
              <Pepemoji name="happy" size={size} />
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
