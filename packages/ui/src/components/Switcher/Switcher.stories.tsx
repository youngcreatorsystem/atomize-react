import { useState } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconHome, IconList, IconSettings } from '../../icons';
import {
  Switcher,
  switcherActiveVariants,
  switcherSizes,
  switcherVariants,
  type SwitcherProps,
  type SwitcherVariant,
} from './Switcher';

const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1).replaceAll('-', ' ');

/** The three options most sheets use. */
function Periods(props: SwitcherProps) {
  return (
    <Switcher aria-label="Period" defaultValue="week" {...props}>
      <Switcher.Item value="day">Day</Switcher.Item>
      <Switcher.Item value="week">Week</Switcher.Item>
      <Switcher.Item value="month">Month</Switcher.Item>
    </Switcher>
  );
}

/** One track in every size, with the optional parts of an item and the disabled state. */
function VariantSheet({ variant }: { variant: SwitcherVariant }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Stack style={{ gap: 'var(--az-space-3xl)' }}>
          {switcherSizes.map((size) => (
            <Periods key={size} variant={variant} size={size} aria-label={`Period, size ${size}`} />
          ))}
        </Stack>
      </Labeled>
      <Labeled label="Icons, image and secondary text">
        <Row>
          <Switcher variant={variant} aria-label="View" defaultValue="overview">
            <Switcher.Item value="overview" leftIcon={<IconHome />}>
              Overview
            </Switcher.Item>
            <Switcher.Item value="list" leftIcon={<IconList />}>
              List
            </Switcher.Item>
          </Switcher>
          <Switcher variant={variant} aria-label="Inbox" defaultValue="all">
            <Switcher.Item value="all" secondaryText="24">
              All
            </Switcher.Item>
            <Switcher.Item value="unread" secondaryText="3">
              Unread
            </Switcher.Item>
          </Switcher>
          <Switcher variant={variant} aria-label="Account" defaultValue="personal">
            <Switcher.Item value="personal" imageSrc={avatar}>
              Personal
            </Switcher.Item>
            <Switcher.Item value="team" rightIcon={<IconSettings />}>
              Team
            </Switcher.Item>
          </Switcher>
        </Row>
      </Labeled>
      <Labeled label="Disabled">
        <Row>
          <Periods variant={variant} disabled aria-label="Period, disabled" />
          <Switcher variant={variant} aria-label="Period, one option disabled" defaultValue="day">
            <Switcher.Item value="day">Day</Switcher.Item>
            <Switcher.Item value="week" disabled>
              Week
            </Switcher.Item>
            <Switcher.Item value="month">Month</Switcher.Item>
          </Switcher>
        </Row>
      </Labeled>
    </Stack>
  );
}

const variantNotes: Record<SwitcherVariant, string> = {
  default: 'A translucent track with a raised, neutral selected item. The default on a page background.',
  secondary: 'A raised, opaque track with a primary-light selected item. For cards and coloured surfaces.',
};

const variantStories: Story<SwitcherProps>[] = switcherVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => <VariantSheet variant={variant} />,
}));

function ControlledExample() {
  const [value, setValue] = useState('week');
  return (
    <Stack style={{ gap: 'var(--az-space-xl)' }}>
      <Periods value={value} onValueChange={setValue} />
      <span style={{ color: 'var(--az-text-med-em)', font: 'var(--az-type-body-1-normal)' }}>
        Showing: {value}
      </span>
    </Stack>
  );
}

export default defineStories<SwitcherProps>({
  title: 'Switcher',
  level: 'molecules',
  component: Switcher,
  description:
    'A segmented control: a track of mutually exclusive options, one of which is always selected. Two tracks, five sizes and five looks for the selected item.',
  usage: [
    'Use it to switch between a few views or modes of the same content: a period, a layout, a filter with two to five values. For navigation between pages or panels use Tabs.',
    'It is a radio group: one tab stop, arrow keys move the selection, and inside a form it submits name and the selected value. Give it a name with aria-label or aria-labelledby.',
    'Always start with a selected item (value or defaultValue): Figma never draws a switcher with nothing selected, and an item cannot be deselected by clicking it again.',
    'An item with only an icon needs an accessible name: pass aria-label to it.',
  ],
  figma: { page: 'Switcher', components: ['Switcher', 'Switcher_item'] },
  args: {
    variant: 'default',
    size: 'md',
    defaultValue: 'week',
    'aria-label': 'Period',
    children: (
      <>
        <Switcher.Item value="day">Day</Switcher.Item>
        <Switcher.Item value="week">Week</Switcher.Item>
        <Switcher.Item value="month">Month</Switcher.Item>
        <Switcher.Item value="year">Year</Switcher.Item>
      </>
    ),
  },
  controls: {
    variant: { type: 'radio', options: switcherVariants },
    size: { type: 'radio', options: switcherSizes },
    activeVariant: {
      type: 'select',
      options: switcherActiveVariants,
      description: 'Left unset, it follows the track: active on default, active-primary-light on secondary.',
    },
    disabled: { type: 'boolean' },
    required: { type: 'boolean' },
    loop: { type: 'boolean' },
    dir: { type: 'radio', options: ['ltr', 'rtl'] },
    'aria-label': { type: 'text' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Active variants',
      description:
        'The five looks Figma draws for the selected item, on both tracks. Unselected items always look the same.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {switcherVariants.map((variant) => (
            <Labeled key={variant} label={`${title(variant)} track`}>
              <Row>
                {switcherActiveVariants.map((activeVariant) => (
                  <Labeled key={activeVariant} label={activeVariant}>
                    <Periods
                      variant={variant}
                      activeVariant={activeVariant}
                      aria-label={`Period, ${variant} track, ${activeVariant}`}
                    />
                  </Labeled>
                ))}
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Sizes',
      description:
        'Items are 24, 32, 36, 44 and 52px tall; the track adds 4px of padding at xs and sm, 6px from md up.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack style={{ gap: 'var(--az-space-3xl)' }}>
          {switcherSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Switcher size={size} aria-label={`View, size ${size}`} defaultValue="overview">
                <Switcher.Item value="overview" leftIcon={<IconHome />}>
                  Overview
                </Switcher.Item>
                <Switcher.Item value="list" leftIcon={<IconList />} secondaryText="12">
                  List
                </Switcher.Item>
              </Switcher>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Icon only',
      description: 'Items without text are named with aria-label.',
      controls: false,
      render: () => (
        <Switcher aria-label="View" defaultValue="overview">
          <Switcher.Item value="overview" aria-label="Overview" leftIcon={<IconHome />} />
          <Switcher.Item value="list" aria-label="List" leftIcon={<IconList />} />
        </Switcher>
      ),
    },
    {
      name: 'Controlled',
      description: 'value and onValueChange keep the selection in the parent.',
      controls: false,
      render: () => <ControlledExample />,
    },
  ],
});
