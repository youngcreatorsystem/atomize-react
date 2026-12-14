import type { CSSProperties, ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import {
  FloatingTextarea,
  floatingTextareaSizes,
  floatingTextareaSurfaces,
  type FloatingTextareaProps,
} from './FloatingTextarea';

const column: CSSProperties = {
  display: 'grid',
  gap: 'var(--az-space-xl)',
  inlineSize: '100%',
  maxInlineSize: 424,
};

/** A column as wide as the fields Figma draws (424px), so sheets read like the kit. */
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

export default defineStories<FloatingTextareaProps>({
  title: 'FloatingTextarea',
  level: 'atoms',
  component: FloatingTextarea,
  description:
    'A multi-line text field with its label inside the box: the label rests on the first line and floats above the text on focus or when filled. Two sizes and two surfaces.',
  usage: [
    'The multi-line companion of FloatingInput: use the two together so a form keeps one label style.',
    'The label is required and is a real <label> tied to the textarea, so the field needs no other name.',
    'It starts at the minimum height of its size and grows with the text in browsers that support field-sizing; elsewhere it keeps its height and scrolls.',
    'Every native attribute and the ref go to the <textarea>; className goes to the box.',
  ],
  figma: { page: 'Input fields', components: ['Input_cell_special'] },
  args: {
    label: 'Label',
    size: 'md',
    surface: 'default',
    placeholder: '',
    invalid: false,
    disabled: false,
    readOnly: false,
  },
  controls: {
    label: { type: 'text', description: 'The name of the field, shown inside the box.' },
    size: { type: 'radio', options: floatingTextareaSizes },
    surface: { type: 'radio', options: floatingTextareaSurfaces },
    placeholder: { type: 'text', description: 'Shown while the field has focus and is empty.' },
    defaultValue: { type: 'text', description: 'Initial value (uncontrolled).' },
    invalid: { type: 'boolean' },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
    readOnly: { type: 'boolean', description: 'Native read-only state.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Default',
      description:
        'Figma Type=textarea. Resting: the label sits on the first line. Focused or filled: it floats above the text.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Resting (empty)">
            <Column>
              <FloatingTextarea label="Message" />
            </Column>
          </Labeled>
          <Labeled label="Floated (filled)">
            <Column>
              <FloatingTextarea label="Message" defaultValue={sample} />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Sizes',
      description: 'Minimum heights: md 96px, lg 104px. Paddings, radius and type scale follow.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {floatingTextareaSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <FloatingTextarea label="Message" size={size} />
                <FloatingTextarea label="Message" size={size} defaultValue={sample} />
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
              <FloatingTextarea label="Message" />
            </Column>
          </Labeled>
          <Labeled label="Filled">
            <Column>
              <FloatingTextarea label="Message" defaultValue={sample} />
            </Column>
          </Labeled>
          <Labeled label="Invalid (danger)">
            <Column>
              <FloatingTextarea label="Message" invalid required />
              <FloatingTextarea label="Message" invalid defaultValue={sample} />
            </Column>
          </Labeled>
          <Labeled label="Disabled">
            <Column>
              <FloatingTextarea label="Message" disabled defaultValue={sample} />
            </Column>
          </Labeled>
          <Labeled label="Read-only">
            <Column>
              <FloatingTextarea label="Message" readOnly defaultValue={sample} />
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
          <FloatingTextarea label="Message" surface="dark" />
          <FloatingTextarea label="Message" surface="dark" defaultValue={sample} />
        </Column>
      ),
    },
  ],
});
