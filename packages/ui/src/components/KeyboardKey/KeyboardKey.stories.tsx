import type { ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import {
  KeyboardKey,
  keyboardKeyVariants,
  type KeyboardKeyProps,
  type KeyboardKeyVariant,
} from './KeyboardKey';

const variantNotes: Record<KeyboardKeyVariant, { name: string; description: string; content: ReactNode }> = {
  default: {
    name: 'Default',
    description: 'A letter key: 33×44, SF Compact 24/28.',
    content: 'Q',
  },
  small: {
    name: 'Small',
    description: 'A wide key with a short label: 91×44, SF Compact 18/20.',
    content: '123',
  },
  'small-blue': {
    name: 'Small blue',
    description: 'The wide key of the main action, in the blue of the system keyboard, with a white label.',
    content: '123',
  },
  'numeric-abc': {
    name: 'Numeric + ABC',
    description: 'A key of the number pad: 91×50, a digit with its letters underneath.',
    content: '3',
  },
  symbols: {
    name: 'Symbols',
    description:
      'The flat key of the number pad: 91×50, no fill, a row of glyphs 6px apart. The "+ * #" glyphs are the default content.',
    content: undefined,
  },
  emoji: {
    name: 'Emoji',
    description: 'One cell of the emoji grid: 44×50, no fill, the emoji at 36px.',
    content: '😃',
  },
  'key-emoji': {
    name: 'Key emoji',
    description:
      'The 28px glyph that switches to the emoji keyboard, at rest. The glyph is the default content.',
    content: undefined,
  },
  'key-emoji-solid': {
    name: 'Key emoji solid',
    description: 'The same glyph when the emoji keyboard is showing. The glyph is the default content.',
    content: undefined,
  },
};

const variantStories: Story<KeyboardKeyProps>[] = keyboardKeyVariants.map((variant) => ({
  name: variantNotes[variant].name,
  description: variantNotes[variant].description,
  controls: false,
  render: () => (
    <KeyboardKey variant={variant} secondaryText="DEF">
      {variantNotes[variant].content}
    </KeyboardKey>
  ),
}));

const numberPad: { digit: string; letters?: string }[][] = [
  [{ digit: '1' }, { digit: '2', letters: 'ABC' }, { digit: '3', letters: 'DEF' }],
  [
    { digit: '4', letters: 'GHI' },
    { digit: '5', letters: 'JKL' },
    { digit: '6', letters: 'MNO' },
  ],
  [
    { digit: '7', letters: 'PQRS' },
    { digit: '8', letters: 'TUV' },
    { digit: '9', letters: 'WXYZ' },
  ],
];

const keyGap = 'var(--az-space-sm)';

export default defineStories<KeyboardKeyProps>({
  title: 'KeyboardKey',
  level: 'atoms',
  component: KeyboardKey,
  description:
    'One key of the mobile on-screen keyboard: letter keys, wide label keys, number pad keys, emoji cells and the emoji switch glyph. It is the building block of the keyboard shown in device mock-ups.',
  usage: [
    'Use it to draw a keyboard inside a mobile mock-up, a tutorial or an illustration of text entry. Pick the variant that matches the kind of key; the content is the label.',
    'It is a picture of a key, not a control: Figma draws no pressed, hover or focus state, so the key is a plain element that cannot be focused. Do not build a working input method out of it.',
    'The keys keep the look of the system keyboard on purpose: their sizes, corners and typeface (SF Compact, with the system typeface as fallback) are fixed and do not follow the radius or typeface themes. Only the colours follow the theme.',
    'secondaryText is the caption of a numeric-abc key; the other variants ignore it. The symbols, key-emoji and key-emoji-solid keys draw their own glyphs when they have no content.',
  ],
  figma: { page: 'Mobile Keyboard', components: ['Keyboard_key'] },
  args: { variant: 'default', children: 'Q' },
  controls: {
    variant: { type: 'select', options: keyboardKeyVariants },
    children: { type: 'text', description: 'Label of the key.' },
    secondaryText: {
      type: 'text',
      description: 'Caption under the digit. Only the numeric-abc variant shows it.',
    },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'All variants',
      description: 'The eight keys side by side, as on the Figma sheet.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row>
          {keyboardKeyVariants.map((variant) => (
            <Labeled key={variant} label={variant}>
              <KeyboardKey variant={variant} secondaryText="DEF">
                {variantNotes[variant].content}
              </KeyboardKey>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Secondary text',
      description:
        'A number pad key with and without its letters. Without them the digit is centred on its own.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row>
          <Labeled label="With secondary text">
            <KeyboardKey variant="numeric-abc" secondaryText="DEF">
              3
            </KeyboardKey>
          </Labeled>
          <Labeled label="Without">
            <KeyboardKey variant="numeric-abc">0</KeyboardKey>
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'Letter row',
      description: 'Letter keys in a row, and the two wide keys.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Row style={{ gap: keyGap, flexWrap: 'nowrap' }}>
            {'QWERTYUIOP'.split('').map((letter) => (
              <KeyboardKey key={letter}>{letter}</KeyboardKey>
            ))}
          </Row>
          <Row style={{ gap: keyGap }}>
            <KeyboardKey variant="small">123</KeyboardKey>
            <KeyboardKey variant="small-blue">return</KeyboardKey>
          </Row>
        </Stack>
      ),
    },
    {
      name: 'Number pad',
      description: 'numeric-abc keys laid out as a number pad, with the symbols key on the last row.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ display: 'grid', gap: keyGap, justifyItems: 'start' }}>
          {numberPad.map((row) => (
            <Row key={row[0]?.digit} style={{ gap: keyGap, flexWrap: 'nowrap' }}>
              {row.map(({ digit, letters }) => (
                <KeyboardKey key={digit} variant="numeric-abc" secondaryText={letters}>
                  {digit}
                </KeyboardKey>
              ))}
            </Row>
          ))}
          <Row style={{ gap: keyGap, flexWrap: 'nowrap' }}>
            <KeyboardKey variant="symbols" />
            <KeyboardKey variant="numeric-abc">0</KeyboardKey>
          </Row>
        </div>
      ),
    },
    {
      name: 'Emoji grid',
      description: 'Emoji cells next to each other, with the switch glyph in its two states.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Row style={{ gap: 0 }}>
            {['😃', '😂', '😍', '🤔', '👍', '🎉'].map((emoji) => (
              <KeyboardKey key={emoji} variant="emoji">
                {emoji}
              </KeyboardKey>
            ))}
          </Row>
          <Row>
            <Labeled label="key-emoji">
              <KeyboardKey variant="key-emoji" />
            </Labeled>
            <Labeled label="key-emoji-solid">
              <KeyboardKey variant="key-emoji-solid" />
            </Labeled>
          </Row>
        </Stack>
      ),
    },
  ],
});
