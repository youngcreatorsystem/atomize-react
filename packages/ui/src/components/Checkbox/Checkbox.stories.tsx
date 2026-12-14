import { useState } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { Button } from '../Button';
import { Checkbox, checkboxSizes, type CheckboxProps } from './Checkbox';

type State = Pick<CheckboxProps, 'defaultChecked' | 'indeterminate'>;

/** One state in every size, enabled and disabled. */
function StateSheet({ label, state }: { label: string; state: State }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {checkboxSizes.map((size) => (
            <Checkbox key={size} size={size} aria-label={`${label}, ${size}`} {...state} />
          ))}
        </Row>
      </Labeled>
      <Labeled label="Disabled">
        <Row>
          {checkboxSizes.map((size) => (
            <Checkbox key={size} size={size} aria-label={`${label}, ${size}, disabled`} disabled {...state} />
          ))}
        </Row>
      </Labeled>
    </Stack>
  );
}

const toppings = ['Mushrooms', 'Olives', 'Peppers'] as const;

/** A parent checkbox that is indeterminate while only some of its children are checked. */
function SelectAllDemo() {
  const [selected, setSelected] = useState<readonly string[]>(['Olives']);
  const all = selected.length === toppings.length;
  return (
    <Stack>
      <label>
        <Checkbox
          checked={all}
          indeterminate={selected.length > 0 && !all}
          onCheckedChange={(checked) => setSelected(checked ? toppings : [])}
        />{' '}
        All toppings
      </label>
      <Row>
        {toppings.map((topping) => (
          <label key={topping}>
            <Checkbox
              checked={selected.includes(topping)}
              onCheckedChange={(checked) =>
                setSelected(checked ? [...selected, topping] : selected.filter((item) => item !== topping))
              }
            />{' '}
            {topping}
          </label>
        ))}
      </Row>
    </Stack>
  );
}

/** Native form participation: required, submitted values and reset. */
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
        <label>
          <Checkbox name="terms" required /> I accept the terms (required)
        </label>
        <label>
          <Checkbox name="newsletter" value="monthly" defaultChecked /> Monthly newsletter
        </label>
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

export default defineStories<CheckboxProps>({
  title: 'Checkbox',
  level: 'atoms',
  component: Checkbox,
  description:
    'A box that is checked, unchecked or indeterminate, in three sizes. The bare control, without a label of its own.',
  usage: [
    'Use a checkbox for an option that is on or off on its own, or for picking any number of items from a list. For one choice among several use Radio; for a setting that applies at once use Toggle.',
    'It always needs a name: wrap it in a <label>, point a <label htmlFor> at its id, or pass aria-label / aria-labelledby. CheckboxField adds the label and description for you.',
    'Indeterminate is for a parent whose children are only partly checked. It is a display state you control: the value submitted with a form is still checked or unchecked.',
    'It is a native <input type="checkbox">: name, value, required, form reset and react-hook-form style registration work as in plain HTML. The ref and native attributes go to the input, className to the box.',
  ],
  figma: { page: 'Checkboxes', components: ['Checkbox'] },
  args: { size: 'md', 'aria-label': 'Accept the terms' },
  controls: {
    size: { type: 'radio', options: checkboxSizes },
    checked: {
      type: 'boolean',
      description: 'Controlled state. Leave it untouched and the checkbox keeps its own state when clicked.',
    },
    indeterminate: { type: 'boolean' },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
    required: { type: 'boolean', description: 'Native required state, validated on submit.' },
    'aria-label': { type: 'text', description: 'Accessible name, when there is no visible label.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Unchecked',
      description: 'The resting state. Hovering tints the outline with the brand colour.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet label="Unchecked" state={{}} />,
    },
    {
      name: 'Checked',
      description: 'Filled with the brand colour, with a check mark.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet label="Checked" state={{ defaultChecked: true }} />,
    },
    {
      name: 'Indeterminate',
      description: 'A dash on a tinted fill: some, but not all, of the items it stands for are checked.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet label="Indeterminate" state={{ indeterminate: true }} />,
    },
    {
      name: 'Sizes',
      description:
        'sm 18px box in a 20px frame, md 20px in 24px, lg 24px in 28px. The target is never under 24px.',
      controls: false,
      render: () => (
        <Row>
          {checkboxSizes.map((size) => (
            <Checkbox key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
          ))}
        </Row>
      ),
    },
    {
      name: 'With a label',
      description: 'A wrapping <label> names the checkbox and makes the text clickable.',
      controls: false,
      render: () => (
        <label>
          <Checkbox defaultChecked /> Remember me on this device
        </label>
      ),
    },
    {
      name: 'Select all',
      description: 'A controlled parent: indeterminate while only some of its children are checked.',
      controls: false,
      render: () => <SelectAllDemo />,
    },
    {
      name: 'In a form',
      description: 'Required validation, submitted name and value, and reset, all handled by the browser.',
      layout: 'padded',
      controls: false,
      render: () => <FormDemo />,
    },
  ],
});
