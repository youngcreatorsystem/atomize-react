import { useState } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Button } from '../Button';
import { RadioGroup } from '../Radio';
import {
  RadioField,
  radioFieldDirections,
  radioFieldSizes,
  type RadioFieldDirection,
  type RadioFieldProps,
} from './RadioField';

const directionNotes: Record<RadioFieldDirection, string> = {
  left: 'The circle before the text: the default, for forms and lists of options.',
  right:
    'The text first and the circle at the end of the row. Give the row a width and the circles line up on the far edge.',
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const plans = [
  { value: 'monthly', label: 'Monthly', description: 'Billed every month.' },
  { value: 'yearly', label: 'Yearly', description: 'Two months free.' },
  { value: 'lifetime', label: 'Lifetime', description: 'Pay once.' },
] as const;

/** One direction in every size: a group with descriptions, one without, one disabled. */
function DirectionSheet({ direction }: { direction: RadioFieldDirection }) {
  return (
    <Stack>
      {radioFieldSizes.map((size) => (
        <Labeled key={size} label={`Size ${size}`}>
          <Row align="flex-start">
            <RadioGroup aria-label={`Plan, ${size}, without description`} size={size} defaultValue="yearly">
              <Stack style={{ gap: 'var(--az-space-xl)' }}>
                {plans.map(({ value, label }) => (
                  <RadioField key={value} value={value} direction={direction} label={label} />
                ))}
              </Stack>
            </RadioGroup>
            <RadioGroup aria-label={`Plan, ${size}`} size={size} defaultValue="monthly">
              <Stack style={{ gap: 'var(--az-space-xl)' }}>
                {plans.map(({ value, label, description }) => (
                  <RadioField
                    key={value}
                    value={value}
                    direction={direction}
                    label={label}
                    description={description}
                  />
                ))}
              </Stack>
            </RadioGroup>
            <RadioGroup aria-label={`Plan, ${size}, disabled`} size={size} defaultValue="monthly" disabled>
              <Stack style={{ gap: 'var(--az-space-xl)' }}>
                {plans.map(({ value, label, description }) => (
                  <RadioField
                    key={value}
                    value={value}
                    direction={direction}
                    label={label}
                    description={description}
                  />
                ))}
              </Stack>
            </RadioGroup>
          </Row>
        </Labeled>
      ))}
    </Stack>
  );
}

const directionStories: Story<RadioFieldProps>[] = radioFieldDirections.map((direction) => ({
  name: title(direction),
  description: directionNotes[direction],
  layout: 'padded',
  controls: false,
  render: () => <DirectionSheet direction={direction} />,
}));

/** A controlled group whose value is shown under it. */
function ControlledDemo() {
  const [plan, setPlan] = useState<string | null>(null);
  return (
    <Stack>
      <RadioGroup aria-label="Plan" value={plan} onValueChange={setPlan}>
        <Stack style={{ gap: 'var(--az-space-xl)' }}>
          {plans.map(({ value, label, description }) => (
            <RadioField key={value} value={value} label={label} description={description} />
          ))}
        </Stack>
      </RadioGroup>
      <Row>
        <output>{plan ? `Selected: ${plan}` : 'Nothing selected.'}</output>
        <Button size="xs" variant="secondary" onClick={() => setPlan(null)}>
          Clear
        </Button>
      </Row>
    </Stack>
  );
}

/** Native form participation: required, submitted value and reset. */
function FormDemo() {
  const [submitted, setSubmitted] = useState('Nothing submitted yet.');
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const entries = [...new FormData(event.currentTarget).entries()];
        setSubmitted(
          entries.length
            ? entries.map(([key, value]) => `${key}=${String(value)}`).join(' · ')
            : 'Empty form.',
        );
      }}
      onReset={() => setSubmitted('Nothing submitted yet.')}
    >
      <Stack>
        <RadioGroup aria-label="Plan (required)" name="plan" required>
          <Stack style={{ gap: 'var(--az-space-xl)' }}>
            {plans.map(({ value, label, description }) => (
              <RadioField key={value} value={value} label={label} description={description} />
            ))}
          </Stack>
        </RadioGroup>
        <Row>
          <Button type="submit" size="sm">
            Submit
          </Button>
          <Button type="reset" size="sm" variant="secondary">
            Reset
          </Button>
        </Row>
        <output>{submitted}</output>
      </Stack>
    </form>
  );
}

