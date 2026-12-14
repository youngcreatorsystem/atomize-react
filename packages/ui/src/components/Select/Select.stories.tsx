import { useState, type CSSProperties, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconAll, IconFilter, IconInfo } from '../../icons';
import { Button } from '../Button';
import { Tag } from '../Tag';
import { Token } from '../Token';
import {
  Select,
  selectAligns,
  selectSides,
  selectSizes,
  selectVariants,
  type SelectProps,
  type SelectVariant,
} from './Select';

const logo =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><path d="M20 7l9 13-9 5-9-5z" fill="#fff"/><path d="M20 28l9-6-9 11-9-11z" fill="#fff" fill-opacity=".7"/></svg>',
  );

const column: CSSProperties = {
  display: 'grid',
  gap: 'var(--az-space-xl)',
  inlineSize: '100%',
  maxInlineSize: 259,
};

/** A column as wide as the select Figma draws (259px), so sheets read like the kit. */
function Column({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ ...column, ...style }}>{children}</div>;
}

/** The surface the `dark` variant is meant for. */
const panel: CSSProperties = {
  padding: 'var(--az-space-5xl)',
  borderRadius: 'var(--az-radius-component-xl)',
  background: 'var(--az-surface-s2)',
};

const networks = (
  <>
    <Select.Item value="ethereum">Ethereum</Select.Item>
    <Select.Item value="polygon">Polygon</Select.Item>
    <Select.Item value="arbitrum">Arbitrum</Select.Item>
    <Select.Item value="optimism">Optimism</Select.Item>
    <Select.Item value="base">Base</Select.Item>
  </>
);

const pageSizes = ['10', '25', '50', '100'].map((count) => (
  <Select.Item key={count} value={count}>
    {count}
  </Select.Item>
));

const countries = [
  'Argentina',
  'Australia',
  'Austria',
  'Belgium',
  'Brazil',
  'Canada',
  'Chile',
  'Denmark',
  'Finland',
  'France',
  'Germany',
  'Greece',
  'Iceland',
  'Ireland',
  'Italy',
  'Japan',
  'Mexico',
  'Netherlands',
  'Norway',
  'Portugal',
  'Spain',
  'Sweden',
  'Switzerland',
  'United Kingdom',
  'United States',
];

const variantNotes: Record<SelectVariant, string> = {
  default:
    'Figma State=default: the light fill with the gradient stroke and the resting shadow. Hover it for State=hover, focus it with the keyboard for State=active.',
  dark: 'Figma State=default_dark: the fill for a select placed on a darker surface, with a plain stroke and no shadow.',
  focus:
    'Figma State=focus: the quieter look the kit uses at rest in the pagination and in the browser window, with medium-emphasis text.',
  'primary-light': 'Figma State=primary_light: tinted with the primary colour, text and icons included.',
};

const variantStories: Story<SelectProps>[] = selectVariants.map((variant) => ({
  name: `Variant ${variant}`,
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => (
    <div style={variant === 'dark' ? panel : undefined}>
      <Stack>
        <Labeled label="Placeholder">
          <Column>
            <Select fullWidth variant={variant} aria-label="Network, empty" placeholder="Select option">
              {networks}
            </Select>
          </Column>
        </Labeled>
        <Labeled label="With a value, image and secondary text">
          <Column>
            <Select
              fullWidth
              variant={variant}
              aria-label="Network"
              defaultValue="ethereum"
              imageSrc={logo}
              secondaryText="ETH"
            >
              {networks}
            </Select>
          </Column>
        </Labeled>
        <Labeled label="Hugging its content">
          <Select variant={variant} aria-label="Rows per page" defaultValue="25" size="sm">
            {pageSizes}
          </Select>
        </Labeled>
      </Stack>
    </div>
  ),
}));

function Controlled() {
  const [value, setValue] = useState('polygon');
  return (
    <Stack>
      <Column>
        <Select fullWidth label="Network" value={value} onValueChange={setValue} hint={`Value: ${value}`}>
          {networks}
        </Select>
      </Column>
      <Row>
        <Button variant="secondary" size="sm" onClick={() => setValue('ethereum')}>
          Use Ethereum
        </Button>
        <Button variant="secondary" size="sm" onClick={() => setValue('base')}>
          Use Base
        </Button>
      </Row>
    </Stack>
  );
}

