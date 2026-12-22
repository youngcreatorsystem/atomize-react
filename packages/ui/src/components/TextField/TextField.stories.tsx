import { useState, type CSSProperties, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { IconInfo, IconLock, IconSearch, IconUser } from '../../icons';
import { Button } from '../Button';
import { hintLabelSizes } from '../HintLabel';
import { inputLabelSizes } from '../InputLabel';
import { TextField, textFieldSizes, textFieldSurfaces, type TextFieldProps } from './TextField';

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

/**
 * Every state side by side, so they can be told apart at a glance. Hover and
 * focus are forced by the explorer through `data-pseudo` (see the State menu).
 */
const states: { name: string; note: string; pseudo?: string; props: Partial<TextFieldProps> }[] = [
  {
    name: 'Rest',
    note: 'Carta fill, no border. The value is full ink.',
    props: { placeholder: 'you@example.com' },
  },
  {
    name: 'Filled',
    note: 'Same as rest: the value carries it.',
    props: { defaultValue: 'ada@piccolimondi.it' },
  },
  { name: 'Hover', note: 'A touch darker.', pseudo: 'hover', props: { placeholder: 'you@example.com' } },
  {
    name: 'Focus',
    note: 'White fill, ink border, soft halo.',
    pseudo: 'focus-visible',
    props: { defaultValue: 'ada@piccolimondi' },
  },
  {
    name: 'Error',
    note: 'After leaving the field: coral border, the message says how to fix it.',
    props: { defaultValue: 'ada@', error: 'Add the domain, e.g. @gmail.com.' },
  },
  {
    name: 'Error, correcting',
    note: 'Back in the field: the halo turns coral, the check runs as you type.',
    pseudo: 'focus-visible',
    props: { defaultValue: 'ada@gm', error: 'Add the domain, e.g. @gmail.com.' },
  },
  {
    name: 'Read only',
    note: 'No fill, a quiet border: it can be copied, not changed.',
    props: { defaultValue: 'ada@piccolimondi.it', readOnly: true },
  },
  {
    name: 'Disabled',
    note: 'Greyed out, label and hint too.',
    props: { defaultValue: 'ada@piccolimondi.it', disabled: true },
  },
];

function StateMatrix() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(17rem, 1fr))',
        gap: 'var(--az-space-6xl) var(--az-space-5xl)',
        inlineSize: '100%',
      }}
    >
      {states.map((state) => (
        <figure
          key={state.name}
          style={{ margin: 0, display: 'grid', gap: 'var(--az-space-md)', alignContent: 'start' }}
        >
          <div data-pseudo={state.pseudo}>
            <TextField label="Email" hint="We only use it to sign you in." {...state.props} />
          </div>
          <figcaption style={{ font: 'var(--az-type-caption-2-normal)', color: 'var(--az-text-low-em)' }}>
            <strong style={{ font: 'var(--az-type-caption-2-semibold)', color: 'var(--az-text-high-em)' }}>
              {state.name}
            </strong>{' '}
            · {state.note}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Validates on blur and on submit, and clears the error while the user fixes it. */
function ValidationDemo() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string>();
  const [submitted, setSubmitted] = useState('Nothing submitted yet.');
  const validate = (value: string) =>
    value === ''
      ? 'Enter your email address.'
      : /^\S+@\S+\.\S+$/.test(value)
        ? undefined
        : 'That does not look like an email address.';
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const problem = validate(email);
        setError(problem);
        if (!problem) setSubmitted(`email=${email}`);
      }}
      onReset={() => {
        setEmail('');
        setError(undefined);
        setSubmitted('Nothing submitted yet.');
      }}
    >
      <Column>
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          hint="We only use it to sign you in."
          error={error}
          value={email}
          onValueChange={(value) => {
            setEmail(value);
            if (error) setError(validate(value));
          }}
          onBlur={() => setError(validate(email))}
        />
        <Row>
          <Button type="submit" size="sm">
            Submit
          </Button>
          <Button type="reset" size="sm" variant="secondary">
            Reset
          </Button>
        </Row>
        <output>{submitted}</output>
      </Column>
    </form>
  );
}

