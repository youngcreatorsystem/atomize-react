import { useState } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Button } from '../Button';
import {
  ToggleField,
  toggleFieldDirections,
  toggleFieldSizes,
  type ToggleFieldDirection,
  type ToggleFieldProps,
} from './ToggleField';

const directionNotes: Record<ToggleFieldDirection, string> = {
  left: 'The switch before the text: the default.',
  right:
    'The text first and the switch at the end of the row, as in a list of settings. Give the row a width and the switches line up on the far edge.',
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

/** One direction in every size, with and without description, enabled and disabled. */
function DirectionSheet({ direction }: { direction: ToggleFieldDirection }) {
  return (
    <Stack>
      {toggleFieldSizes.map((size) => (
        <Labeled key={size} label={`Size ${size}`}>
          <Row align="flex-start">
            <ToggleField size={size} direction={direction} label="Label" />
            <ToggleField
              size={size}
              direction={direction}
              label="Label"
              description="Description"
              defaultChecked
            />
            <ToggleField size={size} direction={direction} label="Label" description="Description" disabled />
          </Row>
        </Labeled>
      ))}
    </Stack>
  );
}

const directionStories: Story<ToggleFieldProps>[] = toggleFieldDirections.map((direction) => ({
  name: title(direction),
  description: directionNotes[direction],
  layout: 'padded',
  controls: false,
  render: () => <DirectionSheet direction={direction} />,
}));

/** A controlled switch whose state is shown next to it. */
function ControlledDemo() {
  const [on, setOn] = useState(true);
  return (
    <Stack>
      <ToggleField
        label="Notifications"
        description={on ? 'You will be notified of new messages.' : 'You will not be disturbed.'}
        checked={on}
        onCheckedChange={setOn}
      />
      <Button size="xs" variant="secondary" onClick={() => setOn((value) => !value)}>
        Flip from outside
      </Button>
    </Stack>
  );
}

/** Native form participation: submitted value and reset. */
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
        <ToggleField name="autosave" defaultChecked label="Autosave" description="Save while you type." />
        <ToggleField name="sync" value="wifi" label="Sync on Wi-Fi only" />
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

export default defineStories<ToggleFieldProps>({
  title: 'ToggleField',
  level: 'molecules',
  component: ToggleField,
  description:
    'A Toggle with its label and an optional description, in two sizes, with the switch before or after the text.',
  usage: [
    'Use it for a setting that takes effect as soon as it is flipped and needs a visible label. The label says what the switch controls, not its state.',
    'The whole row is a native <label>: pressing the label or the description flips the switch. The label is the accessible name; the description is read after it, as a description.',
    'direction="right" puts the switch at the end of the row, as in a list of settings. The row hugs its content: give it a width (className or style) when the switches should line up on the far edge.',
    'Every prop of Toggle works here (checked / defaultChecked / onCheckedChange, name, value, required, disabled) and goes to the <input>, with the ref. className and style go to the row.',
    'Figma draws the field in sm and md only; the lg and mobile Toggle have no label of their own.',
  ],
  figma: { page: 'Toggle', components: ['Toggle_label'] },
  args: { label: 'Label', description: 'Description', size: 'md', direction: 'left' },
  controls: {
    label: { type: 'text', description: 'The name of the setting.' },
    description: { type: 'text' },
    size: { type: 'radio', options: toggleFieldSizes },
    direction: { type: 'radio', options: toggleFieldDirections },
    checked: {
      type: 'boolean',
      description: 'Controlled state. Leave it untouched and the switch keeps its own state when clicked.',
    },
    disabled: { type: 'boolean', description: 'Native disabled state; the texts are dimmed too.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...directionStories,
    {
      name: 'Sizes',
      description:
        'sm: 40×28px switch, Para label, Caption 2 description, 8px gap. md: 48×28px switch, Body 2 label, Para description, 12px gap.',
      controls: false,
      render: () => (
        <Row align="flex-start">
          {toggleFieldSizes.map((size) => (
            <ToggleField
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
      description: 'The switch is disabled and the label and description are dimmed with it.',
      controls: false,
      render: () => (
        <Row align="flex-start">
          <ToggleField label="Off" description="Not available" disabled />
          <ToggleField label="On" description="Not available" disabled defaultChecked />
        </Row>
      ),
    },
    {
      name: 'Settings list',
      description: 'With a width and direction="right" the switches of a list line up on the far edge.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ display: 'grid', gap: 'var(--az-space-3xl)', maxInlineSize: 360 }}>
          <ToggleField
            direction="right"
            label="Push notifications"
            description="On this device, for mentions and direct messages."
            defaultChecked
          />
          <ToggleField direction="right" label="Email digest" description="Once a week." />
          <ToggleField direction="right" label="Marketing emails" disabled />
        </div>
      ),
    },
    {
      name: 'Controlled',
      description: 'checked and onCheckedChange keep the state outside the component.',
      controls: false,
      render: () => <ControlledDemo />,
    },
    {
      name: 'In a form',
      description: 'Native participation: name and value are submitted when on, and reset works.',
      layout: 'padded',
      controls: false,
      render: () => <FormDemo />,
    },
  ],
});
