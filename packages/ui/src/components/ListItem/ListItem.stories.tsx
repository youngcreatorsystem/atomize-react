import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import {
  IconActivity,
  IconChevronRight,
  IconInfo,
  IconMoreVertical,
  IconSettings,
  IconStar,
  IconUser,
} from '../../icons';
import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { IconButton } from '../IconButton';
import { Tag } from '../Tag';
import { Toggle } from '../Toggle';
import { Token } from '../Token';
import { Wallet } from '../Wallet';
import { listItemLeadSizes } from './content';
import { ListItem, listItemSizes, listItemVariants, type ListItemProps, type ListItemSize } from './ListItem';

const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const column = { display: 'grid', inlineSize: 'min(100%, 480px)' } as const;

/** One size with the content Figma draws in it. */
function SizeSheet({ size }: { size: ListItemSize }) {
  return (
    <Stack>
      <Labeled label="Text only">
        <div style={column}>
          <ListItem size={size}>Primary</ListItem>
          <ListItem size={size} secondaryText="• Secondary">
            Primary
          </ListItem>
          <ListItem size={size} secondaryText="• Secondary" description="Description">
            Primary
          </ListItem>
        </div>
      </Labeled>
      <Labeled label="Icon, image and trailing content">
        <div style={column}>
          <ListItem size={size} leftIcon={<IconUser />} rightIcon={<IconChevronRight />}>
            Profile
          </ListItem>
          <ListItem
            size={size}
            imageSrc={avatar}
            description="ada@example.com"
            descriptionIcon={<IconInfo />}
            trailPrimaryText="$1,200"
            trailSecondaryText="USD"
            trailDescription="Paid"
          >
            Ada Lovelace
          </ListItem>
          <ListItem
            size={size}
            leadAction={
              <Checkbox size={size === 'md' ? 'sm' : 'md'} aria-label="Select Activity" defaultChecked />
            }
            leftIcon={<IconActivity />}
            right={
              <>
                <Tag variant="secondary" size={size === 'xl' ? 'md' : 'sm'}>
                  Label
                </Tag>
                <Tag variant="info" size={size === 'xl' ? 'md' : 'sm'}>
                  Label
                </Tag>
              </>
            }
          >
            Activity
          </ListItem>
        </div>
      </Labeled>
    </Stack>
  );
}

const sizeNotes: Record<ListItemSize, string> = {
  md: '13px text, 18px icons, 10px vertical padding. The size used by menus and selects.',
  lg: '15px text, 20px icons, 12px vertical padding.',
  xl: '18px text, 24px icons, 14px vertical padding and wider gaps.',
};

const sizeStories: Story<ListItemProps>[] = listItemSizes.map((size) => ({
  name: `Size ${size}`,
  description: sizeNotes[size],
  layout: 'padded',
  controls: false,
  render: () => <SizeSheet size={size} />,
}));

