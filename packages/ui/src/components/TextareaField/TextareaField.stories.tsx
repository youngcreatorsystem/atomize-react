import { useState, type CSSProperties, type ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import { IconInfo } from '../../icons';
import { hintLabelSizes } from '../HintLabel';
import { inputLabelSizes } from '../InputLabel';
import {
  TextareaField,
  textareaFieldSizes,
  textareaFieldSurfaces,
  type TextareaFieldProps,
} from './TextareaField';

/** The width Figma draws the field at. */
const figmaWidth: CSSProperties = { inlineSize: 320, maxInlineSize: '100%' };

const column: CSSProperties = {
  display: 'grid',
  gap: 'var(--az-space-5xl)',
  inlineSize: '100%',
  maxInlineSize: 320,
};

/** A column as wide as the field Figma draws (320px), so sheets read like the kit. */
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

const limit = 80;

/** A counter in the hint's support text, and an error once the text is too long. */
function CounterDemo() {
  const [text, setText] = useState('A few words about you.');
  const tooLong = text.length > limit;
  return (
    <Column>
      <TextareaField
        label="Bio"
        labelSupportText="(optional)"
        value={text}
        onValueChange={setText}
        hint="Shown on your profile."
        error={tooLong ? `Keep it under ${limit} characters.` : undefined}
        hintSupportText={`${text.length}/${limit}`}
      />
    </Column>
  );
}

export default defineStories<TextareaFieldProps>({
  title: 'TextareaField',
  level: 'molecules',
  component: TextareaField,
  description:
    'A multi-line text field: a Textarea with its label above and a hint or an error below, wired together.',
  usage: [
    'Use it for free text that can run over a line: messages, notes, descriptions. For a single line use TextField.',
    'It is the Textarea atom plus the wiring it needs: the label is tied to the control, the hint and the error are its description, and the ids are generated for you. Without a visible label, leave label out and pass aria-label.',
    'Validation is yours: pass error with what is wrong and how to fix it. It takes the place of the hint, paints the danger state, sets aria-invalid and is announced when it appears.',
    'Every prop of Textarea works here (size, surface, rows, value / defaultValue / onValueChange and the native attributes) and goes to the <textarea>, with the ref. className and style go to the field, which fills the width of its container.',
    'Figma draws Input_field around the single-line cell only; this is the same frame around the textarea cell, with the md label and hint.',
  ],
  figma: { page: 'Input fields', components: ['Input_field', 'Input_cell'] },
  args: {
    label: 'Label',
    labelSupportText: '',
    hint: 'Hint',
    hintSupportText: '',
    error: '',
    placeholder: 'Placeholder',
    size: 'md',
    surface: 'default',
    labelSize: 'md',
    hintSize: 'md',
    disabled: false,
    style: figmaWidth,
  },
  controls: {
    label: { type: 'text', description: 'The name of the field.' },
    labelSupportText: { type: 'text' },
    labelIcon: { type: 'icon' },
    hint: { type: 'text' },
    hintSupportText: { type: 'text' },
    hintIcon: { type: 'icon' },
    error: { type: 'text', description: 'Replaces the hint and makes the field invalid.' },
    placeholder: { type: 'text', description: 'Native placeholder, shown while the field is empty.' },
    size: { type: 'radio', options: textareaFieldSizes },
    surface: { type: 'radio', options: textareaFieldSurfaces },
    labelSize: { type: 'radio', options: inputLabelSizes },
    hintSize: { type: 'radio', options: hintLabelSizes },
    disabled: { type: 'boolean', description: 'Native disabled state; label and hint are dimmed too.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Default',
      description:
        'Label, empty textarea with a placeholder, hint. Hover and focus come from the browser: force them from the State menu.',
      controls: false,
      render: () => (
        <Column>
          <TextareaField label="Label" placeholder="Placeholder" hint="Hint" />
        </Column>
      ),
    },
    {
      name: 'Filled',
      description: 'The value takes the stronger text colour, and the box grows with the text.',
      controls: false,
      render: () => (
        <Column>
          <TextareaField label="Label" defaultValue={sample} hint="Hint" />
        </Column>
      ),
    },
    {
      name: 'Dark surface',
      description: 'surface="dark" keeps the contrast of a field placed on a darker surface.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Column style={{ ...panel, maxInlineSize: 360 }}>
          <TextareaField surface="dark" label="Label" placeholder="Placeholder" hint="Hint" />
          <TextareaField surface="dark" label="Label" defaultValue={sample} hint="Hint" />
        </Column>
      ),
    },
    {
      name: 'Danger',
      description:
        'error takes the place of the hint, the textarea shows the danger ring and is marked invalid.',
      controls: false,
      render: () => (
        <Column>
          <TextareaField
            label="Message"
            defaultValue="Hi"
            hint="Tell us what happened."
            error="Write at least 20 characters."
            hintIcon={<IconInfo />}
          />
        </Column>
      ),
    },
    {
      name: 'Disabled',
      description: 'The textarea is disabled, and label and hint are dimmed with it.',
      controls: false,
      render: () => (
        <Column>
          <TextareaField label="Label" placeholder="Placeholder" hint="Hint" disabled />
          <TextareaField label="Label" defaultValue={sample} hint="Hint" disabled />
        </Column>
      ),
    },
    {
      name: 'Sizes',
      description:
        'The five sizes of Textarea. Label and hint stay md, as Figma draws them, unless labelSize and hintSize say otherwise.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {textareaFieldSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <TextareaField size={size} label="Label" placeholder="Placeholder" hint="Hint" />
              </Column>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Character count',
      description:
        'hintSupportText holds a counter; the error replaces the hint, and the counter stays, once the text is too long.',
      controls: false,
      render: () => <CounterDemo />,
    },
  ],
});
