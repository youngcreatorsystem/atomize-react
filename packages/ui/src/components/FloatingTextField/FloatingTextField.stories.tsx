import { useState, type CSSProperties, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { IconInfo, IconLock, IconSearch, IconUser } from '../../icons';
import { Button } from '../Button';
import { hintLabelSizes } from '../HintLabel';
import {
  FloatingTextField,
  floatingTextFieldSizes,
  floatingTextFieldSurfaces,
  type FloatingTextFieldProps,
} from './FloatingTextField';

/** The width Figma draws the field at. */
const figmaWidth: CSSProperties = { inlineSize: 360, maxInlineSize: '100%' };

const column: CSSProperties = {
  display: 'grid',
  gap: 'var(--az-space-5xl)',
  inlineSize: '100%',
  maxInlineSize: 360,
};

/** A column as wide as the field Figma draws (360px), so sheets read like the kit. */
function Column({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ ...column, ...style }}>{children}</div>;
}

/** The surface a `dark` field is meant for. */
const panel: CSSProperties = {
  padding: 'var(--az-space-5xl)',
  borderRadius: 'var(--az-radius-component-xl)',
  background: 'var(--az-surface-s2)',
};

/** A sign-in card validated on submit; the errors clear while the user fixes them. */
function SignInDemo() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [checked, setChecked] = useState(false);
  const emailError =
    checked && !/^\S+@\S+\.\S+$/.test(email) ? 'Enter the email address of your account.' : undefined;
  const passwordError = checked && password.length < 8 ? 'Use at least 8 characters.' : undefined;
  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        setChecked(true);
      }}
      onReset={() => {
        setEmail('');
        setPassword('');
        setChecked(false);
      }}
    >
      <Column>
        <FloatingTextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          leftIcon={<IconUser />}
          value={email}
          onValueChange={setEmail}
          error={emailError}
        />
        <FloatingTextField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          leftIcon={<IconLock />}
          value={password}
          onValueChange={setPassword}
          hint="At least 8 characters."
          error={passwordError}
        />
        <Row>
          <Button type="submit" size="sm">
            Sign in
          </Button>
          <Button type="reset" size="sm" variant="secondary">
            Reset
          </Button>
        </Row>
      </Column>
    </form>
  );
}

export default defineStories<FloatingTextFieldProps>({
  title: 'FloatingTextField',
  level: 'molecules',
  component: FloatingTextField,
  description:
    'A single-line text field with its label inside the box: a FloatingInput with a hint or an error below, wired together.',
  usage: [
    'Use it where a label above the field would cost too much room: sign-in cards, compact panels, hero forms. In long forms prefer TextField, which is easier to scan.',
    'It is the FloatingInput atom plus the wiring it needs: the hint and the error are tied to the control as its description, and the ids are generated for you. The label is required and lives inside the box.',
    'Validation is yours: pass error with what is wrong and how to fix it. It takes the place of the hint, paints the danger state, sets aria-invalid and is announced when it appears.',
    'Every prop of FloatingInput works here (label, labelSupportText, size, surface, icons, secondary text, button, value / defaultValue / onValueChange and the native attributes) and goes to the <input>, with the ref. className and style go to the field, which fills the width of its container.',
    'The hint starts 12px in, as Figma draws it, so its text clears the round end of the box. Figma draws no textarea version of this field.',
  ],
  figma: { page: 'Input fields', components: ['Input_field_special'] },
  args: {
    label: 'Label',
    labelSupportText: '',
    hint: 'Hint',
    hintSupportText: '',
    error: '',
    size: 'md',
    surface: 'default',
    hintSize: 'md',
    disabled: false,
    style: figmaWidth,
  },
  controls: {
    label: { type: 'text', description: 'The name of the field, inside the box.' },
    labelSupportText: { type: 'text' },
    hint: { type: 'text' },
    hintSupportText: { type: 'text' },
    hintIcon: { type: 'icon' },
    error: { type: 'text', description: 'Replaces the hint and makes the field invalid.' },
    defaultValue: { type: 'text', description: 'Initial value (uncontrolled).' },
    size: { type: 'radio', options: floatingTextFieldSizes },
    surface: { type: 'radio', options: floatingTextFieldSurfaces },
    hintSize: { type: 'radio', options: hintLabelSizes },
    leftIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    secondaryText: { type: 'text' },
    disabled: { type: 'boolean', description: 'Native disabled state; the hint is dimmed too.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Default',
      description:
        'Figma State=default: the label rests inside the empty box, with the hint below. Hover and focus (Figma "hover" and "active") come from the browser: force them from the State menu.',
      controls: false,
      render: () => (
        <Column>
          <FloatingTextField label="Label" hint="Hint" />
        </Column>
      ),
    },
    {
      name: 'Filled',
      description: 'Figma State=filled: the label floats above the value.',
      controls: false,
      render: () => (
        <Column>
          <FloatingTextField label="Label" defaultValue="Primary" hint="Hint" />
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
        <Column style={{ ...panel, maxInlineSize: 400 }}>
          <FloatingTextField surface="dark" label="Label" hint="Hint" />
          <FloatingTextField surface="dark" label="Label" defaultValue="Primary" hint="Hint" />
        </Column>
      ),
    },
    {
      name: 'Danger',
      description:
        'Figma State=danger: error takes the place of the hint, the box takes the danger fill and the input is marked invalid.',
      controls: false,
      render: () => (
        <Column>
          <FloatingTextField
            label="Email"
            defaultValue="ada@example"
            hint="We only use it to sign you in."
            error="That does not look like an email address."
          />
          <FloatingTextField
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
      description: 'Figma State=disabled: the input is disabled and the hint is dimmed with it.',
      controls: false,
      render: () => (
        <Column>
          <FloatingTextField label="Label" hint="Hint" disabled />
          <FloatingTextField label="Label" defaultValue="Primary" hint="Hint" disabled />
        </Column>
      ),
    },
    {
      name: 'Sizes',
      description:
        'The two sizes of FloatingInput. Figma draws the field at md only; the hint stays md unless hintSize says otherwise.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {floatingTextFieldSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <FloatingTextField size={size} label="Label" hint="Hint" />
              </Column>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Hint options',
      description:
        'The hint is optional (Figma Input_hint) and takes the support text and icon of HintLabel.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Without hint">
            <Column>
              <FloatingTextField label="Label" />
            </Column>
          </Labeled>
          <Labeled label="Support text and icon">
            <Column>
              <FloatingTextField
                label="Display name"
                labelSupportText="(optional)"
                hint="Shown on your profile."
                hintSupportText="0/40"
                hintIcon={<IconInfo />}
              />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Input slots',
      description: 'Icons, secondary text and the inner button of FloatingInput pass straight through.',
      controls: false,
      render: () => (
        <Column style={{ maxInlineSize: 424 }}>
          <FloatingTextField label="Search" leftIcon={<IconSearch />} hint="Projects, people and files." />
          <FloatingTextField label="Amount" inputMode="decimal" defaultValue="120.00" secondaryText="USD" />
          <FloatingTextField label="Promo code" button={<Button>Apply</Button>} hint="One code per order." />
        </Column>
      ),
    },
    {
      name: 'Sign in',
      description:
        'Two controlled fields validated on submit. Each error replaces the hint and is announced when it appears.',
      layout: 'padded',
      controls: false,
      render: () => <SignInDemo />,
    },
  ],
});