export default defineStories<TextFieldProps>({
  title: 'TextField',
  level: 'molecules',
  component: TextField,
  description:
    'A single-line text field: an Input with its label above and a hint or an error below, wired together.',
  usage: [
    'Use it for any single-line text a form asks for. It is the Input atom plus the wiring an input needs: the label is tied to the control, the hint and the error are its description, and the ids are generated for you.',
    'Give every field a label. When the design has no visible one, leave label out and pass aria-label.',
    'Validation is yours: pass error with what is wrong and how to fix it. It takes the place of the hint, paints the danger state, sets aria-invalid and is announced when it appears. Figma draws no success state.',
    'Every prop of Input works here (size, surface, icons, secondary text, button, value / defaultValue / onValueChange and the native attributes) and goes to the <input>, with the ref. className and style go to the field, which fills the width of its container.',
    'Figma draws the label and the hint at md whatever the size of the input. labelSize and hintSize change them when a small or large field needs it.',
  ],
  figma: { page: 'Input fields', components: ['Input_field'] },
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
    size: { type: 'radio', options: textFieldSizes },
    surface: { type: 'radio', options: textFieldSurfaces },
    labelSize: { type: 'radio', options: inputLabelSizes },
    hintSize: { type: 'radio', options: hintLabelSizes },
    leftIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    secondaryText: { type: 'text' },
    disabled: { type: 'boolean', description: 'Native disabled state; label and hint are dimmed too.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'All states',
      description:
        'Every state of a field side by side. Autofill is not shown: the browser cannot be made to autofill, and the kit draws it the same as Filled.',
      layout: 'padded',
      controls: false,
      render: () => <StateMatrix />,
    },
    {
      name: 'Default',
      description:
        'Figma State=default: label, empty input with a placeholder, hint. Hover and focus (Figma "hover" and "active") come from the browser: force them from the State menu.',
      controls: false,
      render: () => (
        <Column>
          <TextField label="Label" placeholder="Placeholder" hint="Hint" />
        </Column>
      ),
    },
    {
      name: 'Filled',
      description: 'Figma State=filled: the value takes the stronger text colour.',
      controls: false,
      render: () => (
        <Column>
          <TextField label="Label" defaultValue="Primary" hint="Hint" />
        </Column>
      ),
    },
    {
      name: 'Dark surface',
      description:
        'Figma State=default_dark and filled_dark: surface="dark" keeps the contrast of a field placed on a darker surface.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Column style={{ ...panel, maxInlineSize: 360 }}>
          <TextField surface="dark" label="Label" placeholder="Placeholder" hint="Hint" />
          <TextField surface="dark" label="Label" defaultValue="Primary" hint="Hint" />
        </Column>
      ),
    },
    {
      name: 'Danger',
      description:
        'Figma State=danger: error takes the place of the hint, the input shows the danger ring and is marked invalid.',
      controls: false,
      render: () => (
        <Column>
          <TextField
            label="Email"
            defaultValue="ada@example"
            hint="We only use it to sign you in."
            error="That does not look like an email address."
          />
          <TextField
            label="Username"
            leftIcon={<IconUser />}
            defaultValue="ada lovelace"
            error="Use letters, numbers and dashes only."
            hintIcon={<IconInfo />}
          />
        </Column>
      ),
    },
    {
      name: 'Disabled',
      description: 'Figma State=disabled: the input is disabled, and label and hint are dimmed with it.',
      controls: false,
      render: () => (
        <Column>
          <TextField label="Label" placeholder="Placeholder" hint="Hint" disabled />
          <TextField
            label="Label"
            labelSupportText="(optional)"
            defaultValue="Primary"
            hint="Hint"
            disabled
          />
        </Column>
      ),
    },
    {
      name: 'Label and hint',
      description:
        'Both are optional (Figma Input_label and Input_hint) and take the support text and icon of the atoms.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Label and hint">
            <Column>
              <TextField label="Label" placeholder="Placeholder" hint="Hint" />
            </Column>
          </Labeled>
          <Labeled label="Label only">
            <Column>
              <TextField label="Label" placeholder="Placeholder" />
            </Column>
          </Labeled>
          <Labeled label="Hint only (named with aria-label)">
            <Column>
              <TextField aria-label="Search" leftIcon={<IconSearch />} placeholder="Search" hint="Hint" />
            </Column>
          </Labeled>
          <Labeled label="Support text and icons">
            <Column>
              <TextField
                label="Bio"
                labelSupportText="(optional)"
                labelIcon={<IconInfo />}
                placeholder="A few words about you"
                hint="Shown on your profile."
                hintSupportText="0/80"
                hintIcon={<IconInfo />}
              />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Sizes',
      description:
        'The five sizes of Input. Figma draws the field at md only, so label and hint stay md unless labelSize and hintSize say otherwise.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {textFieldSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <TextField size={size} label="Label" placeholder="Placeholder" hint="Hint" />
              </Column>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Label and hint sizes',
      description: 'labelSize and hintSize pick the type scale of the two texts: sm, md or lg.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="xs input, sm label and hint">
            <Column>
              <TextField
                size="xs"
                labelSize="sm"
                hintSize="sm"
                label="Label"
                placeholder="Placeholder"
                hint="Hint"
              />
            </Column>
          </Labeled>
          <Labeled label="md input, md label and hint (Figma)">
            <Column>
              <TextField label="Label" placeholder="Placeholder" hint="Hint" />
            </Column>
          </Labeled>
          <Labeled label="xl input, lg label and hint">
            <Column>
              <TextField
                size="xl"
                labelSize="lg"
                hintSize="lg"
                label="Label"
                placeholder="Placeholder"
                hint="Hint"
              />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Input slots',
      description: 'Icons, secondary text and the inner button of Input pass straight through.',
      controls: false,
      render: () => (
        <Column style={{ maxInlineSize: 360 }}>
          <TextField label="Search" leftIcon={<IconSearch />} placeholder="Search projects" />
          <TextField
            label="Amount"
            inputMode="decimal"
            defaultValue="120.00"
            secondaryText="USD"
            hint="Minimum 10 USD."
          />
          <TextField
            label="Password"
            type="password"
            leftIcon={<IconLock />}
            defaultValue="correct horse"
            hint="At least 12 characters."
          />
          <TextField label="Promo code" placeholder="Promo code" button={<Button>Apply</Button>} />
        </Column>
      ),
    },
    {
      name: 'Validation',
      description:
        'A controlled field validated on blur and on submit. The error replaces the hint and is announced; the input keeps focus.',
      layout: 'padded',
      controls: false,
      render: () => <ValidationDemo />,
    },
  ],
});
