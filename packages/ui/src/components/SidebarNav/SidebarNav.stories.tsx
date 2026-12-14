import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import {
  IconChevronRight,
  IconFolder,
  IconHome,
  IconPieChart,
  IconSettings,
  IconUsers,
  IconWallet,
} from '../../icons';
import {
  SidebarNav,
  sidebarNavActiveVariants,
  sidebarNavSizes,
  type SidebarNavActiveVariant,
  type SidebarNavProps,
} from './SidebarNav';

/** Figma draws the navigation 320px wide; in an app the sidebar sets the width. */
function Column({ children }: { children: ReactNode }) {
  return <div style={{ inlineSize: 320, maxInlineSize: '100%' }}>{children}</div>;
}

const sections = ['Home', 'Projects', 'Team', 'Reports', 'Wallet', 'Settings'];

/** The plain composition Figma draws: text-only items, the first one current. */
const items = sections.map((section, index) => (
  <SidebarNav.Item key={section} href={`#${section.toLowerCase()}`} current={index === 0}>
    {section}
  </SidebarNav.Item>
));

/** Items with every optional part, the first one current. */
const richItems = (
  <>
    <SidebarNav.Item href="#home" current leftIcon={<IconHome />} tag="3">
      Home
    </SidebarNav.Item>
    <SidebarNav.Item href="#projects" leftIcon={<IconFolder />} secondaryText="12" tag="New">
      Projects
    </SidebarNav.Item>
    <SidebarNav.Item href="#team" leftIcon={<IconUsers />} rightIcon={<IconChevronRight />}>
      Team
    </SidebarNav.Item>
    <SidebarNav.Item href="#reports" leftIcon={<IconPieChart />}>
      Reports
    </SidebarNav.Item>
    <SidebarNav.Item href="#settings" leftIcon={<IconSettings />}>
      Settings
    </SidebarNav.Item>
  </>
);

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

const variantNotes: Record<SidebarNavActiveVariant, string> = {
  primary: 'The current page in the solid brand colour. The strongest marker.',
  'primary-light':
    'A tinted brand surface. What the Figma Sidebar_nav draws, and the default; its tag turns primary-light too.',
  secondary: 'A flat translucent neutral surface, without outline or shadow.',
  tertiary: 'A neutral surface with the secondary outline and a soft shadow.',
  default: 'The plain Figma "active": a raised neutral surface; its tag turns secondary.',
  neutral: 'High contrast without the brand colour: the inverse of the page.',
};

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1).replace('-', ' ');

const variantStories: Story<SidebarNavProps>[] = sidebarNavActiveVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => (
    <Column>
      <SidebarNav aria-label={title(variant)} activeVariant={variant}>
        {richItems}
      </SidebarNav>
    </Column>
  ),
}));

export default defineStories<SidebarNavProps>({
  title: 'SidebarNav',
  level: 'molecules',
  component: SidebarNav,
  description:
    'Vertical navigation for the side of an app: a nav landmark holding a column of links as wide as their container. Four sizes and six looks for the current item, with optional icons, secondary text and a tag.',
  usage: [
    'Use it for the destinations of an app that stay visible while the content changes. It is a flat list: it has no sections, no nesting and no collapsed state of its own, and it takes the width of whatever holds it.',
    'Mark exactly one item as current: it is painted with the active variant and announced as the current page. Give the navigation an aria-label ("Main", "Workspace") so it can be told apart from other landmarks.',
    'Items are links. With a router, keep its link component through asChild: <SidebarNav.Item asChild current><Link to="/">Home</Link></SidebarNav.Item>.',
    'The tag is for a short count or status ("3", "New"): the item sizes and colours it. Long labels are cut with an ellipsis, so keep them short. An item with only an icon needs an aria-label.',
  ],
  figma: { page: 'Sidebar Navigation', components: ['Sidebar_nav', 'Sidebar_item'] },
  args: {
    'aria-label': 'Main',
    size: 'md',
    activeVariant: 'primary-light',
    children: items,
  },
  controls: {
    size: { type: 'radio', options: sidebarNavSizes },
    activeVariant: { type: 'select', options: sidebarNavActiveVariants },
    'aria-label': { type: 'text', description: 'Names the landmark for assistive technology.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
    },
    ...variantStories,
    {
      name: 'Sizes',
      description:
        'sm 32px, md and lg 40px, xl 48px. Radius, icon size, type scale and the size of the tag follow: lg keeps the height of md and grows everything else.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          {sidebarNavSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Column>
                <SidebarNav aria-label={`Size ${size}`} size={size}>
                  {richItems}
                </SidebarNav>
              </Column>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Item content',
      description:
        'Every part of an item is optional: icon before the label, secondary text, icon and tag at the end of the row. An icon-only item takes its name from aria-label.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          <Labeled label="Text only">
            <Column>
              <SidebarNav aria-label="Text only">{items}</SidebarNav>
            </Column>
          </Labeled>
          <Labeled label="Icons, secondary text and tag">
            <Column>
              <SidebarNav aria-label="With content">
                <SidebarNav.Item href="#home" current leftIcon={<IconHome />}>
                  Left icon
                </SidebarNav.Item>
                <SidebarNav.Item href="#team" rightIcon={<IconChevronRight />}>
                  Right icon
                </SidebarNav.Item>
                <SidebarNav.Item href="#projects" secondaryText="12">
                  Secondary text
                </SidebarNav.Item>
                <SidebarNav.Item href="#wallet" tag="New">
                  Tag
                </SidebarNav.Item>
                <SidebarNav.Item
                  href="#reports"
                  leftIcon={<IconPieChart />}
                  rightIcon={<IconChevronRight />}
                  secondaryText="Quarterly"
                  tag="8"
                >
                  A long label that is cut when the row runs out of room
                </SidebarNav.Item>
              </SidebarNav>
            </Column>
          </Labeled>
          <Labeled label="Icon only">
            <SidebarNav aria-label="Icon only">
              <SidebarNav.Item href="#home" current aria-label="Home" leftIcon={<IconHome />} />
              <SidebarNav.Item href="#wallet" aria-label="Wallet" leftIcon={<IconWallet />} />
              <SidebarNav.Item href="#settings" aria-label="Settings" leftIcon={<IconSettings />} />
            </SidebarNav>
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'As router link',
      description:
        'asChild keeps the link component of a router and its client-side navigation while looking like an item.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Column>
            <SidebarNav aria-label="Router">
              <SidebarNav.Item asChild current leftIcon={<IconHome />}>
                <RouterLink to="#home">Home</RouterLink>
              </SidebarNav.Item>
              <SidebarNav.Item asChild leftIcon={<IconFolder />} tag="4">
                <RouterLink to="#projects">Projects</RouterLink>
              </SidebarNav.Item>
              <SidebarNav.Item asChild leftIcon={<IconSettings />}>
                <RouterLink to="#settings">Settings</RouterLink>
              </SidebarNav.Item>
            </SidebarNav>
          </Column>
        </Stack>
      ),
    },
  ],
});
