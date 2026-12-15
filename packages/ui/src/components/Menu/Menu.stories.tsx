import { useState, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import {
  IconActivity,
  IconAll,
  IconCashMoney,
  IconChevronDown,
  IconEditNote,
  IconLogout,
  IconMoreVertical,
  IconSearch,
  IconSettings,
  IconUser,
} from '../../icons';
import { Button } from '../Button';
import { IconButton } from '../IconButton';
import { Input } from '../Input';
import { Tag } from '../Tag';
import { ListItem } from '../ListItem';
import { Menu, MenuPanel, menuAligns, menuSides, type MenuContentProps, type MenuProps } from './Menu';

const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const trigger = (label: ReactNode = 'Account') => (
  <Menu.Trigger>
    <Button variant="secondary" rightIcon={<IconChevronDown />}>
      {label}
    </Button>
  </Menu.Trigger>
);

/** The rows Figma draws in the Dropmenu, after the profile and the search field. */
const accountItems = (
  <>
    <Menu.Item leftIcon={<IconUser />}>Profile</Menu.Item>
    <Menu.Item
      leftIcon={<IconActivity />}
      right={
        <Tag variant="tertiary" size="sm">
          02
        </Tag>
      }
    >
      Activity
    </Menu.Item>
    <Menu.Item leftIcon={<IconSettings />}>Settings</Menu.Item>
    <Menu.Item leftIcon={<IconAll />}>Integrations</Menu.Item>
    <Menu.Item leftIcon={<IconCashMoney />}>Billing</Menu.Item>
    <Menu.Separator />
    <Menu.Item leftIcon={<IconLogout />}>Logout</Menu.Item>
  </>
);

/** The profile row at the top of the Figma Dropmenu: taller, with a large image and a description. */
const profile = (
  <Menu.Item
    imageSrc={avatar}
    leadSize="lg"
    description="ashleyrobinson@gmail.com"
    style={{ paddingBlock: 'var(--az-space-2xl)' }}
  >
    Ashley Robinson
  </Menu.Item>
);

const pages = [
  'Overview',
  'Activity',
  'Analytics',
  'Assets',
  'Billing',
  'Customers',
  'Integrations',
  'Invoices',
  'Members',
  'Notifications',
  'Payouts',
  'Reports',
  'Security',
  'Settings',
  'Webhooks',
];

/** The search field filters the rows itself: the menu only gives it a place and the keyboard handling. */
function Searchable(props: Partial<MenuContentProps>) {
  const [query, setQuery] = useState('');
  const matches = pages.filter((page) => page.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <Menu onOpenChange={(open) => !open && setQuery('')}>
      {trigger('Go to')}
      <Menu.Content
        align="start"
        search={
          <Input
            size="sm"
            aria-label="Search"
            placeholder="Search"
            leftIcon={<IconSearch />}
            value={query}
            onValueChange={setQuery}
          />
        }
        {...props}
      >
        {matches.length > 0 ? (
          matches.map((page) => <Menu.Item key={page}>{page}</Menu.Item>)
        ) : (
          <Menu.Item disabled>No results</Menu.Item>
        )}
      </Menu.Content>
    </Menu>
  );
}

function Controlled() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('Nothing selected yet.');
  return (
    <Stack>
      <Row>
        <Menu open={open} onOpenChange={setOpen}>
          {trigger()}
          <Menu.Content align="start">
            {['Profile', 'Settings', 'Logout'].map((label) => (
              <Menu.Item key={label} onSelect={() => setLast(`Selected: ${label}`)}>
                {label}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu>
        <Button variant="tertiary" onClick={() => setOpen(true)}>
          Open from outside
        </Button>
      </Row>
      <output style={{ color: 'var(--az-text-med-em)', font: 'var(--az-type-caption-2-normal)' }}>
        {open ? 'Open. ' : 'Closed. '}
        {last}
      </output>
    </Stack>
  );
}

export default defineStories<MenuProps>({
  title: 'Menu',
  level: 'molecules',
  component: Menu,
  description:
    'A list of actions that opens from a trigger: the Figma Dropmenu panel with ListItem rows, an optional search field and separators.',
  usage: [
    'Compose it from Menu, Menu.Trigger, Menu.Content, Menu.Item and Menu.Separator. The trigger wraps one button-like element (Button, IconButton), which keeps its own look and receives the menu behaviour.',
    'Use it for actions and navigation. To pick a value that a form submits, use Select.',
    'Menu.Item takes the slots of ListItem (icon, image, description, trailing text, tags) and calls onSelect when chosen; the menu then closes. With asChild it renders a link.',
    'Enter, Space and Arrow Down open it from the trigger; the arrow keys, Home and End move through the items, typing jumps to an item, Escape closes it and gives focus back to the trigger.',
    'search puts a field above the items, as Figma draws it. Filtering is yours: render the items that match. Arrow Down moves from the field to the first item, Arrow Up on the first item moves back.',
    'The menu is named by its trigger. Give Menu.Content an aria-label when the trigger does not describe it, such as an icon-only button.',
    'Figma draws only plain rows: there are no checkbox items, radio items or group labels.',
  ],
  figma: { page: 'List', components: ['Dropmenu'] },
  args: {
    modal: true,
    children: (
      <>
        {trigger()}
        <Menu.Content align="start">{accountItems}</Menu.Content>
      </>
    ),
  },
  controls: {
    modal: {
      type: 'boolean',
      description: 'Keeps the rest of the page out of reach while the menu is open.',
    },
    dir: { type: 'radio', options: ['ltr', 'rtl'] },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'The props of the root, editable from the Controls panel. Placement lives on Menu.Content: see the Placement story.',
    },
    {
      name: 'Account menu',
      description:
        'The Figma Dropmenu: a profile row, the search field, rows with icons, a tag, a separator. The panel is 320px wide.',
      controls: false,
      render: () => (
        <Menu>
          {trigger('Ashley Robinson')}
          <Menu.Content
            align="start"
            search={<Input size="sm" aria-label="Search" placeholder="Search" leftIcon={<IconSearch />} />}
          >
            {profile}
            {accountItems}
          </Menu.Content>
        </Menu>
      ),
    },
    {
      name: 'Items',
      description:
        'Menu.Item is a ListItem: icon, image, secondary text, description, trailing text, icons and tags. Disabled items are skipped.',
      controls: false,
      render: () => (
        <Menu>
          {trigger('Open')}
          <Menu.Content align="start">
            <Menu.Item>Text only</Menu.Item>
            <Menu.Item leftIcon={<IconEditNote />} secondaryText="• Draft">
              With an icon and secondary text
            </Menu.Item>
            <Menu.Item imageSrc={avatar} description="ashleyrobinson@gmail.com">
              With an image and a description
            </Menu.Item>
            <Menu.Item leftIcon={<IconCashMoney />} trailPrimaryText="$1,200" trailSecondaryText="USD">
              With trailing text
            </Menu.Item>
            <Menu.Item
              leftIcon={<IconActivity />}
              right={
                <Tag variant="tertiary" size="sm">
                  02
                </Tag>
              }
            >
              With a tag
            </Menu.Item>
            <Menu.Item leftIcon={<IconSettings />} disabled>
              Disabled
            </Menu.Item>
          </Menu.Content>
        </Menu>
      ),
    },
    {
      name: 'With search',
      description:
        'A field above the items that stays in place while they scroll. Type to filter, Arrow Down to reach the items.',
      controls: false,
      render: () => <Searchable />,
    },
    {
      name: 'Separators',
      description: 'Menu.Separator is the Divider Figma draws between groups, with rounded ends.',
      controls: false,
      render: () => (
        <Menu>
          {trigger('Edit')}
          <Menu.Content align="start">
            <Menu.Item>Undo</Menu.Item>
            <Menu.Item>Redo</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Cut</Menu.Item>
            <Menu.Item>Copy</Menu.Item>
            <Menu.Item>Paste</Menu.Item>
            <Menu.Separator />
            <Menu.Item>Select all</Menu.Item>
          </Menu.Content>
        </Menu>
      ),
    },
    {
      name: 'Scrolling',
      description:
        'The menu never grows past the room around the trigger: the items scroll, with the Scroller scrollbar Figma draws at the edge.',
      controls: false,
      render: () => (
        <Menu>
          {trigger('Go to')}
          <Menu.Content
            align="start"
            style={{ maxBlockSize: 'min(20rem, var(--radix-dropdown-menu-content-available-height))' }}
          >
            {pages.map((page) => (
              <Menu.Item key={page}>{page}</Menu.Item>
            ))}
          </Menu.Content>
        </Menu>
      ),
    },
    {
      name: 'Triggers',
      description:
        'Any button-like element opens a menu. An icon-only trigger names itself with aria-label, and the menu too.',
      controls: false,
      render: () => (
        <Row>
          <Menu>
            <Menu.Trigger>
              <Button>Primary button</Button>
            </Menu.Trigger>
            <Menu.Content align="start">{accountItems}</Menu.Content>
          </Menu>
          <Menu>
            <Menu.Trigger>
              <IconButton variant="secondary" aria-label="More actions">
                <IconMoreVertical />
              </IconButton>
            </Menu.Trigger>
            <Menu.Content align="end">
              <Menu.Item>Rename</Menu.Item>
              <Menu.Item>Duplicate</Menu.Item>
              <Menu.Separator />
              <Menu.Item>Delete</Menu.Item>
            </Menu.Content>
          </Menu>
          <Menu>
            <Menu.Trigger disabled>
              <Button variant="secondary">Disabled trigger</Button>
            </Menu.Trigger>
            <Menu.Content>{accountItems}</Menu.Content>
          </Menu>
        </Row>
      ),
    },
    {
      name: 'Links',
      description:
        'With asChild an item renders its child: a link keeps its href and gets the row and the menu behaviour.',
      controls: false,
      render: () => (
        <Menu>
          {trigger('Help')}
          <Menu.Content align="start">
            <Menu.Item asChild leftIcon={<IconEditNote />}>
              <a href="#docs">Documentation</a>
            </Menu.Item>
            <Menu.Item asChild leftIcon={<IconActivity />}>
              <a href="#status">System status</a>
            </Menu.Item>
          </Menu.Content>
        </Menu>
      ),
    },
    {
      name: 'Placement',
      description:
        'Figma does not draw where the menu opens. Radix places it: under the trigger and centred by default, flipping and shifting to stay in the viewport. side, align and sideOffset on Menu.Content change that.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="side">
            <Row>
              {menuSides.map((side) => (
                <Menu key={side}>
                  {trigger(side)}
                  <Menu.Content side={side}>
                    <Menu.Item>Profile</Menu.Item>
                    <Menu.Item>Settings</Menu.Item>
                  </Menu.Content>
                </Menu>
              ))}
            </Row>
          </Labeled>
          <Labeled label="align">
            <Row>
              {menuAligns.map((align) => (
                <Menu key={align}>
                  {trigger(align)}
                  <Menu.Content align={align}>
                    <Menu.Item>Profile</Menu.Item>
                    <Menu.Item>Settings</Menu.Item>
                  </Menu.Content>
                </Menu>
              ))}
            </Row>
          </Labeled>
          <Labeled label="sideOffset 8">
            <Menu>
              {trigger('With an offset')}
              <Menu.Content align="start" sideOffset={8}>
                <Menu.Item>Profile</Menu.Item>
                <Menu.Item>Settings</Menu.Item>
              </Menu.Content>
            </Menu>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Panel on its own',
      description:
        'MenuPanel is the surface of the menu in the flow of the page: for a picture of the component, or a panel you open and place yourself. It has no menu role or keyboard behaviour; its rows are ListItems with variant="menu", rendered as links or buttons.',
      layout: 'padded',
      controls: false,
      render: () => (
        <nav aria-label="Account" style={{ inlineSize: '15rem' }}>
          <MenuPanel
            search={<Input size="sm" aria-label="Search" placeholder="Search" leftIcon={<IconSearch />} />}
          >
            <ListItem asChild variant="menu" leftIcon={<IconUser />}>
              <a href="#profile">Profile</a>
            </ListItem>
            <ListItem
              asChild
              variant="menu"
              leftIcon={<IconActivity />}
              right={
                <Tag variant="tertiary" size="sm">
                  02
                </Tag>
              }
            >
              <a href="#activity">Activity</a>
            </ListItem>
            <ListItem asChild variant="menu" leftIcon={<IconSettings />}>
              <a href="#settings">Settings</a>
            </ListItem>
            <ListItem asChild variant="menu" leftIcon={<IconLogout />}>
              <button type="button">Logout</button>
            </ListItem>
          </MenuPanel>
        </nav>
      ),
    },
    {
      name: 'Controlled',
      description: 'open and onOpenChange keep the state outside; onSelect reports the chosen item.',
      layout: 'padded',
      controls: false,
      render: () => <Controlled />,
    },
  ],
});
