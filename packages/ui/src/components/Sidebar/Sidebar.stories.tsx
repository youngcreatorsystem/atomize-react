import { forwardRef, useState, type AnchorHTMLAttributes, type CSSProperties, type ReactNode } from 'react';
import { defineStories } from '@atomize/story';
import {
  IconBookmark,
  IconDarkTheme,
  IconFolder,
  IconHome,
  IconInfo,
  IconLightTheme,
  IconLock,
  IconPieChart,
  IconPlus,
  IconSearch,
  IconSettings,
  IconStar,
  IconSystemTheme,
  IconUser,
  IconUsers,
  IconWallet,
} from '../../icons';
import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { Logomark } from '../Logo';
import { sidebarNavActiveVariants } from '../SidebarNav';
import { Status } from '../Status';
import { Switcher } from '../Switcher';
import { Sidebar, useSidebar, type SidebarProps } from './Sidebar';

/** The sidebar fills the height of what holds it: this frame stands in for the app shell. */
const shell: CSSProperties = {
  display: 'flex',
  blockSize: '58rem',
  maxInlineSize: '100%',
  borderRadius: 'var(--az-radius-component-lg)',
  background: 'var(--az-surface-s1)',
  boxShadow: 'inset 0 0 0 1px var(--az-outline-med-em)',
  overflow: 'hidden',
};

function Shell({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ ...shell, ...style }}>{children}</div>;
}

const logo = <Logomark size="100%" />;

/** Figma "General": five destinations, the first one current. */
const general = (
  <Sidebar.Section heading="General">
    <Sidebar.Item href="#home" current leftIcon={<IconHome />}>
      Home
    </Sidebar.Item>
    <Sidebar.Item href="#projects" leftIcon={<IconFolder />} tag="12">
      Projects
    </Sidebar.Item>
    <Sidebar.Item href="#team" leftIcon={<IconUsers />}>
      Team
    </Sidebar.Item>
    <Sidebar.Item href="#reports" leftIcon={<IconPieChart />}>
      Reports
    </Sidebar.Item>
    <Sidebar.Item href="#wallet" leftIcon={<IconWallet />}>
      Wallet
    </Sidebar.Item>
  </Sidebar.Section>
);

/** Figma "Admin": five more, none current. */
const admin = (
  <Sidebar.Section heading="Admin">
    <Sidebar.Item href="#members" leftIcon={<IconUser />}>
      Members
    </Sidebar.Item>
    <Sidebar.Item href="#permissions" leftIcon={<IconLock />}>
      Permissions
    </Sidebar.Item>
    <Sidebar.Item href="#plans" leftIcon={<IconStar />}>
      Plans
    </Sidebar.Item>
    <Sidebar.Item href="#saved" leftIcon={<IconBookmark />}>
      Saved views
    </Sidebar.Item>
    <Sidebar.Item href="#settings" leftIcon={<IconSettings />}>
      Settings
    </Sidebar.Item>
  </Sidebar.Section>
);

const sections = (
  <>
    {general}
    {admin}
  </>
);

/** The theme switch Figma draws: three icon-only options. */
const theme = (
  <Sidebar.Theme defaultValue="system">
    <Switcher.Item value="system" aria-label="System" leftIcon={<IconSystemTheme />} />
    <Switcher.Item value="light" aria-label="Light" leftIcon={<IconLightTheme />} />
    <Switcher.Item value="dark" aria-label="Dark" leftIcon={<IconDarkTheme />} />
  </Sidebar.Theme>
);

/** Figma "Bottom": three secondary links and the theme switch. */
const footer = (
  <>
    <Sidebar.Section aria-label="Support">
      <Sidebar.Item href="#search" leftIcon={<IconSearch />}>
        Search
      </Sidebar.Item>
      <Sidebar.Item href="#help" leftIcon={<IconInfo />}>
        Help centre
      </Sidebar.Item>
      <Sidebar.Item href="#preferences" leftIcon={<IconSettings />}>
        Preferences
      </Sidebar.Item>
    </Sidebar.Section>
    {theme}
  </>
);

const actions = <Sidebar.Action icon={<IconPlus />}>Create new item</Sidebar.Action>;

/** Figma "Show_profile": the avatar with initials and a status. */
const profile = (
  <Avatar alt="Ada Lovelace" status={<Status variant="success" />}>
    AL
  </Avatar>
);

const base: SidebarProps = {
  logo,
  title: 'Atomize Design',
  actions,
  footer,
  profile,
  children: sections,
};

/** The page next to the sidebar, with a control of its own to collapse it. */
function ControlledExample() {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <Shell style={{ inlineSize: '100%' }}>
      <Sidebar {...base} collapsed={collapsed} onCollapsedChange={setCollapsed} />
      <main
        style={{
          display: 'grid',
          flex: 1,
          minInlineSize: 0,
          placeContent: 'center',
          justifyItems: 'center',
          gap: 'var(--az-space-xl)',
          padding: 'var(--az-space-3xl)',
          color: 'var(--az-text-med-em)',
          font: 'var(--az-type-body-1-normal)',
        }}
      >
        <span>The sidebar is {collapsed ? 'collapsed' : 'expanded'}.</span>
        <Button variant="secondary" size="sm" onClick={() => setCollapsed((current) => !current)}>
          {collapsed ? 'Expand' : 'Collapse'} from the page
        </Button>
      </main>
    </Shell>
  );
}