function InForm() {
  const [submitted, setSubmitted] = useState('Nothing submitted yet.');
  return (
    <form
      style={{ ...column, gap: 'var(--az-space-3xl)' }}
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(JSON.stringify(Object.fromEntries(new FormData(event.currentTarget))));
      }}
      onReset={() => setSubmitted('Nothing submitted yet.')}
    >
      <Select fullWidth name="network" label="Network" placeholder="Select option" required>
        {networks}
      </Select>
      <Row>
        <Button type="submit" size="sm">
          Submit
        </Button>
        <Button type="reset" variant="secondary" size="sm">
          Reset
        </Button>
      </Row>
      <output style={{ color: 'var(--az-text-med-em)', font: 'var(--az-type-caption-2-normal)' }}>
        {submitted}
      </output>
    </form>
  );
}

export default defineStories<SelectProps>({
  title: 'Select',
  level: 'molecules',
  component: Select,
  description:
    'A field that picks one option from a list: the kit’s dropdown box as the trigger, with optional label and hint, and a list of ListItem rows on the Menu surface.',
  usage: [
    'Use it to pick exactly one value out of a handful or more. For a list of actions use Menu; for two or three options that fit on screen, radios.',
    'Give it a name: the label prop, or aria-label / aria-labelledby when there is no visible label. The label is a native <label> tied to the trigger, and the list of options takes the same name.',
    'Options are Select.Item elements with a value. Their children are the name of the option, which is also what the trigger shows once it is selected; icons, descriptions and tags of the row stay in the list.',
    'value and onValueChange control it; defaultValue leaves the state to the component. With a name it takes part in native forms through a hidden <select>: submission, required and reset work as usual.',
    'The ref and every other attribute go to the trigger, a button with role="combobox"; className and style go to the column of label, trigger and hint.',
    'error replaces the hint, paints the danger state and marks the select invalid. invalid paints the state alone, when the message lives elsewhere.',
    'It opens under the trigger and flips when there is no room; side, align and the offsets move it. Enter, Space and the arrow keys open it, typing jumps to an option, Escape closes it.',
  ],
  figma: { page: 'Input fields', components: ['Dropdown'] },
  args: {
    children: networks,
    label: 'Label',
    placeholder: 'Select option',
    hint: 'Hint',
    error: '',
    secondaryText: '',
    size: 'md',
    variant: 'default',
    fullWidth: false,
    invalid: false,
    disabled: false,
    required: false,
    side: 'bottom',
    align: 'start',
    sideOffset: 0,
  },
  controls: {
    size: { type: 'radio', options: selectSizes },
    variant: { type: 'radio', options: selectVariants },
    label: { type: 'text' },
    labelSupportText: { type: 'text' },
    placeholder: { type: 'text', description: 'Shown while no option is selected.' },
    secondaryText: { type: 'text' },
    hint: { type: 'text' },
    hintSupportText: { type: 'text' },
    error: { type: 'text', description: 'Replaces the hint and marks the select invalid.' },
    leftIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    imageSrc: { type: 'text' },
    fullWidth: { type: 'boolean' },
    invalid: { type: 'boolean' },
    disabled: { type: 'boolean' },
    required: { type: 'boolean' },
    side: { type: 'radio', options: selectSides },
    align: { type: 'radio', options: selectAligns },
    sideOffset: { type: 'number', min: 0, max: 24, step: 1 },
    alignOffset: { type: 'number', min: -24, max: 24, step: 1 },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Sizes',
      description:
        'The five sizes of Input: 24, 32, 40, 48 and 56px tall. Figma draws md in the Dropdown and swaps in sm and xs in the pagination and in table cells.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {selectSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <Select
                  fullWidth
                  size={size}
                  aria-label={`Network, ${size}`}
                  defaultValue="ethereum"
                  imageSrc={logo}
                  secondaryText="ETH"
                >
                  {networks}
                </Select>
              </Column>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'States',
      description:
        'Figma State=danger and State=disabled. Hover, keyboard focus (State=active) and pressed are live: try them on the first one.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Default (hover it, focus it with Tab)">
            <Column>
              <Select fullWidth label="Label" placeholder="Select option" hint="Hint" imageSrc={logo}>
                {networks}
              </Select>
            </Column>
          </Labeled>
          <Labeled label="Danger">
            <Column>
              <Select fullWidth label="Label" placeholder="Select option" error="Hint" imageSrc={logo}>
                {networks}
              </Select>
            </Column>
          </Labeled>
          <Labeled label="Disabled">
            <Column>
              <Select
                fullWidth
                disabled
                label="Label"
                placeholder="Select option"
                hint="Hint"
                imageSrc={logo}
              >
                {networks}
              </Select>
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Label and hint',
      description:
        'Figma Input_label and Input_hint: both optional. The label names the select, the hint describes it, an error takes the place of the hint.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Label, support text, icon and hint">
            <Column>
              <Select
                fullWidth
                label="Network"
                labelSupportText="(optional)"
                labelIcon={<IconInfo />}
                placeholder="Select option"
                hint="Where the funds are sent"
              >
                {networks}
              </Select>
            </Column>
          </Labeled>
          <Labeled label="Error">
            <Column>
              <Select
                fullWidth
                label="Network"
                placeholder="Select option"
                hint="Where the funds are sent"
                error="Pick a network to continue"
              >
                {networks}
              </Select>
            </Column>
          </Labeled>
          <Labeled label="Bare, named with aria-label">
            <Column>
              <Select fullWidth aria-label="Network" placeholder="Select option">
                {networks}
              </Select>
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Width',
      description:
        'Figma Auto_layout: by default the select is as wide as its content, with fullWidth it fills its container.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Hugging (default)">
            <Row>
              <Select aria-label="Rows per page" defaultValue="25" size="sm" variant="focus">
                {pageSizes}
              </Select>
              <Select aria-label="Filter" defaultValue="all" size="sm" leftIcon={<IconFilter />}>
                <Select.Item value="all">All transactions</Select.Item>
                <Select.Item value="in">Received</Select.Item>
                <Select.Item value="out">Sent</Select.Item>
              </Select>
            </Row>
          </Labeled>
          <Labeled label="fullWidth">
            <Column style={{ maxInlineSize: 360 }}>
              <Select fullWidth aria-label="Network" defaultValue="ethereum">
                {networks}
              </Select>
            </Column>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Rich options',
      description:
        'Options are ListItem rows: marks, descriptions, trailing text and tags. The trigger shows only the name of the selected one.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Column style={{ maxInlineSize: 320 }}>
          <Select fullWidth label="Asset" defaultValue="eth">
            <Select.Item value="all" leftIcon={<IconAll />}>
              All assets
            </Select.Item>
            <Select.Item
              value="btc"
              lead={<Token name="btc" />}
              description="Bitcoin"
              trailPrimaryText="0.42"
            >
              BTC
            </Select.Item>
            <Select.Item
              value="eth"
              lead={<Token name="eth" />}
              description="Ethereum"
              trailPrimaryText="3.10"
            >
              ETH
            </Select.Item>
            <Select.Item
              value="usdt"
              lead={<Token name="usdt" />}
              description="Tether"
              right={
                <Tag variant="tertiary" size="sm">
                  Soon
                </Tag>
              }
              disabled
            >
              USDT
            </Select.Item>
          </Select>
        </Column>
      ),
    },
    {
      name: 'Long list',
      description:
        'The list never grows past the room around the trigger: the options scroll, with the Scroller scrollbar, and typing jumps to an option.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Column>
          <Select fullWidth label="Country" placeholder="Select option">
            {countries.map((country) => (
              <Select.Item key={country} value={country}>
                {country}
              </Select.Item>
            ))}
          </Select>
        </Column>
      ),
    },
    {
      name: 'Placement',
      description:
        'Figma does not draw the open select. It opens under the trigger, aligned to its start, and flips when there is no room; side, align and sideOffset change that.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="side">
            <Row>
              {selectSides.map((side) => (
                <Select
                  key={side}
                  aria-label={`Opens on the ${side}`}
                  placeholder={side}
                  side={side}
                  size="sm"
                >
                  {pageSizes}
                </Select>
              ))}
            </Row>
          </Labeled>
          <Labeled label="align">
            <Row>
              {selectAligns.map((align) => (
                <Select key={align} aria-label={`Aligned to the ${align}`} placeholder={align} align={align}>
                  {networks}
                </Select>
              ))}
            </Row>
          </Labeled>
          <Labeled label="sideOffset 8">
            <Select aria-label="With an offset" placeholder="Select option" sideOffset={8}>
              {networks}
            </Select>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Controlled',
      description: 'value and onValueChange: the state lives outside and can be set from anywhere.',
      layout: 'padded',
      controls: false,
      render: () => <Controlled />,
    },
    {
      name: 'In a form',
      description:
        'With a name the value is submitted with the form; required blocks the submission while it is empty and reset brings back the initial value.',
      layout: 'padded',
      controls: false,
      render: () => <InForm />,
    },
  ],
});
