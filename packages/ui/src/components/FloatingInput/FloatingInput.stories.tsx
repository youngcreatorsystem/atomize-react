import type { CSSProperties, ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import { IconInfo, IconSearch, IconUser } from '../../icons';
import { Button } from '../Button';
import { HintLabel } from '../HintLabel';
import {
  FloatingInput,
  floatingInputSizes,
  floatingInputSurfaces,
  type FloatingInputProps,
} from './FloatingInput';

const token =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const column: CSSProperties = {
  display: 'grid',
  gap: 'var(--az-space-xl)',
  inlineSize: '100%',
  maxInlineSize: 424,
};

/** A column as wide as the fields Figma draws (424px), so sheets read like the kit. */
function Column({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ ...column, ...style }}>{children}</div>;
}

/** The surface a `dark` field is meant for. */
const panel: CSSProperties = {
  padding: 'var(--az-space-5xl)',
  borderRadius: 'var(--az-radius-component-xl)',
  background: 'var(--az-surface-s2)',
};

export default defineStories<FloatingInputProps>({
  title: 'FloatingInput',
  level: 'atoms',
  component: FloatingInput,
  description:
    'A single-line text field with its label inside the box: the label rests in place of the value and floats above it on focus or when filled. Two sizes and two surfaces, with optional icons, image, secondary text and an inner button.',
  usage: [
    'Use it where a label above the field would cost too much room: sign-in cards, compact panels, hero forms. In long forms prefer Input with an InputLabel, which is easier to scan.',
    'The label is required and is a real <label> tied to the input, so the field needs no other name. Keep it short: it is cut with an ellipsis when it does not fit.',
    'A placeholder only shows once the label has floated, that is while the field has focus and is empty. Do not rely on it for instructions; use a HintLabel linked with aria-describedby.',
    'Every native attribute and the ref go to the <input>; className goes to the box. Set invalid when the value is wrong: Figma draws a danger state only, there is no success state.',
    'Figma marks focus with a darker fill alone, without a focus ring.',
  ],
  figma: { page: 'Input fields', components: ['Input_cell_special'] },
  args: {
    label: 'Label',
    labelSupportText: '',
    size: 'md',
    surface: 'default',
    placeholder: '',
    secondaryText: '',
    invalid: false,
    disabled: false,
    readOnly: false,
  },
  controls: {
    label: { type: 'text', description: 'The name of the field, shown inside the box.' },
    labelSupportText: { type: 'text' },
    size: { type: 'radio', options: floatingInputSizes },
    surface: { type: 'radio', options: floatingInputSurfaces },
    placeholder: { type: 'text', description: 'Shown while the field has focus and is empty.' },
    defaultValue: { type: 'text', description: 'Initial value (uncontrolled).' },
    secondaryText: { type: 'text' },
    leftIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    imageSrc: { type: 'text' },
    invalid: { type: 'boolean' },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
    readOnly: { type: 'boolean', description: 'Native read-only state.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Default',
      description:
        'Figma Type=default. Resting: the label sits in place of the value. Focused or filled: it floats above it.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Resting (empty)">
            <Column>
              <FloatingInput label="Email" type="email" />
            </Column>
          </Labeled>
          <Labeled label="Floated (filled)">
            <Column>
              <FloatingInput label="Email" type="email" defaultValue="ada@example.com" />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'With button',
      description:
        'Figma Type=default_with_button: a Button inside the pill, fitted to the field (tertiary, same size name, fully rounded).',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {floatingInputSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <FloatingInput label="Email" type="email" size={size} button={<Button>Subscribe</Button>} />
                <FloatingInput
                  label="Email"
                  type="email"
                  size={size}
                  defaultValue="ada@example.com"
                  button={<Button>Subscribe</Button>}
                />
              </Column>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Sizes',
      description: 'md 56px and lg 64px. Type scale, icons and image follow.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {floatingInputSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <FloatingInput label="Search" size={size} leftIcon={<IconSearch />} />
                <FloatingInput label="Search" size={size} leftIcon={<IconSearch />} defaultValue="Atomize" />
              </Column>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'States',
      description:
        'Empty, filled, invalid, disabled and read-only. Hover and focus come from the browser: force them from the State menu.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Empty (default)">
            <Column>
              <FloatingInput label="Full name" leftIcon={<IconUser />} />
            </Column>
          </Labeled>
          <Labeled label="Filled">
            <Column>
              <FloatingInput label="Full name" leftIcon={<IconUser />} defaultValue="Ada Lovelace" />
            </Column>
          </Labeled>
          <Labeled label="Invalid (danger)">
            <Column>
              <FloatingInput label="Full name" leftIcon={<IconUser />} invalid required />
              <FloatingInput label="Email" leftIcon={<IconUser />} invalid defaultValue="ada@" />
            </Column>
          </Labeled>
          <Labeled label="Disabled">
            <Column>
              <FloatingInput label="Full name" leftIcon={<IconUser />} disabled />
              <FloatingInput
                label="Full name"
                imageSrc={token}
                disabled
                defaultValue="Ada Lovelace"
                secondaryText="Admin"
              />
            </Column>
          </Labeled>
          <Labeled label="Read-only">
            <Column>
              <FloatingInput label="Full name" leftIcon={<IconUser />} readOnly defaultValue="Ada Lovelace" />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Dark surface',
      description:
        'surface="dark" is the fill for a field that sits on a darker surface (Figma "*_dark" states).',
      controls: false,
      render: () => (
        <Column style={panel}>
          <FloatingInput label="Email" surface="dark" />
          <FloatingInput label="Email" surface="dark" defaultValue="ada@example.com" />
        </Column>
      ),
    },
    {
      name: 'Icons, image and secondary text',
      description:
        'The optional parts around the label and the value. The secondary text belongs to the value, so it shows once the label has floated.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Label support text">
            <Column>
              <FloatingInput label="Phone" labelSupportText="(optional)" type="tel" />
              <FloatingInput
                label="Phone"
                labelSupportText="(optional)"
                type="tel"
                defaultValue="+39 02 1234 5678"
              />
            </Column>
          </Labeled>
          <Labeled label="Left and right icon">
            <Column>
              <FloatingInput label="Search" leftIcon={<IconSearch />} rightIcon={<IconInfo />} />
            </Column>
          </Labeled>
          <Labeled label="Image and secondary text">
            <Column>
              <FloatingInput
                label="Amount"
                imageSrc={token}
                inputMode="decimal"
                defaultValue="0.25"
                secondaryText="ETH"
              />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'With hint',
      description:
        'A HintLabel linked with aria-describedby. Under a pill Figma insets the hint by 12px on each side.',
      controls: false,
      render: () => (
        <Column style={{ gap: 'var(--az-space-xs)' }}>
          <FloatingInput
            label="Email"
            type="email"
            invalid
            defaultValue="ada@"
            aria-describedby="floating-input-story-error"
          />
          <div style={{ paddingInline: 'var(--az-space-lg)' }}>
            <HintLabel id="floating-input-story-error" tone="danger">
              Enter a valid email address
            </HintLabel>
          </div>
        </Column>
      ),
    },
  ],
});
