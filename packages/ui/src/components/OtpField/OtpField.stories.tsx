import { useState, type CSSProperties, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Button } from '../Button';
import { hintLabelSizes } from '../HintLabel';
import { inputLabelSizes } from '../InputLabel';
import { OtpField, otpFieldSizes, otpFieldSurfaces, type OtpFieldProps, type OtpFieldSize } from './OtpField';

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

const sizeNotes: Record<OtpFieldSize, string> = {
  md: 'Figma State=digit: 60px cells 8px apart, md label and hint 4px from the code.',
  lg: 'Figma State=digit_lg: 88px cells 10px apart, lg label and md hint 8px from the code.',
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const sizeStories: Story<OtpFieldProps>[] = otpFieldSizes.map((size) => ({
  name: title(size),
  description: sizeNotes[size],
  controls: false,
  render: () => (
    <Column>
      <OtpField size={size} label="Label" hint="Hint" />
      <OtpField size={size} label="Label" hint="Hint" defaultValue="482" />
    </Column>
  ),
}));

const expected = '123456';

/** Checks the code as soon as it is complete, and clears the error when it changes. */
function VerifyDemo() {
  const [code, setCode] = useState('');
  const [status, setStatus] = useState<'idle' | 'wrong' | 'right'>('idle');
  return (
    <Column>
      <OtpField
        label="Verification code"
        hint={status === 'right' ? 'Verified.' : `Enter ${expected} to pass, anything else to fail.`}
        error={status === 'wrong' ? 'That code is not valid. Try again.' : undefined}
        value={code}
        onValueChange={(value) => {
          setCode(value);
          setStatus('idle');
        }}
        onComplete={(value) => setStatus(value === expected ? 'right' : 'wrong')}
      />
      <Row>
        <output>{code ? `Value: ${code}` : 'Nothing entered.'}</output>
        <Button
          size="xs"
          variant="secondary"
          onClick={() => {
            setCode('');
            setStatus('idle');
          }}
        >
          Clear
        </Button>
      </Row>
    </Column>
  );
}

/** Native form participation: one submitted value, required cells and reset. */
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
      <Column>
        <OtpField name="otp" required label="Verification code" hint="The six digits we sent you." />
        <Row>
          <Button type="submit" size="sm">
            Verify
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

export default defineStories<OtpFieldProps>({
  title: 'OtpField',
  level: 'molecules',
  component: OtpField,
  description:
    'A one-time code or PIN: a row of DigitInput cells that behave as one field, with a label above and a hint or an error below.',
  usage: [
    'Use it for short numeric codes the user copies from somewhere else: SMS or e-mail verification, authenticator apps, PINs. It takes digits only.',
    'The value is one string (value / defaultValue / onValueChange); onComplete fires when the last digit is entered, which is the moment to verify. With name the code is submitted as a single value by a native form.',
    'Typing moves to the next cell, Backspace goes back and removes, the arrow keys, Home and End move between cells, and a pasted or auto-filled code is spread over the cells. The digits are always packed from the first cell, so the code is a single tab stop that resumes at the first empty cell.',
    'The cells are a group named by the label; each cell is named by its position ("Digit 2 of 6"). Pass cellLabel to translate that. Without a visible label, pass aria-label.',
    'Pass error with what is wrong: it takes the place of the hint, paints every cell in the danger state and is announced when it appears.',
    'The cells share the width of the field equally, as in Figma: give the field the width the code should take. The dash in the middle is decorative; separator={false} removes it.',
  ],
  figma: { page: 'Input fields', components: ['Input_field', 'Digit_input'] },
  args: {
    label: 'Label',
    labelSupportText: '',
    hint: 'Hint',
    hintSupportText: '',
    error: '',
    length: 6,
    size: 'md',
    surface: 'default',
    separator: true,
    disabled: false,
    style: figmaWidth,
  },
  controls: {
    label: { type: 'text', description: 'The name of the code.' },
    labelSupportText: { type: 'text' },
    labelIcon: { type: 'icon' },
    hint: { type: 'text' },
    hintSupportText: { type: 'text' },
    hintIcon: { type: 'icon' },
    error: { type: 'text', description: 'Replaces the hint and makes the code invalid.' },
    length: { type: 'number', min: 1, max: 8, step: 1 },
    size: { type: 'radio', options: otpFieldSizes },
    surface: { type: 'radio', options: otpFieldSurfaces },
    separator: { type: 'boolean' },
    labelSize: { type: 'radio', options: inputLabelSizes },
    hintSize: { type: 'radio', options: hintLabelSizes },
    disabled: { type: 'boolean', description: 'Disables every cell; label and hint are dimmed too.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...sizeStories,
    {
      name: 'States',
      description:
        'Empty, partly filled, complete, invalid and disabled. Hover and focus come from the browser: force them from the State menu.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Empty">
            <Column>
              <OtpField label="Label" hint="Hint" />
            </Column>
          </Labeled>
          <Labeled label="Partly filled">
            <Column>
              <OtpField label="Label" hint="Hint" defaultValue="482" />
            </Column>
          </Labeled>
          <Labeled label="Complete">
            <Column>
              <OtpField label="Label" hint="Hint" defaultValue="482915" />
            </Column>
          </Labeled>
          <Labeled label="Error">
            <Column>
              <OtpField label="Label" hint="Hint" defaultValue="482915" error="That code is not valid." />
            </Column>
          </Labeled>
          <Labeled label="Disabled">
            <Column>
              <OtpField label="Label" hint="Hint" defaultValue="482" disabled />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Dark surface',
      description: 'surface="dark" keeps the contrast of cells placed on a darker surface.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Column style={{ ...panel, maxInlineSize: 360 }}>
          <OtpField surface="dark" label="Label" hint="Hint" />
          <OtpField surface="dark" label="Label" hint="Hint" defaultValue="482" />
        </Column>
      ),
    },
    {
      name: 'Separator',
      description:
        'Figma "Separator": the dash that splits the code in two. It is shown by default and hidden from assistive technology.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="With separator">
            <Column>
              <OtpField label="Label" />
            </Column>
          </Labeled>
          <Labeled label="Without">
            <Column>
              <OtpField label="Label" separator={false} />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Length',
      description:
        'length sets the number of cells; six is what Figma draws. The cells share the width of the field.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="4 digits">
            <Column style={{ maxInlineSize: 216 }}>
              <OtpField label="PIN" length={4} separator={false} />
            </Column>
          </Labeled>
          <Labeled label="6 digits">
            <Column>
              <OtpField label="Verification code" />
            </Column>
          </Labeled>
          <Labeled label="8 digits">
            <Column style={{ maxInlineSize: 424 }}>
              <OtpField label="Recovery code" length={8} />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Label and hint',
      description:
        'Both are optional and take the support text of the atoms. Without a label, pass aria-label.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Label only">
            <Column>
              <OtpField label="Label" />
            </Column>
          </Labeled>
          <Labeled label="No visible label (aria-label)">
            <Column>
              <OtpField aria-label="Verification code" hint="Hint" />
            </Column>
          </Labeled>
          <Labeled label="Support text">
            <Column>
              <OtpField
                label="Verification code"
                labelSupportText="(6 digits)"
                hint="Did not get it?"
                hintSupportText="Resend in 30s"
              />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Translated',
      description: 'cellLabel names each cell for assistive technology; replace it to translate it.',
      controls: false,
      render: () => (
        <Column>
          <OtpField
            label="Codice di verifica"
            hint="Le sei cifre che ti abbiamo inviato."
            cellLabel={(index, length) => `Cifra ${index} di ${length}`}
          />
        </Column>
      ),
    },
    {
      name: 'Verify on complete',
      description:
        'A controlled code checked in onComplete. A wrong code shows the error, which is announced and clears on the next change.',
      layout: 'padded',
      controls: false,
      render: () => <VerifyDemo />,
    },
    {
      name: 'In a form',
      description:
        'Native participation: the code is submitted as one value under name, every cell is required, reset clears it.',
      layout: 'padded',
      controls: false,
      render: () => <FormDemo />,
    },
  ],
});
