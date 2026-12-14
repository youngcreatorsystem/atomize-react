import { defineStories, Labeled, Stack } from '@atomize/story';
import { Logotype, type LogotypeProps } from './Logotype';

export default defineStories<LogotypeProps>({
  title: 'Logotype',
  level: 'atoms',
  component: Logotype,
  description: 'The brand name as a wordmark.',
  usage: [
    'Use it where the name alone identifies the product and the mark would be redundant, such as footers or legal pages.',
    'The artwork is the Atomize wordmark that ships with the kit; replace it with your own.',
    'size sets the height, which includes the clear space Figma draws above and below the letters.',
  ],
  figma: { page: 'Logo', components: ['Logotype'] },
  args: { size: 96 },
  controls: {
    size: { type: 'number', min: 16, max: 192, step: 4 },
    label: { type: 'text' },
  },
  stories: [
    { name: 'Playground' },
    {
      name: 'Sizes',
      controls: false,
      layout: 'padded',
      render: () => (
        <Stack>
          {[32, 48, 96].map((size) => (
            <Labeled key={size} label={`${size}px`}>
              <Logotype size={size} />
            </Labeled>
          ))}
        </Stack>
      ),
    },
  ],
});