export default defineStories<ListItemProps>({
  title: 'ListItem',
  level: 'molecules',
  component: ListItem,
  description:
    'A row of a list, a menu or a select: a primary text with optional secondary text and description, an icon, image or control at the start, and a trailing text group, icons, tags and actions at the end.',
  usage: [
    'It is the building block of Menu, Select and of any list of entries. On its own it is a plain row: give it meaning with the element you render it as.',
    'For a row that does something, render a link or a button with asChild: <ListItem asChild><a href="/profile">Profile</a></ListItem>. The hover and pressed states come with it.',
    'In a panel of links or actions that is not a Menu (an account panel, a popover), use variant="menu": the tighter, rounded rows Figma draws inside a Dropmenu. Menu and Select set it themselves.',
    'Mark the current entry with active, and say so to assistive technology too (aria-current on a link, aria-pressed on a button).',
    'Controls placed in a slot (a Checkbox as lead action, a Button at the end) stay independent: do not also make the whole row a link or a button, interactive content cannot be nested.',
  ],
  figma: { page: 'List', components: ['List'] },
  args: { children: 'Primary', size: 'md', variant: 'list', leadSize: 'md' },
  controls: {
    size: { type: 'radio', options: listItemSizes },
    variant: { type: 'radio', options: listItemVariants },
    leadSize: { type: 'radio', options: listItemLeadSizes },
    children: { type: 'text', description: 'Primary text.' },
    secondaryText: { type: 'text' },
    description: { type: 'text' },
    trailPrimaryText: { type: 'text' },
    trailSecondaryText: { type: 'text' },
    trailDescription: { type: 'text' },
    leftIcon: { type: 'icon' },
    descriptionIcon: { type: 'icon' },
    trailDescriptionIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    imageSrc: { type: 'text' },
    active: { type: 'boolean' },
    interactive: { type: 'boolean' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
      args: { secondaryText: '• Secondary', description: 'Description' },
    },
    ...sizeStories,
    {
      name: 'States',
      description:
        'Default, hover and active. Hover and pressed are painted on interactive rows; active marks the current one.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Interactive (hover and press it)">
            <div style={column}>
              <ListItem asChild leftIcon={<IconUser />}>
                <button type="button">Profile</button>
              </ListItem>
            </div>
          </Labeled>
          <Labeled label="Active">
            <div style={column}>
              <ListItem asChild active leftIcon={<IconSettings />}>
                <button type="button" aria-pressed="true">
                  Settings
                </button>
              </ListItem>
            </div>
          </Labeled>
          <Labeled label="Disabled">
            <div style={column}>
              <ListItem asChild leftIcon={<IconStar />} description="Not available on your plan">
                <button type="button" disabled>
                  Favourites
                </button>
              </ListItem>
            </div>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Lead items',
      description:
        'The image comes in three sizes that scale with the row; lead takes any other mark, and sizes Token, Network and Wallet the same way.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {listItemLeadSizes.map((leadSize) => (
            <Labeled key={leadSize} label={`leadSize ${leadSize}`}>
              <div style={column}>
                <ListItem leadSize={leadSize} imageSrc={avatar} description="ada@example.com">
                  Ada Lovelace
                </ListItem>
                <ListItem leadSize={leadSize} lead={<Token name="btc" />} trailPrimaryText="0.42 BTC">
                  Bitcoin
                </ListItem>
                <ListItem leadSize={leadSize} lead={<Wallet name="metamask" />} trailPrimaryText="Connect">
                  Metamask
                </ListItem>
              </div>
            </Labeled>
          ))}
          <Labeled label="Avatar (sized by the row)">
            <div style={column}>
              <ListItem lead={<Avatar size="sm">AR</Avatar>} description="ashleyrobinson@gmail.com">
                Ashley Robinson
              </ListItem>
            </div>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Actions',
      description: 'A control at the start and tags, an icon button or a button at the end.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={column}>
          <ListItem
            leadAction={<Checkbox size="sm" aria-label="Select Ada Lovelace" />}
            imageSrc={avatar}
            description="ada@example.com"
            right={
              <IconButton size="sm" variant="secondary" aria-label="More actions for Ada Lovelace">
                <IconMoreVertical />
              </IconButton>
            }
          >
            Ada Lovelace
          </ListItem>
          <ListItem
            leftIcon={<IconActivity />}
            description="Weekly summary by email"
            right={<Toggle size="sm" aria-label="Weekly summary" defaultChecked />}
          >
            Activity
          </ListItem>
          <ListItem
            leftIcon={<IconStar />}
            right={
              <>
                <Tag variant="info" size="sm">
                  Beta
                </Tag>
                <Button size="sm" variant="secondary">
                  Enable
                </Button>
              </>
            }
          >
            Favourites
          </ListItem>
        </div>
      ),
    },
    {
      name: 'As links',
      description:
        'asChild keeps the anchor and its semantics; aria-current marks the page you are on, active paints it.',
      layout: 'padded',
      controls: false,
      render: () => (
        <nav aria-label="Account" style={column}>
          <ListItem asChild active aria-current="page" leftIcon={<IconUser />}>
            <a href="#profile">Profile</a>
          </ListItem>
          <ListItem
            asChild
            leftIcon={<IconActivity />}
            right={
              <Tag variant="tertiary" size="sm">
                02
              </Tag>
            }
          >
            <a href="#activity">Activity</a>
          </ListItem>
          <ListItem asChild leftIcon={<IconSettings />} rightIcon={<IconChevronRight />}>
            <a href="#settings">Settings</a>
          </ListItem>
        </nav>
      ),
    },
    {
      name: 'Menu rows',
      description:
        'variant="menu": what Figma\'s Dropmenu overrides on the rows it holds, 8px above and below and rounded corners. Menu and Select use it; set it yourself in a panel of your own.',
      layout: 'padded',
      controls: false,
      render: () => (
        <nav aria-label="Account" style={column}>
          <ListItem asChild variant="menu" leftIcon={<IconUser />}>
            <a href="#profile">Profile</a>
          </ListItem>
          <ListItem asChild variant="menu" active aria-current="page" leftIcon={<IconSettings />}>
            <a href="#settings">Settings</a>
          </ListItem>
          <ListItem asChild variant="menu" leftIcon={<IconActivity />}>
            <button type="button">Activity</button>
          </ListItem>
        </nav>
      ),
    },
    {
      name: 'In a list',
      description: 'Static rows of a <ul>: asChild renders the <li>, without the interactive states.',
      layout: 'padded',
      controls: false,
      render: () => (
        <ul style={{ ...column, margin: 0, padding: 0, listStyle: 'none' }}>
          {[
            ['Ada Lovelace', 'ada@example.com', '$1,200'],
            ['Grace Hopper', 'grace@example.com', '$980'],
            ['Alan Turing', 'alan@example.com', '$640'],
          ].map(([name, email, amount]) => (
            <ListItem
              key={name}
              asChild
              interactive={false}
              size="lg"
              imageSrc={avatar}
              description={email}
              trailPrimaryText={amount}
            >
              <li>{name}</li>
            </ListItem>
          ))}
        </ul>
      ),
    },
  ],
});
