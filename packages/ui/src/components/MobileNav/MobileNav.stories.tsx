import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconHome, IconPieChart, IconSearch, IconSettings, IconUser, IconWallet } from '../../icons';
import {
  MobileNav,
  mobileNavActiveVariants,
  mobileNavSizes,
  mobileNavVariants,
  type MobileNavActiveVariant,
  type MobileNavProps,
} from './MobileNav';

const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

/** Figma draws the bar 402px wide, the mobile artboard; in an app the screen sets the width. */
function Screen({ children }: { children: ReactNode }) {
  return <div style={{ inlineSize: 402, maxInlineSize: '100%' }}>{children}</div>;
}

/** The composition Figma draws: icon and label, the first item current. */
const items = (
  <>
    <MobileNav.Item href="#home" current icon={<IconHome />}>
      Home
    </MobileNav.Item>
    <MobileNav.Item href="#search" icon={<IconSearch />}>
      Search
    </MobileNav.Item>
    <MobileNav.Item href="#wallet" icon={<IconWallet />}>
      Wallet
    </MobileNav.Item>
    <MobileNav.Item href="#reports" icon={<IconPieChart />}>
      Reports
    </MobileNav.Item>
    <MobileNav.Item href="#profile" icon={<IconUser />}>
      Profile
    </MobileNav.Item>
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

const variantNotes: Record<MobileNavActiveVariant, string> = {
  primary: 'The current page in the solid brand colour. The strongest marker.',
  'primary-light': 'A raised neutral surface with brand-coloured icon and label.',
  'primary-naked': 'No surface: only the brand colour tells the current page; hovering adds a faint overlay.',
  neutral: 'High contrast without the brand colour: the inverse of the page.',
  default:
    'The plain Figma "active": a raised neutral surface. What the Figma Mobile_nav draws, and the default.',
  naked: 'No surface: only the stronger text colour tells the current page.',
};

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1).replace('-', ' ');

const variantStories: Story<MobileNavProps>[] = mobileNavActiveVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => (
    <Row align="start">
      <Labeled label="Bar: default">
        <Screen>
          <MobileNav aria-label={`${title(variant)}, default bar`} activeVariant={variant}>
            {items}
          </MobileNav>
        </Screen>
      </Labeled>
      <Labeled label="Bar: floating">
        <Screen>
          <MobileNav
            aria-label={`${title(variant)}, floating bar`}
            variant="floating"
            activeVariant={variant}
          >
            {items}
          </MobileNav>
        </Screen>
      </Labeled>
    </Row>
  ),
}));

export default defineStories<MobileNavProps>({
  title: 'MobileNav',
  level: 'molecules',
  component: MobileNav,
  description:
    'Bottom navigation for small screens: a nav landmark holding a row of links that share the width equally, each an icon above a short label. Docked or floating, with six looks for the current item.',
  usage: [
    'Use it for the three to six top-level destinations of a mobile layout. The items share the width equally and their labels are cut with an ellipsis, so keep labels to one short word.',
    'The default bar is docked to the bottom of the screen and draws the home indicator of the device, as in Figma; turn homeIndicator off where the system draws its own. The floating bar is a detached pill. Neither positions itself: place it with your layout.',
    'Mark exactly one item as current: it is painted with the active variant and announced as the current page. Give the navigation an aria-label ("Main") so it can be told apart from other landmarks.',
    'Items are links. With a router, keep its link component through asChild: <MobileNav.Item asChild current><Link to="/">Home</Link></MobileNav.Item>. An item with only an icon needs an aria-label.',
  ],
  figma: { page: 'Mobile Navigation', components: ['Mobile_nav', 'Mobile_nav_item'] },
  args: {
    'aria-label': 'Main',
    variant: 'default',
    size: 'lg',
    activeVariant: 'default',
    homeIndicator: true,
    children: items,
  },
  controls: {
    variant: { type: 'radio', options: mobileNavVariants },
    size: {
      type: 'radio',
      options: mobileNavSizes,
      description: 'The default variant only exists in lg; md applies to floating.',
    },
    activeVariant: { type: 'select', options: mobileNavActiveVariants },
    homeIndicator: { type: 'boolean', description: 'Default variant only.' },
    'aria-label': { type: 'text', description: 'Names the landmark for assistive technology.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Bars',
      description:
        'The two Figma types. Default is docked, 104px tall with the home indicator, and only exists in lg; floating is a pill in md (58px) or lg (64px).',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          <Labeled label="default, lg">
            <Screen>
              <MobileNav aria-label="Default bar">{items}</MobileNav>
            </Screen>
          </Labeled>
          <Labeled label="default, without the home indicator">
            <Screen>
              <MobileNav aria-label="Default bar, no home indicator" homeIndicator={false}>
                {items}
              </MobileNav>
            </Screen>
          </Labeled>
          {mobileNavSizes.map((size) => (
            <Labeled key={size} label={`floating, ${size}`}>
              <Screen>
                <MobileNav aria-label={`Floating bar ${size}`} variant="floating" size={size}>
                  {items}
                </MobileNav>
              </Screen>
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Item content',
      description:
        'Icon, image and label are all optional. An icon-only item takes its name from aria-label and stays as tall as the others.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Icon and label, image and label">
            <Screen>
              <MobileNav aria-label="Icons and image" variant="floating">
                <MobileNav.Item href="#home" current icon={<IconHome />}>
                  Home
                </MobileNav.Item>
                <MobileNav.Item href="#search" icon={<IconSearch />}>
                  Search
                </MobileNav.Item>
                <MobileNav.Item href="#profile" imageSrc={avatar}>
                  Profile
                </MobileNav.Item>
              </MobileNav>
            </Screen>
          </Labeled>
          <Labeled label="Icon only next to labelled items">
            <Screen>
              <MobileNav aria-label="Icon only" variant="floating">
                <MobileNav.Item href="#home" current icon={<IconHome />}>
                  Home
                </MobileNav.Item>
                <MobileNav.Item href="#search" aria-label="Search" icon={<IconSearch />} />
                <MobileNav.Item href="#settings" aria-label="Settings" icon={<IconSettings />} />
              </MobileNav>
            </Screen>
          </Labeled>
          <Labeled label="Long labels are cut">
            <Screen>
              <MobileNav aria-label="Long labels" variant="floating">
                <MobileNav.Item href="#home" current icon={<IconHome />}>
                  Home
                </MobileNav.Item>
                <MobileNav.Item href="#search" icon={<IconSearch />}>
                  Search everything
                </MobileNav.Item>
                <MobileNav.Item href="#wallet" icon={<IconWallet />}>
                  Wallet and payments
                </MobileNav.Item>
                <MobileNav.Item href="#reports" icon={<IconPieChart />}>
                  Quarterly reports
                </MobileNav.Item>
                <MobileNav.Item href="#profile" icon={<IconUser />}>
                  Profile
                </MobileNav.Item>
              </MobileNav>
            </Screen>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'As router link',
      description:
        'asChild keeps the link component of a router and its client-side navigation while looking like an item.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Screen>
          <MobileNav aria-label="Router" variant="floating">
            <MobileNav.Item asChild current icon={<IconHome />}>
              <RouterLink to="#home">Home</RouterLink>
            </MobileNav.Item>
            <MobileNav.Item asChild icon={<IconSearch />}>
              <RouterLink to="#search">Search</RouterLink>
            </MobileNav.Item>
            <MobileNav.Item asChild icon={<IconUser />}>
              <RouterLink to="#profile">Profile</RouterLink>
            </MobileNav.Item>
          </MobileNav>
        </Screen>
      ),
    },
  ],
});
