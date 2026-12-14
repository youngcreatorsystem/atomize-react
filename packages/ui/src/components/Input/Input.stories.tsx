import type { CSSProperties, ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import { IconCalendar, IconCoin, IconInfo, IconLock, IconSearch, IconUser } from '../../icons';
import { Button } from '../Button';
import { HintLabel } from '../HintLabel';
import { InputLabel } from '../InputLabel';
import { Input, inputSizes, inputSurfaces, type InputProps } from './Input';

const token =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const column: CSSProperties = {
  display: 'grid',
  gap: 'var(--az-space-xl)',
  inlineSize: '100%',
  maxInlineSize: 360,
};

/** A column as wide as the fields Figma draws (360px), so sheets read like the kit. */
function Column({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ ...column, ...style }}>{children}</div>;
}

/** The surface a `dark` field is meant for. */
const panel: CSSProperties = {
  padding: 'var(--az-space-5xl)',
  borderRadius: 'var(--az-radius-component-xl)',
  background: 'var(--az-surface-s2)',
};

export default defineStories<InputProps>({
  title: 'Input',
  level: 'atoms',
  component: Input,
  description:
    'A single-line text field: the bare box, without label and hint. Five sizes and two surfaces, with optional icons, image, secondary text and an inner button.',
  usage: [
    'Input is the box alone. It always needs a name: an InputLabel tied with htmlFor and id, or aria-label when there is no visible label. For label, field and hint together use the field components built on top of it.',
    'Every native attribute (type, name, placeholder, required, autoComplete, readOnly…) and the ref go to the <input>; className goes to the box. Clicking anywhere on the box focuses the field.',
    'Validation is yours: set invalid when the value is wrong and explain it in a HintLabel linked with aria-describedby. Figma draws a danger state only; there is no success state.',
    'Use surface="dark" when the field sits on a darker surface, such as a card or a panel, so it keeps its contrast with the background.',
    'The button slot takes a Button and fits it to the field (tertiary, one size smaller). Disable it yourself when the field is disabled.',
  ],
  figma: { page: 'Input fields', components: ['Input_cell'] },
  args: {
    'aria-label': 'Field',
    size: 'md',
    surface: 'default',
    placeholder: 'Placeholder',
    secondaryText: '',
    invalid: false,
    disabled: false,
    readOnly: false,
  },
  controls: {
    size: { type: 'radio', options: inputSizes },
    surface: { type: 'radio', options: inputSurfaces },
    placeholder: { type: 'text', description: 'Native placeholder, shown while the field is empty.' },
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
      description: 'Figma Type=default: empty, with a placeholder, and filled.',
      controls: false,
      render: () => (
        <Column>
          <Input aria-label="Empty" />
          <Input aria-label="With placeholder" placeholder="Placeholder" />
          <Input aria-label="Filled" defaultValue="Primary" />
        </Column>
      ),
    },
    {
      name: 'With button',
      description:
        'Figma Type=default_with_button: a Button inside the box, fitted to the field (tertiary, one size smaller).',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {inputSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column style={{ maxInlineSize: 424 }}>
                <Input
                  aria-label={`Promo code, ${size}`}
                  size={size}
                  placeholder="Promo code"
                  button={<Button>Apply</Button>}
                />
              </Column>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Sizes',
      description:
        'xs 24px, sm 32px, md 40px, lg 48px, xl 56px. Paddings, radius, icons and type scale follow.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {inputSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <Input
                  aria-label={`Search, ${size}`}
                  size={size}
                  placeholder="Search"
                  leftIcon={<IconSearch />}
                />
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
              <Input aria-label="Empty" placeholder="Placeholder" leftIcon={<IconUser />} />
            </Column>
          </Labeled>
          <Labeled label="Filled">
            <Column>
              <Input aria-label="Filled" defaultValue="Ada Lovelace" leftIcon={<IconUser />} />
            </Column>
          </Labeled>
          <Labeled label="Invalid (danger)">
            <Column>
              <Input aria-label="Invalid" invalid defaultValue="ada@" leftIcon={<IconUser />} />
            </Column>
          </Labeled>
          <Labeled label="Disabled">
            <Column>
              <Input
                aria-label="Disabled, empty"
                disabled
                placeholder="Placeholder"
                leftIcon={<IconUser />}
              />
              <Input
                aria-label="Disabled, filled"
                disabled
                defaultValue="Ada Lovelace"
                imageSrc={token}
                secondaryText="Admin"
              />
            </Column>
          </Labeled>
          <Labeled label="Read-only">
            <Column>
              <Input aria-label="Read-only" readOnly defaultValue="Ada Lovelace" leftIcon={<IconUser />} />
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
          <Input aria-label="Empty" surface="dark" placeholder="Placeholder" leftIcon={<IconSearch />} />
          <Input aria-label="Filled" surface="dark" defaultValue="Primary" leftIcon={<IconSearch />} />
          <Input aria-label="Invalid" surface="dark" invalid defaultValue="Primary" />
          <Input aria-label="Disabled" surface="dark" disabled defaultValue="Primary" />
        </Column>
      ),
    },
    {
      name: 'Icons, image and secondary text',
      description: 'The optional parts around the value. Icons are decorative and sized by the field.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Left icon">
            <Column>
              <Input aria-label="Search" placeholder="Search" leftIcon={<IconSearch />} />
            </Column>
          </Labeled>
          <Labeled label="Right icon">
            <Column>
              <Input aria-label="Date" placeholder="DD/MM/YYYY" rightIcon={<IconCalendar />} />
            </Column>
          </Labeled>
          <Labeled label="Image">
            <Column>
              <Input aria-label="Recipient" defaultValue="Ada Lovelace" imageSrc={token} />
            </Column>
          </Labeled>
          <Labeled label="Secondary text">
            <Column>
              <Input aria-label="Amount" defaultValue="120" inputMode="decimal" secondaryText="USD" />
            </Column>
          </Labeled>
          <Labeled label="Everything">
            <Column style={{ maxInlineSize: 424 }}>
              <Input
                aria-label="Amount to send"
                defaultValue="0.25"
                inputMode="decimal"
                imageSrc={token}
                leftIcon={<IconCoin />}
                secondaryText="ETH"
                rightIcon={<IconInfo />}
                button={<Button>Max</Button>}
              />
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Native types',
      description: 'type, inputMode, autoComplete and the other native attributes go straight to the input.',
      controls: false,
      render: () => (
        <Column>
          <Input aria-label="Email" type="email" autoComplete="email" placeholder="you@example.com" />
          <Input
            aria-label="Password"
            type="password"
            autoComplete="current-password"
            placeholder="Password"
            leftIcon={<IconLock />}
          />
          <Input aria-label="Search" type="search" placeholder="Search" leftIcon={<IconSearch />} />
          <Input aria-label="Quantity" type="number" min={0} max={10} placeholder="0" />
        </Column>
      ),
    },
    {
      name: 'With label and hint',
      description:
        'The field named by an InputLabel (htmlFor and id) and described by a HintLabel (aria-describedby).',
      controls: false,
      render: () => (
        <Column style={{ gap: 'var(--az-space-7xl)' }}>
          <div style={{ display: 'grid', gap: 'var(--az-space-xs)' }}>
            <InputLabel htmlFor="input-story-email">Email</InputLabel>
            <Input
              id="input-story-email"
              type="email"
              placeholder="you@example.com"
              aria-describedby="input-story-email-hint"
            />
            <HintLabel id="input-story-email-hint">We only use it to sign you in</HintLabel>
          </div>
          <div style={{ display: 'grid', gap: 'var(--az-space-xs)' }}>
            <InputLabel htmlFor="input-story-user" supportText="(required)">
              Username
            </InputLabel>
            <Input
              id="input-story-user"
              required
              invalid
              defaultValue="ada lovelace"
              aria-describedby="input-story-user-error"
            />
            <HintLabel id="input-story-user-error" tone="danger">
              Use letters, numbers and dashes only
            </HintLabel>
          </div>
        </Column>
      ),
    },
  ],
});