export default defineStories<RadioFieldProps>({
  title: 'RadioField',
  level: 'molecules',
  component: RadioField,
  description:
    'A Radio with its label and an optional description, in two sizes, with the circle before or after the text. Use it inside a RadioGroup.',
  usage: [
    'Use it for one choice among a few options that should all stay visible, each with a visible label. Put the options in a RadioGroup: it owns the value, the name and the keyboard behaviour, and needs a name of its own (aria-label or aria-labelledby).',
    'The whole row is a native <label>: pressing the label or the description selects the option. The label is the accessible name; the description is read after it, as a description.',
    'Inside a RadioGroup the field follows the size of the group and is disabled, texts included, when the group is. RadioGroup draws no layout: arrange the fields yourself.',
    'direction="right" puts the circle at the end of the row. The row hugs its content: give it a width (className or style) when the circles of a list should line up on the far edge.',
    'Every prop of Radio works here (value, disabled, and checked / defaultChecked outside a group) and goes to the <input>, with the ref. className and style go to the row.',
  ],
  figma: { page: 'Radio buttons', components: ['Radio_label'] },
  args: { label: 'Label', description: 'Description', size: 'md', direction: 'left' },
  controls: {
    label: { type: 'text', description: 'The name of the option.' },
    description: { type: 'text' },
    size: { type: 'radio', options: radioFieldSizes },
    direction: { type: 'radio', options: radioFieldDirections },
    checked: {
      type: 'boolean',
      description: 'Controlled state of a radio on its own. Inside a RadioGroup the group decides.',
    },
    disabled: { type: 'boolean', description: 'Native disabled state; the texts are dimmed too.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop of a single field, editable from the Controls panel.' },
    ...directionStories,
    {
      name: 'Sizes',
      description:
        'sm: Radio sm (20px frame), Para label, Caption 2 description, 8px gap. md: Radio md (24px frame), Body 2 label, Para description, 12px gap.',
      controls: false,
      render: () => (
        <RadioGroup aria-label="Size" defaultValue="md">
          <Row align="flex-start">
            {radioFieldSizes.map((size) => (
              <RadioField
                key={size}
                value={size}
                size={size}
                label={`Size ${size}`}
                description="Description"
              />
            ))}
          </Row>
        </RadioGroup>
      ),
    },
    {
      name: 'Disabled',
      description:
        'A disabled group disables every field and dims its texts; a single option can be disabled on its own.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Disabled group">
            <RadioGroup aria-label="Plan, disabled" defaultValue="monthly" disabled>
              <Row align="flex-start">
                {plans.map(({ value, label, description }) => (
                  <RadioField key={value} value={value} label={label} description={description} />
                ))}
              </Row>
            </RadioGroup>
          </Labeled>
          <Labeled label="One disabled option">
            <RadioGroup aria-label="Plan, one option disabled" defaultValue="monthly">
              <Row align="flex-start">
                {plans.map(({ value, label, description }) => (
                  <RadioField
                    key={value}
                    value={value}
                    label={label}
                    description={description}
                    disabled={value === 'lifetime'}
                  />
                ))}
              </Row>
            </RadioGroup>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Full width',
      description: 'With a width and direction="right" the circles of a list line up on the far edge.',
      layout: 'padded',
      controls: false,
      render: () => (
        <RadioGroup aria-label="Plan" defaultValue="yearly">
          <div style={{ display: 'grid', gap: 'var(--az-space-xl)', maxInlineSize: 360 }}>
            {plans.map(({ value, label, description }) => (
              <RadioField
                key={value}
                value={value}
                direction="right"
                label={label}
                description={description}
              />
            ))}
          </div>
        </RadioGroup>
      ),
    },
    {
      name: 'Controlled',
      description: 'value and onValueChange on the RadioGroup keep the choice outside the component.',
      controls: false,
      render: () => <ControlledDemo />,
    },
    {
      name: 'In a form',
      description: 'Native participation: the selected value is submitted under the name of the group.',
      layout: 'padded',
      controls: false,
      render: () => <FormDemo />,
    },
  ],
});
