import { useState } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { Button } from '../Button';
import { Toggle, toggleSizes, type ToggleProps } from './Toggle';

/** One state in every size, enabled and disabled. */
function StateSheet({ label, on }: { label: string; on: boolean }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {toggleSizes.map((size) => (
            <Toggle key={size} size={size} defaultChecked={on} aria-label={`${label}, ${size}`} />
          ))}
        </Row>
      </Labeled>
      <Labeled label="Disabled">
        <Row>
          {toggleSizes.map((size) => (
            <Toggle
              key={size}
              size={size}
              defaultChecked={on}
              disabled
              aria-label={`${label}, ${size}, disabled`}
            />
          ))}
        </Row>
      </Labeled>
    </Stack>
  );
}

/** A controlled switch whose state is shown next to it. */
function ControlledDemo() {
  const [on, setOn] = useState(true);
  return (
    <label>
      <Toggle checked={on} onCheckedChange={setOn} /> Notifications are {on ? 'on' : 'off'}
    </label>
  );
}

/** Native form participation: submitted values and reset. */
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
          <Toggle name="autosave" defaultChecked /> Autosave
        </label>
        <label>
          <Toggle name="sync" value="wifi" /> Sync on Wi-Fi only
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

export default defineStories<ToggleProps>({
  title: 'Toggle',
  level: 'atoms',
  component: Toggle,
  description:
    'A switch for a setting that is on or off, in four sizes. The bare control, without a label of its own.',
  usage: [
    'Use a toggle for a setting that takes effect as soon as it is flipped. For an option that is confirmed with a form use Checkbox; for one choice among several use Radio.',
    'It always needs a name that says what it controls, not its state: wrap it in a <label>, point a <label htmlFor> at its id, or pass aria-label / aria-labelledby. ToggleField adds the label and description for you.',
    'The mobile size is the one Figma draws for touch screens. Pick it yourself where it applies: the component does not switch size with the viewport.',
    'It is a native <input type="checkbox" role="switch">: name, value, required and form reset work as in plain HTML. The ref and native attributes go to the input, className to the switch.',
  ],
  figma: { page: 'Toggle', components: ['Toggle'] },
  args: { size: 'md', 'aria-label': 'Notifications' },
  controls: {
    size: { type: 'radio', options: toggleSizes },
    checked: {
      type: 'boolean',
      description: 'Controlled state. Leave it untouched and the toggle keeps its own state when clicked.',
    },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
    'aria-label': { type: 'text', description: 'Accessible name, when there is no visible label.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Off',
      description:
        'The resting state: a neutral track with the thumb at the start. Disabled, the thumb shows a dash.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet label="Off" on={false} />,
    },
    {
      name: 'On',
      description: 'The track takes the brand colour and the thumb, now at the end, shows a check.',
      layout: 'padded',
      controls: false,
      render: () => <StateSheet label="On" on />,
    },
    {
      name: 'Sizes',
      description: 'sm 40×28px, md 48×28px, lg 56×32px and mobile 64×40px, frame included.',
      controls: false,
      render: () => (
        <Row>
          {toggleSizes.map((size) => (
            <Toggle key={size} size={size} defaultChecked aria-label={`Size ${size}`} />
          ))}
        </Row>
      ),
    },
    {
      name: 'With a label',
      description: 'A wrapping <label> names the switch and makes the text clickable.',
      controls: false,
      render: () => (
        <label>
          <Toggle defaultChecked /> Dark mode
        </label>
      ),
    },
    {
      name: 'Controlled',
      description: 'checked and onCheckedChange keep the state in the parent.',
      controls: false,
      render: () => <ControlledDemo />,
    },
    {
      name: 'In a form',
      description: 'Submitted name and value, and reset, handled by the browser.',
      layout: 'padded',
      controls: false,
      render: () => <FormDemo />,
    },
  ],
});
