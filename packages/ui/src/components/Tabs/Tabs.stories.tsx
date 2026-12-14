import { useState, type CSSProperties } from 'react';
import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { IconHome, IconSettings, IconStar, IconUser } from '../../icons';
import { Tabs, tabsActivationModes, tabsSizes, type TabsProps, type TabsSize } from './Tabs';

const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

/** Panels have no look of their own: this is the fixture content the stories put inside. */
const panelText: CSSProperties = {
  margin: 0,
  paddingBlockStart: 'var(--az-space-3xl)',
  color: 'var(--az-text-med-em)',
  font: 'var(--az-type-body-1-normal)',
};

const sections = [
  {
    value: 'overview',
    label: 'Overview',
    text: 'A summary of the project: status, owners and the latest activity.',
  },
  { value: 'activity', label: 'Activity', text: 'Everything that happened in the project, newest first.' },
  { value: 'members', label: 'Members', text: 'The people who can see and edit the project.' },
  { value: 'settings', label: 'Settings', text: 'Name, visibility, integrations and the danger zone.' },
] as const;

const panels = sections.map(({ value, text }) => (
  <Tabs.Panel key={value} value={value}>
    <p style={panelText}>{text}</p>
  </Tabs.Panel>
));

/** Text-only tabs with their panels. */
function Project(props: TabsProps) {
  return (
    <Tabs defaultValue="overview" {...props}>
      <Tabs.List aria-label="Project">
        {sections.map(({ value, label }) => (
          <Tabs.Tab key={value} value={value}>
            {label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {panels}
    </Tabs>
  );
}

/** Every optional part of a tab: icons, image and secondary text. */
function Decorated(props: TabsProps) {
  return (
    <Tabs defaultValue="overview" {...props}>
      <Tabs.List aria-label="Project, with icons">
        <Tabs.Tab value="overview" leftIcon={<IconHome />}>
          Overview
        </Tabs.Tab>
        <Tabs.Tab value="activity" secondaryText="12">
          Activity
        </Tabs.Tab>
        <Tabs.Tab value="members" imageSrc={avatar}>
          Members
        </Tabs.Tab>
        <Tabs.Tab value="settings" rightIcon={<IconSettings />}>
          Settings
        </Tabs.Tab>
      </Tabs.List>
      {panels}
    </Tabs>
  );
}

const sizeNotes: Record<TabsSize, string> = {
  xs: '24px tall, Caption 1, 20px between tabs.',
  sm: '32px tall, Caption 2, 24px between tabs.',
  md: '40px tall, Body 1, 26px between tabs. The default.',
  lg: '48px tall, Body 2, 28px between tabs.',
  xl: '56px tall, Title 2, 32px between tabs.',
};

const sizeStories: Story<TabsProps>[] = tabsSizes.map((size) => ({
  name: `Size ${size}`,
  description: sizeNotes[size],
  layout: 'padded',
  controls: false,
  render: () => (
    <Stack>
      <Labeled label="Text">
        <Project size={size} />
      </Labeled>
      <Labeled label="Icons, image and secondary text">
        <Decorated size={size} />
      </Labeled>
    </Stack>
  ),
}));

function ControlledExample() {
  const [value, setValue] = useState('activity');
  return (
    <Stack style={{ gap: 'var(--az-space-xl)' }}>
      <Project value={value} onValueChange={setValue} />
      <span style={{ color: 'var(--az-text-low-em)', font: 'var(--az-type-caption-2-normal)' }}>
        Selected: {value}
      </span>
    </Stack>
  );
}

export default defineStories<TabsProps>({
  title: 'Tabs',
  level: 'molecules',
  component: Tabs,
  description:
    'Switches between panels of related content with a row of tabs. Five sizes; a tab takes a label, secondary text, icons and an image.',
  usage: [
    'Use tabs to split one page into sections of the same kind that are looked at one at a time. To switch a mode or a filter of the same content use Switcher; to move between pages use links.',
    'Compose Tabs.List with one Tabs.Tab per section and one Tabs.Panel with the same value. Name the list with aria-label or aria-labelledby.',
    'The list is one tab stop: the arrow keys move between tabs, Home and End jump to the ends, and Tab moves into the panel. With activationMode="manual" a tab is shown only on Enter or Space; use it when rendering a panel is expensive.',
    'Keep labels short. When the row does not fit, the tabs wrap onto a new line.',
  ],
  figma: { page: 'Tab Navigation', components: ['Tab_nav', 'Tab_nav_item'] },
  args: {
    size: 'md',
    defaultValue: 'overview',
    activationMode: 'automatic',
    children: (
      <>
        <Tabs.List aria-label="Project">
          {sections.map(({ value, label }) => (
            <Tabs.Tab key={value} value={value}>
              {label}
            </Tabs.Tab>
          ))}
        </Tabs.List>
        {panels}
      </>
    ),
  },
  controls: {
    size: { type: 'radio', options: tabsSizes },
    activationMode: { type: 'radio', options: tabsActivationModes },
    dir: { type: 'radio', options: ['ltr', 'rtl'] },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
      layout: 'padded',
    },
    ...sizeStories,
    {
      name: 'Tab content',
      description:
        'A left icon, secondary text, an image and a right icon. Icons and images follow the size.',
      layout: 'padded',
      controls: false,
      render: () => <Decorated />,
    },
    {
      name: 'Icon only',
      description: 'Tabs without text are named with aria-label.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Tabs defaultValue="home">
          <Tabs.List aria-label="Sections">
            <Tabs.Tab value="home" aria-label="Home" leftIcon={<IconHome />} />
            <Tabs.Tab value="favourites" aria-label="Favourites" leftIcon={<IconStar />} />
            <Tabs.Tab value="profile" aria-label="Profile" leftIcon={<IconUser />} />
          </Tabs.List>
          <Tabs.Panel value="home">
            <p style={panelText}>Home</p>
          </Tabs.Panel>
          <Tabs.Panel value="favourites">
            <p style={panelText}>Favourites</p>
          </Tabs.Panel>
          <Tabs.Panel value="profile">
            <p style={panelText}>Profile</p>
          </Tabs.Panel>
        </Tabs>
      ),
    },
    {
      name: 'Disabled tab',
      description: 'A disabled tab cannot be selected and is skipped by the arrow keys.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Tabs defaultValue="overview">
          <Tabs.List aria-label="Project">
            <Tabs.Tab value="overview">Overview</Tabs.Tab>
            <Tabs.Tab value="activity" disabled>
              Activity
            </Tabs.Tab>
            <Tabs.Tab value="members">Members</Tabs.Tab>
          </Tabs.List>
          {panels}
        </Tabs>
      ),
    },
    {
      name: 'Manual activation',
      description: 'The arrow keys only move focus; Enter or Space shows the panel.',
      layout: 'padded',
      controls: false,
      render: () => <Project activationMode="manual" />,
    },
    {
      name: 'Controlled',
      description: 'value and onValueChange keep the selected tab in the parent.',
      layout: 'padded',
      controls: false,
      render: () => <ControlledExample />,
    },
  ],
});
