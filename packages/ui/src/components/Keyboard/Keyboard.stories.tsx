import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { Keyboard, keyboardVariants, type KeyboardProps, type KeyboardVariant } from './Keyboard';

const variantNotes: Record<KeyboardVariant, { name: string; description: string }> = {
  'upper-case': {
    name: 'Upper case',
    description:
      'The letters with shift engaged: suggestions, three rows of capitals, then "123", the space bar and return. 402×344.',
  },
  'lower-case': {
    name: 'Lower case',
    description: 'The same layout with shift at rest and small letters.',
  },
  numbers: {
    name: 'Numbers',
    description:
      'Digits and punctuation, reached from "123": two rows of ten keys, five wider keys between "+=" and delete, and "ABC" to go back.',
  },
  numeric: {
    name: 'Numeric',
    description:
      'The number pad: three keys a row, a digit over its letters, with the symbols key and a delete key without a fill. 402×320, no suggestions and no dictation row.',
  },
  emoji: {
    name: 'Emoji',
    description:
      'The emoji keyboard: a search field, four rows of emoji that run past the edge, and the row of categories. 402×390.',
  },
};

const variantStories: Story<KeyboardProps>[] = keyboardVariants.map((variant) => ({
  name: variantNotes[variant].name,
  description: variantNotes[variant].description,
  layout: 'padded',
  controls: false,
  render: () => <Keyboard variant={variant} />,
}));

export default defineStories<KeyboardProps>({
  title: 'Keyboard',
  level: 'organisms',
  component: Keyboard,
  description:
    'The mobile on-screen keyboard, for device mock-ups: letters, numbers, the number pad and the emoji grid, built from KeyboardKey.',
  usage: [
    'Use it at the bottom of a phone screen you are presenting, to show a form or a chat while someone is typing. Pick the variant that matches the field: letters for text, numeric for a PIN or an amount, emoji for a reaction.',
    'It is a picture of the system keyboard: no key can be pressed or focused, and Figma draws no pressed state. Do not use it to take input; a real field brings up the real keyboard.',
    'By default it is decorative and hidden from assistive tech. Pass label when the keyboard is the point of the picture: it is then exposed as one image with that name.',
    'Figma draws it 402px wide, the mobile artboard. It is that wide at most; in a narrower container the whole drawing scales down with it, keeping every proportion.',
  ],
  figma: {
    page: 'Mobile Keyboard',
    components: ['Keyboard', 'Keyboard_spacebar', 'Keyboard_autocorrection'],
  },
  args: { variant: 'upper-case', homeIndicator: true, searchPlaceholder: 'Search Emoji' },
  controls: {
    variant: { type: 'select', options: keyboardVariants },
    homeIndicator: { type: 'boolean' },
    secondKey: { type: 'text', description: 'Label of a key after the space bar, e.g. "@".' },
    thirdKey: { type: 'text', description: 'Label of a second key after the space bar, e.g. ".".' },
    searchPlaceholder: { type: 'text', description: 'Text of the search field of the emoji keyboard.' },
    label: { type: 'text', description: 'Accessible name. Without it the keyboard is decorative.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
      layout: 'padded',
    },
    ...variantStories,
    {
      name: 'Suggestions',
      description: 'The words above the keys are content: pass the ones that fit what is being typed.',
      layout: 'padded',
      controls: false,
      render: () => <Keyboard variant="lower-case" suggestions={['hello', 'help', 'held']} />,
    },
    {
      name: 'Email keys',
      description:
        'The space bar can give room to one or two 44px keys, as the keyboard of an email or a web address field does.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="secondKey">
            <Keyboard variant="lower-case" secondKey="@" />
          </Labeled>
          <Labeled label="secondKey and thirdKey">
            <Keyboard variant="lower-case" secondKey="@" thirdKey="." />
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Without home indicator',
      description: 'For a device frame that draws its own home indicator under the keyboard.',
      layout: 'padded',
      controls: false,
      render: () => <Keyboard homeIndicator={false} />,
    },
    {
      name: 'In a narrow container',
      description:
        'Never wider than what it is put in: below 402px the drawing scales down as a whole, so keys, gaps and corners keep the proportions of Figma.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {[320, 240].map((width) => (
            <Labeled key={width} label={`${width}px`}>
              <div style={{ inlineSize: width, maxInlineSize: '100%' }}>
                <Keyboard />
              </div>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Labelled',
      description: 'With a label the keyboard is one image for assistive technology, named by the label.',
      layout: 'padded',
      controls: false,
      render: () => <Keyboard variant="numeric" label="Number pad" />,
    },
  ],
});
