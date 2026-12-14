import { useState } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Button } from '../Button';
import {
  CheckboxField,
  checkboxFieldDirections,
  checkboxFieldSizes,
  type CheckboxFieldDirection,
  type CheckboxFieldProps,
} from './CheckboxField';

const directionNotes: Record<CheckboxFieldDirection, string> = {
  left: 'The box before the text: the default, for forms and lists of options.',
  right:
    'The text first and the box at the end of the row. Give the row a width and the box lines up on the far edge.',
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

/** One direction in every size, with and without description, enabled and disabled. */
function DirectionSheet({ direction }: { direction: CheckboxFieldDirection }) {
  return (
    <Stack>
      {checkboxFieldSizes.map((size) => (
        <Labeled key={size} label={`Size ${size}`}>
          <Row align="flex-start">
            <CheckboxField size={size} direction={direction} label="Label" />
            <CheckboxField
              size={size}
              direction={direction}
              label="Label"
              description="Description"
              defaultChecked
            />
            <CheckboxField
              size={size}
              direction={direction}
              label="Label"
              description="Description"
              disabled
            />
          </Row>
        </Labeled>
      ))}
    </Stack>
  );
}

const directionStories: Story<CheckboxFieldProps>[] = checkboxFieldDirections.map((direction) => ({
  name: title(direction),
  description: directionNotes[direction],
  layout: 'padded',
  controls: false,
  render: () => <DirectionSheet direction={direction} />,
}));

const toppings = ['Mushrooms', 'Olives', 'Peppers'] as const;

/** A parent that is indeterminate while only some of its children are checked. */
function SelectAllDemo() {
  const [selected, setSelected] = useState<readonly string[]>(['Olives']);
  const all = selected.length === toppings.length;
  return (
    <Stack style={{ gap: 'var(--az-space-xl)' }}>
      <CheckboxField
        label="All toppings"
        description={`${selected.length} of ${toppings.length} selected`}
        checked={all}
        indeterminate={selected.length > 0 && !all}
        onCheckedChange={(checked) => setSelected(checked ? toppings : [])}
      />
      {toppings.map((topping) => (
        <CheckboxField
          key={topping}
          size="sm"
          label={topping}
          checked={selected.includes(topping)}
          onCheckedChange={(checked) =>
            setSelected(checked ? [...selected, topping] : selected.filter((item) => item !== topping))
          }
        />
      ))}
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
        <CheckboxField
          name="terms"
          value="accepted"
          required
          label="I accept the terms"
          description="Required to create the account."
        />
        <CheckboxField name="newsletter" defaultChecked label="Send me the newsletter" />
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

export default defineStories<CheckboxFieldProps>({
  title: 'CheckboxField',
  level: 'molecules',
  component: CheckboxField,
  description:
    'A Checkbox with its label and an optional description, in two sizes, with the box before or after the text.',
  usage: [
    'Use it wherever a checkbox needs a visible label, which is almost always. The bare Checkbox is for cells and rows that are already named by something else.',
    'The whole row is a native <label>: pressing the label or the description toggles the box. The label is the accessible name; the description is read after it, as a description.',
    'direction="right" puts the box at the end of the row. The row hugs its content: give it a width (className or style) when the boxes of a list should line up on the far edge.',
    'Every prop of Checkbox works here (checked / defaultChecked / onCheckedChange, indeterminate, name, value, required, disabled) and goes to the <input>, with the ref. className and style go to the row.',
    'Figma draws the field in sm and md only; the lg Checkbox has no label of its own.',
  ],
  figma: { page: 'Checkboxes', components: ['Checkbox_label'] },
  args: { label: 'Label', description: 'Description', size: 'md', direction: 'left' },
  controls: {
    label: { type: 'text', description: 'The name of the option.' },
    description: { type: 'text' },
    size: { type: 'radio', options: checkboxFieldSizes },
    direction: { type: 'radio', options: checkboxFieldDirections },
    checked: {
      type: 'boolean',
      description: 'Controlled state. Leave it untouched and the box keeps its own state when clicked.',
    },
    indeterminate: { type: 'boolean' },
    disabled: { type: 'boolean', description: 'Native disabled state; the texts are dimmed too.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...directionStories,
    {
      name: 'Sizes',
      description:
        'sm: Checkbox sm (20px frame), Para label, Caption 2 description, 8px gap. md: Checkbox md (24px frame), Body 2 label, Para description, 12px gap.',
      controls: false,
      render: () => (
        <Row align="flex-start">
          {checkboxFieldSizes.map((size) => (
            <CheckboxField
              key={size}
              size={size}
              label={`Size ${size}`}
              description="Description"
              defaultChecked
            />
          ))}
        </Row>
      ),
    },
    {
      name: 'Disabled',
      description: 'The box is disabled and the label and description are dimmed with it.',
      controls: false,
      render: () => (
        <Row align="flex-start">
          <CheckboxField label="Unchecked" description="Not available" disabled />
          <CheckboxField label="Checked" description="Not available" disabled defaultChecked />
          <CheckboxField label="Mixed" description="Not available" disabled indeterminate />
        </Row>
      ),
    },
    {
      name: 'Long text',
      description: 'The texts wrap; the box stays on the first line.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack style={{ maxInlineSize: 360 }}>
          {checkboxFieldDirections.map((direction) => (
            <CheckboxField
              key={direction}
              direction={direction}
              label="Keep me signed in on this device for the next thirty days"
              description="Do not use this on a shared computer: anyone who opens the browser gets into your account."
            />
          ))}
        </Stack>
      ),
    },
    {
      name: 'Full width',
      description: 'With a width and direction="right" the boxes of a list line up on the far edge.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ display: 'grid', gap: 'var(--az-space-xl)', maxInlineSize: 360 }}>
          <CheckboxField direction="right" label="Product updates" description="News about features." />
          <CheckboxField direction="right" label="Security alerts" defaultChecked />
          <CheckboxField direction="right" label="Weekly digest" />
        </div>
      ),
    },
    {
      name: 'Select all',
      description: 'A parent field is indeterminate while only some of its children are checked.',
      controls: false,
      render: () => <SelectAllDemo />,
    },
    {
      name: 'In a form',
      description: 'Native participation: name and value are submitted, required is validated, reset works.',
      layout: 'padded',
      controls: false,
      render: () => <FormDemo />,
    },
  ],
});
