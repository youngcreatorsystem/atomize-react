import type { CSSProperties, ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import { HintLabel } from '../HintLabel';
import { InputLabel } from '../InputLabel';
import { Textarea, textareaSizes, textareaSurfaces, type TextareaProps } from './Textarea';

const column: CSSProperties = {
  display: 'grid',
  gap: 'var(--az-space-xl)',
  inlineSize: '100%',
  maxInlineSize: 360,
};

/** A column as wide as the fields Figma draws (360px), so sheets read like the kit. */
function Column({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ ...column, ...style }}>{children}</div>;
}

/** The surface a `dark` field is meant for. */
const panel: CSSProperties = {
  padding: 'var(--az-space-5xl)',
  borderRadius: 'var(--az-radius-component-xl)',
  background: 'var(--az-surface-s2)',
};

const sample =
  'Atomize turns the design kit into components.\nEvery value is a token, so themes need no extra code.';

export default defineStories<TextareaProps>({
  title: 'Textarea',
  level: 'atoms',
  component: Textarea,
  description:
    'A multi-line text field: the bare box, without label and hint. Five sizes and two surfaces, with the states of Input.',
  usage: [
    'Use it for free text that can run over a line: messages, notes, descriptions. For a single line use Input.',
    'Textarea is the box alone. It always needs a name: an InputLabel tied with htmlFor and id, or aria-label when there is no visible label.',
    'It starts at the minimum height of its size and grows with the text in browsers that support field-sizing; elsewhere it keeps its height and scrolls. There is no resize handle, as in Figma.',
    'Every native attribute (name, rows, maxLength, required, readOnly…) and the ref go to the <textarea>; className goes to the box.',
  ],
  figma: { page: 'Input fields', components: ['Input_cell'] },
  args: {
    'aria-label': 'Field',
    size: 'md',
    surface: 'default',
    placeholder: 'Placeholder',
    invalid: false,
    disabled: false,
    readOnly: false,
  },
  controls: {
    size: { type: 'radio', options: textareaSizes },
    surface: { type: 'radio', options: textareaSurfaces },
    placeholder: { type: 'text', description: 'Native placeholder, shown while the field is empty.' },
    defaultValue: { type: 'text', description: 'Initial value (uncontrolled).' },
    invalid: { type: 'boolean' },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
    readOnly: { type: 'boolean', description: 'Native read-only state.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Default',
      description: 'Figma Type=textarea: empty, with a placeholder, and filled.',
      controls: false,
      render: () => (
        <Column>
          <Textarea aria-label="Empty" />
          <Textarea aria-label="With placeholder" placeholder="Placeholder" />
          <Textarea aria-label="Filled" defaultValue={sample} />
        </Column>
      ),
    },
    {
      name: 'Sizes',
      description:
        'Minimum heights: xs 56px, sm 72px, md 96px, lg 104px, xl 128px. Paddings, radius and type scale follow.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {textareaSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <Textarea aria-label={`Notes, ${size}`} size={size} placeholder="Placeholder" />
              </Column>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'States',
      description:
        'Empty, filled, invalid, disabled and read-only. Hover and focus come from the browser: force them from the State menu.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Empty (default)">
            <Column>
              <Textarea aria-label="Empty" placeholder="Placeholder" />
            </Column>
          </Labeled>
          <Labeled label="Filled">
            <Column>
              <Textarea aria-label="Filled" defaultValue={sample} />
            </Column>
          </Labeled>
          <Labeled label="Invalid (danger)">
            <Column>
              <Textarea aria-label="Invalid" invalid defaultValue={sample} />
            </Column>
          </Labeled>
          <Labeled label="Disabled">
            <Column>
              <Textarea aria-label="Disabled" disabled defaultValue={sample} />
            </Column>
          </Labeled>
          <Labeled label="Read-only">
            <Column>
              <Textarea aria-label="Read-only" readOnly defaultValue={sample} />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Dark surface',
      description:
        'surface="dark" is the fill for a field that sits on a darker surface (Figma "*_dark" states).',
      controls: false,
      render: () => (
        <Column style={panel}>
          <Textarea aria-label="Empty" surface="dark" placeholder="Placeholder" />
          <Textarea aria-label="Filled" surface="dark" defaultValue={sample} />
        </Column>
      ),
    },
    {
      name: 'With label and hint',
      description:
        'The field named by an InputLabel (htmlFor and id) and described by a HintLabel (aria-describedby).',
      controls: false,
      render: () => (
        <Column style={{ gap: 'var(--az-space-xs)' }}>
          <InputLabel htmlFor="textarea-story-bio" supportText="(optional)">
            Bio
          </InputLabel>
          <Textarea
            id="textarea-story-bio"
            maxLength={120}
            placeholder="A few words about you"
            aria-describedby="textarea-story-bio-hint"
          />
          <HintLabel id="textarea-story-bio-hint" supportText="max 120 characters">
            Shown on your profile
          </HintLabel>
        </Column>
      ),
    },
  ],
});