/** A profile of your own that follows the sidebar: the avatar alone on the rail, with the name otherwise. */
function AdaptiveProfile() {
  const { collapsed } = useSidebar();
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 'var(--az-space-md)',
        color: 'var(--az-text-med-em)',
        font: 'var(--az-type-body-1-medium)',
      }}
    >
      <Avatar alt={collapsed ? 'Ada Lovelace' : ''} status={<Status variant="success" />}>
        AL
      </Avatar>
      {collapsed ? null : 'Ada Lovelace'}
    </span>
  );
}

/** Stands in for a router link (`<Link to>`), which renders its own anchor. */
const RouterLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }>(
  function RouterLink({ to, children, ...rest }, ref) {
    return (
      <a ref={ref} href={to} {...rest}>
        {children}
      </a>
    );
  },
);

const routed = (
  <Sidebar.Section heading="General">
    <Sidebar.Item asChild current leftIcon={<IconHome />}>
      <RouterLink to="#home">Home</RouterLink>
    </Sidebar.Item>
    <Sidebar.Item asChild leftIcon={<IconFolder />} tag="12">
      <RouterLink to="#projects">Projects</RouterLink>
    </Sidebar.Item>
    <Sidebar.Item asChild leftIcon={<IconSettings />}>
      <RouterLink to="#settings">Settings</RouterLink>
    </Sidebar.Item>
  </Sidebar.Section>
);

export default defineStories<SidebarProps>({
  title: 'Sidebar',
  level: 'organisms',
  component: Sidebar,
  description:
    'The side panel of an app: a header with the brand and the control that collapses it, the main actions, sections of navigation that scroll, and a footer with secondary links, the theme switch and the profile. Collapsed, it becomes a 64px rail of icons.',
  usage: [
    'Use it as the main navigation of an app, beside the content. It is 304px wide, 64px collapsed, and fills the height of what holds it: put it in a flex or grid shell that has a height.',
    'Fill it with Sidebar.Section (a heading over a group of links) and Sidebar.Item. Give every item a leftIcon: on the rail the icon is all that is drawn, while the label stays its accessible name. Mark one item as current.',
    'actions takes Sidebar.Action, which is a full-width button and turns into an icon button on the rail. footer is pinned to the bottom: a section without heading (name it with aria-label) and Sidebar.Theme. profile sits under it.',
    'It collapses on its own (defaultCollapsed), or is driven with collapsed and onCollapsedChange. The control is the icon button of the header; on the rail the header itself expands the sidebar. useSidebar gives your own content the state.',
    'The sidebar is a complementary landmark named "Sidebar" and each section is a navigation landmark named by its heading. Translate the built-in names with aria-label, collapseLabel, expandLabel and the label of Sidebar.Theme.',
    'Figma draws no mobile layout: below the tablet breakpoint, collapse it or move it into a drawer of your own.',
  ],
  figma: { page: 'Sidebar Navigation', components: ['Sidebar'] },
  args: {
    ...base,
    defaultCollapsed: false,
    activeVariant: 'tertiary',
    'aria-label': 'Sidebar',
    collapseLabel: 'Collapse sidebar',
    expandLabel: 'Expand sidebar',
    style: { blockSize: '58rem' },
  },
  controls: {
    defaultCollapsed: {
      type: 'boolean',
      description: 'Whether the sidebar starts collapsed. Use the control in its header afterwards.',
    },
    title: { type: 'text' },
    activeVariant: { type: 'select', options: sidebarNavActiveVariants },
    'aria-label': { type: 'text', description: 'Names the landmark for assistive technology.' },
    collapseLabel: { type: 'text' },
    expandLabel: { type: 'text' },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'The sidebar Figma draws, with every slot filled. Every prop is editable from the Controls panel.',
      layout: 'padded',
    },
    {
      name: 'Expanded',
      description:
        'Figma State=expanded: 304px wide. The header holds the mark, the name and the button that collapses the sidebar.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Shell>
          <Sidebar {...base} />
        </Shell>
      ),
    },
    {
      name: 'Collapsed',
      description:
        'Figma State=collapsed: a 64px rail. Items and actions keep only their icon, the headings keep their room, the theme switch shows the selected option, and the header expands the sidebar.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Shell>
          <Sidebar {...base} defaultCollapsed />
        </Shell>
      ),
    },
    {
      name: 'Without actions and profile',
      description:
        'Figma booleans CTAs and Show_profile: the actions and the profile are slots, rendered when they are filled. Here both are empty.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Shell>
          <Sidebar {...base} actions={undefined} profile={undefined} />
        </Shell>
      ),
    },
    {
      name: 'Controlled',
      description:
        'collapsed and onCollapsedChange keep the state in the parent: here a button of the page changes it too.',
      layout: 'padded',
      controls: false,
      render: () => <ControlledExample />,
    },
    {
      name: 'Overflow',
      description:
        'When the sections do not fit, they scroll between the header and the footer, which keep their place.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Shell style={{ blockSize: '30rem' }}>
          <Sidebar {...base} profile={undefined} />
        </Shell>
      ),
    },
    {
      name: 'Custom content',
      description:
        'asChild keeps the link component of a router on the items, and useSidebar lets your own profile follow the state.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Shell>
          <Sidebar
            aria-label="Sidebar, custom content"
            logo={logo}
            title="Atomize Design"
            actions={actions}
            footer={theme}
            profile={<AdaptiveProfile />}
          >
            {routed}
          </Sidebar>
        </Shell>
      ),
    },
  ],
});
