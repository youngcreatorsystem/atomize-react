import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { IconArrowRight, IconPlus } from '../../icons';
import {
  TopNav,
  topNavActiveVariants,
  topNavInactiveVariants,
  topNavSizes,
  type TopNavActiveVariant,
  type TopNavProps,
} from './TopNav';

const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const sections = ['Overview', 'Projects', 'Activity', 'Reports', 'Settings'];

/** The plain composition Figma draws: text-only items, the first one current. */
const items = sections.map((section, index) => (
  <TopNav.Item key={section} href={`#${section.toLowerCase()}`} current={index === 0}>
    {section}
  </TopNav.Item>
));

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

const variantNotes: Record<TopNavActiveVariant, string> = {
  primary: 'The current page in the solid brand colour. The strongest marker; for the main navigation.',
  'primary-light': 'A tinted brand surface. What the Figma Top_nav draws, and the default.',
  secondary: 'A translucent neutral surface with the secondary outline.',
  default: 'The plain Figma "active": a raised neutral surface with a soft shadow.',
  naked: 'No surface at rest, only the stronger text colour; the surface appears on hover.',
  neutral: 'High contrast without the brand colour: the inverse of the page.',
};

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1).replace('-', ' ');

const variantStories: Story<TopNavProps>[] = topNavActiveVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => (
    <Stack>
      {topNavInactiveVariants.map((inactiveVariant) => (
        <Labeled key={inactiveVariant} label={`Other items: ${inactiveVariant}`}>
          <TopNav
            aria-label={`${title(variant)}, ${inactiveVariant}`}
            activeVariant={variant}
            inactiveVariant={inactiveVariant}
          >
            <TopNav.Item href="#overview" current leftIcon={<IconPlus />} secondaryText="12">
              Overview
            </TopNav.Item>
            <TopNav.Item href="#projects" leftIcon={<IconPlus />} secondaryText="4">
              Projects
            </TopNav.Item>
            <TopNav.Item href="#activity">Activity</TopNav.Item>
            <TopNav.Item href="#reports" rightIcon={<IconArrowRight />}>
              Reports
            </TopNav.Item>
          </TopNav>
        </Labeled>
      ))}
    </Stack>
  ),
}));

export default defineStories<TopNavProps>({
  title: 'TopNav',
  level: 'molecules',
  component: TopNav,
  description:
    'Horizontal navigation between the main sections of a site or an app: a nav landmark holding a list of links. Five sizes; the current item takes one of six active looks, the others are plain or outlined.',
  usage: [
    'Use it for a handful of top-level destinations that fit on one row. It does not wrap, scroll or collapse: on narrow screens swap it for another pattern, such as MobileNav.',
    'Mark exactly one item as current: it is painted with the active variant and announced as the current page. Give the navigation an aria-label ("Main", "Account") so it can be told apart from other landmarks.',
    'Items are links. With a router, keep its link component through asChild: <TopNav.Item asChild current><Link to="/">Home</Link></TopNav.Item>. For actions that do not navigate use a Button, and for switching views in place use Tabs.',
    'An item with only an icon needs an accessible name: pass aria-label.',
  ],
  figma: { page: 'Top Navigation', components: ['Top_nav', 'Top_nav_item'] },
  args: {
    'aria-label': 'Main',
    size: 'md',
    activeVariant: 'primary-light',
    inactiveVariant: 'default',
    children: items,
  },
  controls: {
    size: { type: 'radio', options: topNavSizes },
    activeVariant: { type: 'select', options: topNavActiveVariants },
    inactiveVariant: { type: 'radio', options: topNavInactiveVariants },
    'aria-label': { type: 'text', description: 'Names the landmark for assistive technology.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Sizes',
      description:
        'xs 24px, sm 32px, md 40px, lg 48px, xl 56px. Paddings, radius, icon size, type scale and the gap between items follow.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {topNavSizes.map((size) => (
            <Labeled key={size} label={size}>
              <TopNav aria-label={`Size ${size}`} size={size}>
                <TopNav.Item href="#overview" current leftIcon={<IconPlus />}>
                  Overview
                </TopNav.Item>
                <TopNav.Item href="#projects" secondaryText="4">
                  Projects
                </TopNav.Item>
                <TopNav.Item href="#profile" imageSrc={avatar}>
                  Profile
                </TopNav.Item>
                <TopNav.Item href="#reports" rightIcon={<IconArrowRight />}>
                  Reports
                </TopNav.Item>
              </TopNav>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Item content',
      description:
        'Every part of an item is optional: icon or image before the label, secondary text, icon after it. An icon-only item takes its name from aria-label.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Text only">
            <TopNav aria-label="Text only">{items}</TopNav>
          </Labeled>
          <Labeled label="Icons, image and secondary text">
            <TopNav aria-label="With content">
              <TopNav.Item href="#overview" current leftIcon={<IconPlus />}>
                Left icon
              </TopNav.Item>
              <TopNav.Item href="#projects" rightIcon={<IconArrowRight />}>
                Right icon
              </TopNav.Item>
              <TopNav.Item href="#profile" imageSrc={avatar}>
                Image
              </TopNav.Item>
              <TopNav.Item href="#inbox" secondaryText="12">
                Secondary text
              </TopNav.Item>
            </TopNav>
          </Labeled>
          <Labeled label="Icon only">
            <TopNav aria-label="Icon only">
              <TopNav.Item href="#add" current aria-label="Add" leftIcon={<IconPlus />} />
              <TopNav.Item href="#next" aria-label="Next" leftIcon={<IconArrowRight />} />
            </TopNav>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Mixed items',
      description:
        'An item can override the variants of the navigation, e.g. one outlined entry next to plain ones.',
      controls: false,
      render: () => (
        <TopNav aria-label="Mixed">
          <TopNav.Item href="#overview" current>
            Overview
          </TopNav.Item>
          <TopNav.Item href="#projects">Projects</TopNav.Item>
          <TopNav.Item href="#activity">Activity</TopNav.Item>
          <TopNav.Item href="#sign-in" inactiveVariant="outlined" rightIcon={<IconArrowRight />}>
            Sign in
          </TopNav.Item>
        </TopNav>
      ),
    },
    {
      name: 'As router link',
      description:
        'asChild keeps the link component of a router and its client-side navigation while looking like an item.',
      controls: false,
      render: () => (
        <TopNav aria-label="Router">
          <TopNav.Item asChild current leftIcon={<IconPlus />}>
            <RouterLink to="#overview">Overview</RouterLink>
          </TopNav.Item>
          <TopNav.Item asChild>
            <RouterLink to="#projects">Projects</RouterLink>
          </TopNav.Item>
          <TopNav.Item asChild secondaryText="4">
            <RouterLink to="#activity">Activity</RouterLink>
          </TopNav.Item>
        </TopNav>
      ),
    },
  ],
});
