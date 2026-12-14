import type { CSSProperties } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { DigitInput, digitInputSizes, digitInputSurfaces, type DigitInputProps } from './DigitInput';

/** The surface a `dark` cell is meant for. */
const panel: CSSProperties = {
  display: 'flex',
  gap: 'var(--az-space-md)',
  padding: 'var(--az-space-5xl)',
  borderRadius: 'var(--az-radius-component-xl)',
  background: 'var(--az-surface-s2)',
};

const sizeNotes = {
  md: 'The Digit_input component: 56 by 60px, Heading 2.',
  lg: 'The cell of the large code Input_field draws ("digit_lg"): 88px tall, Heading 4.',
} as const;

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export default defineStories<DigitInputProps>({
  title: 'DigitInput',
  level: 'atoms',
  component: DigitInput,
  description:
    'One cell of a one-time code or PIN: a native input that takes a single character and brings up the numeric keypad. Two sizes and two surfaces.',
  usage: [
    'It is one cell, not the whole code. Moving between cells, pasting a code and the label of the group belong to the field that lays several cells out.',
    'Give every cell its own accessible name, such as aria-label="Digit 1 of 6", and group the cells under one label.',
    'It sets inputMode="numeric", pattern="[0-9]*" and maxLength={1}; all three, like every native attribute, can be overridden. Pass autoComplete="one-time-code" on the first cell of a code sent by SMS or email.',
    'It does not filter what is typed: a character that is not a digit fails native validation through the pattern.',
  ],
  figma: { page: 'Input fields', components: ['Digit_input'] },
  args: {
    'aria-label': 'Digit',
    size: 'md',
    surface: 'default',
    placeholder: '-',
    invalid: false,
    disabled: false,
  },
  controls: {
    size: { type: 'radio', options: digitInputSizes },
    surface: { type: 'radio', options: digitInputSurfaces },
    placeholder: { type: 'text', description: 'Shown while the cell is empty. Figma draws a dash.' },
    defaultValue: { type: 'text', description: 'Initial value (uncontrolled).' },
    invalid: { type: 'boolean' },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...digitInputSizes.map((size) => ({
      name: title(size),
      description: sizeNotes[size],
      controls: false as const,
      render: () => (
        <Row>
          <DigitInput size={size} aria-label="Empty" />
          <DigitInput size={size} aria-label="Filled" defaultValue="4" />
        </Row>
      ),
    })),
    {
      name: 'States',
      description:
        'Empty, filled, invalid and disabled. Hover and focus come from the browser: force them from the State menu.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Empty (default)">
            <DigitInput aria-label="Empty" />
          </Labeled>
          <Labeled label="Filled">
            <DigitInput aria-label="Filled" defaultValue="4" />
          </Labeled>
          <Labeled label="Invalid (danger)">
            <Row>
              <DigitInput aria-label="Invalid, empty" invalid />
              <DigitInput aria-label="Invalid, filled" invalid defaultValue="4" />
            </Row>
          </Labeled>
          <Labeled label="Disabled">
            <Row>
              <DigitInput aria-label="Disabled, empty" disabled />
              <DigitInput aria-label="Disabled, filled" disabled defaultValue="4" />
            </Row>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Dark surface',
      description:
        'surface="dark" is the fill for a cell that sits on a darker surface (Figma "*_dark" states).',
      controls: false,
      render: () => (
        <div style={panel}>
          <DigitInput surface="dark" aria-label="Empty" />
          <DigitInput surface="dark" aria-label="Filled" defaultValue="4" />
        </div>
      ),
    },
    {
      name: 'In a row',
      description:
        'Several cells side by side with the 8px gap of Input_field, each with its own name. Only the layout: the code behaviour comes with the field built on top.',
      controls: false,
      render: () => (
        <div
          role="group"
          aria-label="Verification code"
          style={{ display: 'flex', gap: 'var(--az-space-md)' }}
        >
          {[1, 2, 3, 4, 5, 6].map((position) => (
            <DigitInput
              key={position}
              aria-label={`Digit ${position} of 6`}
              autoComplete={position === 1 ? 'one-time-code' : 'off'}
            />
          ))}
        </div>
      ),
    },
  ],
});
