import { useState } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { Button } from '../Button';
import { Radio, radioSizes, type RadioProps } from './Radio';
import { RadioGroup } from './RadioGroup';

/** One state in every size, enabled and disabled. */
function StateSheet({ label, active }: { label: string; active: boolean }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {radioSizes.map((size) => (
            <Radio key={size} size={size} defaultChecked={active} aria-label={`${label}, ${size}`} />
          ))}
        </Row>
      </Labeled>
      <Labeled label="Disabled">
        <Row>
          {radioSizes.map((size) => (
            <Radio
              key={size}
              size={size}
              defaultChecked={active}
              disabled
              aria-label={`${label}, ${size}, disabled`}
            />
          ))}
        </Row>
      </Labeled>
    </Stack>
  );
}

const plans = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
  { value: 'lifetime', label: 'Lifetime' },
] as const;

/** A controlled group whose value is shown under it. */
function ControlledDemo() {
  const [plan, setPlan] = useState<string | null>(null);
  return (
    <Stack>
      <RadioGroup aria-label="Plan" value={plan} onValueChange={setPlan}>
        <Row>
          {plans.map(({ value, label }) => (
            <label key={value}>
              <Radio value={value} /> {label}
            </label>
          ))}
        </Row>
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
          <Row>
            {plans.map(({ value, label }) => (
              <label key={value}>
                <Radio value={value} /> {label}
              </label>
            ))}
          </Row>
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

export default defineStories<RadioProps>({
  title: 'Radio',
  level: 'atoms',
  component: Radio,
  description:
    'One option of a set where only one can be selected, in two sizes, and the RadioGroup that ties the options together. The bare control, without a label of its own.',
  usage: [
    'Use radios for one choice among a few options that should all stay visible. For options that are independent of each other use Checkbox; for a single on/off setting use Toggle.',
    'Put the options in a RadioGroup: it owns the value (value / defaultValue / onValueChange) and the name, and is one tab stop where the arrow keys move the selection. Name the group with aria-label or aria-labelledby.',
    'Each radio needs a name of its own too: wrap it in a <label>, point a <label htmlFor> at its id, or pass aria-label / aria-labelledby. RadioField adds the label and description for you.',
    'RadioGroup only groups; Figma draws no layout for a set of radios, so arrange the children yourself. Give the group a name whenever it sits in a form: without one a generated name is submitted.',
    'It is a native <input type="radio">: value, required and form reset work as in plain HTML. The ref and native attributes go to the input, className to the circle.',
  ],
  figma: { page: 'Radio buttons', components: ['Radio'] },
  args: { size: 'md', 'aria-label': 'Monthly' },
  controls: {
    size: { type: 'radio', options: radioSizes },
    checked: {
      type: 'boolean',
      description: 'Controlled state. Leave it untouched and the radio keeps its own state when clicked.',
    },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
    'aria-label': { type: 'text', description: 'Accessible name, when there is no visible label.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop of a single radio, editable from the Controls panel.' },
    {
      name: 'Inactive',
      description: 'The resting state. Hovering tints the outline with the brand colour.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet label="Inactive" active={false} />,
    },
    {
      name: 'Active',
      description: 'The selected option: filled with the brand colour, with a dot.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet label="Active" active />,
    },
    {
      name: 'Sizes',
      description: 'sm 18px circle in a 20px frame, md 20px in 24px. The target is never under 24px.',
      controls: false,
      render: () => (
        <Row>
          {radioSizes.map((size) => (
            <Radio key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
          ))}
        </Row>
      ),
    },
    {
      name: 'Group',
      description:
        'RadioGroup makes the radios one choice and one tab stop: Tab reaches the selected radio, the arrow keys move the selection.',
      controls: false,
      render: () => (
        <RadioGroup aria-label="Plan" defaultValue="yearly">
          <Row>
            {plans.map(({ value, label }) => (
              <label key={value}>
                <Radio value={value} /> {label}
              </label>
            ))}
          </Row>
        </RadioGroup>
      ),
    },
    {
      name: 'Group sizes',
      description: 'The size of the group applies to every radio in it.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {radioSizes.map((size) => (
            <Labeled key={size} label={size}>
              <RadioGroup aria-label={`Plan, ${size}`} size={size} defaultValue="monthly">
                <Row>
                  {plans.map(({ value, label }) => (
                    <label key={value}>
                      <Radio value={value} /> {label}
                    </label>
                  ))}
                </Row>
              </RadioGroup>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Disabled group',
      description: 'A disabled group disables every radio; a single radio can be disabled on its own.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Whole group">
            <RadioGroup aria-label="Plan, disabled" defaultValue="yearly" disabled>
              <Row>
                {plans.map(({ value, label }) => (
                  <label key={value}>
                    <Radio value={value} /> {label}
                  </label>
                ))}
              </Row>
            </RadioGroup>
          </Labeled>
          <Labeled label="One option">
            <RadioGroup aria-label="Plan, one option disabled" defaultValue="monthly">
              <Row>
                {plans.map(({ value, label }) => (
                  <label key={value}>
                    <Radio value={value} disabled={value === 'yearly'} /> {label}
                  </label>
                ))}
              </Row>
            </RadioGroup>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Controlled group',
      description: 'value and onValueChange keep the selection in the parent; null clears it.',
      layout: 'padded',
      controls: false,
      render: () => <ControlledDemo />,
    },
    {
      name: 'In a form',
      description:
        'Required validation, the value submitted under the group name, and reset, handled by the browser.',
      layout: 'padded',
      controls: false,
      render: () => <FormDemo />,
    },
  ],
});
