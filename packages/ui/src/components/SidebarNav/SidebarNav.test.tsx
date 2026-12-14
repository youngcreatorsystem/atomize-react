import { createRef, forwardRef, type AnchorHTMLAttributes } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import {
  SidebarNav,
  SidebarNavItem,
  sidebarNavActiveVariants,
  sidebarNavSizes,
  type SidebarNavActiveVariant,
  type SidebarNavSize,
} from './SidebarNav';

const activeClass: Record<SidebarNavActiveVariant, string> = {
  primary: 'primary',
  'primary-light': 'primaryLight',
  secondary: 'secondary',
  tertiary: 'tertiary',
  default: 'active',
  neutral: 'neutral',
};
const activeClasses = Object.values(activeClass);

/** Size of the nested Tag for each item size, as Figma draws it. */
const tagSize: Record<SidebarNavSize, string> = { sm: 'xs', md: 'sm', lg: 'sm', xl: 'md' };
/** Variant of the nested Tag on the current item, as Figma draws it. */
const currentTagClass: Record<SidebarNavActiveVariant, string> = {
  primary: 'tertiary',
  'primary-light': 'primaryLight',
  secondary: 'tertiary',
  tertiary: 'tertiary',
  default: 'secondary',
  neutral: 'tertiary',
};

/** Stands in for a router link: an anchor that takes `to` instead of `href`. */
const RouterLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }>(
  function RouterLink({ to, children, ...rest }, ref) {
    return (
      <a ref={ref} href={to} data-router-link="" {...rest}>
        {children}
      </a>
    );
  },
);

describe('SidebarNav', () => {
  it('renders a navigation landmark holding a list of links', () => {
    render(
      <SidebarNav aria-label="Workspace">
        <SidebarNav.Item href="#home" current>
          Home
        </SidebarNav.Item>
        <SidebarNav.Item href="#projects">Projects</SidebarNav.Item>
        <SidebarNav.Item href="#settings">Settings</SidebarNav.Item>
      </SidebarNav>,
    );
    const nav = screen.getByRole('navigation', { name: 'Workspace' });
    expect(nav.tagName).toBe('NAV');
    const list = within(nav).getByRole('list');
    expect(list.tagName).toBe('UL');
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Home', 'Projects', 'Settings']);
    for (const link of links) {
      expect(link.tagName).toBe('A');
      expect(link.parentElement?.tagName).toBe('LI');
    }
  });

  it('applies defaults: md, current item primary-light, the others plain', () => {
    render(
      <SidebarNav aria-label="Workspace">
        <SidebarNav.Item href="#home" current>
          Home
        </SidebarNav.Item>
        <SidebarNav.Item href="#projects">Projects</SidebarNav.Item>
      </SidebarNav>,
    );
    expect(screen.getByRole('navigation')).toHaveClass('root', 'md');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass('link', 'md', 'primaryLight');
    const other = screen.getByRole('link', { name: 'Projects' });
    expect(other).toHaveClass('link', 'md');
    expect(other).not.toHaveClass(...activeClasses);
  });

  it('exposes the current item with aria-current="page" and no other', () => {
    render(
      <SidebarNav aria-label="Workspace">
        <SidebarNav.Item href="#home">Home</SidebarNav.Item>
        <SidebarNav.Item href="#projects" current>
          Projects
        </SidebarNav.Item>
      </SidebarNav>,
    );
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it.each(sidebarNavSizes)('renders the %s size on the navigation, its items and their tags', (size) => {
    render(
      <SidebarNav aria-label="Workspace" size={size}>
        <SidebarNav.Item href="#home" current>
          Home
        </SidebarNav.Item>
        <SidebarNav.Item href="#inbox" tag="New">
          Inbox
        </SidebarNav.Item>
      </SidebarNav>,
    );
    expect(screen.getByRole('navigation')).toHaveClass(size);
    for (const link of screen.getAllByRole('link')) expect(link).toHaveClass(size);
    expect(screen.getByText('New').closest('.root')).toHaveClass(tagSize[size], 'tertiary');
  });

  it.each(sidebarNavActiveVariants)(
    'paints the current item and its tag for the %s active variant',
    (variant) => {
      render(
        <SidebarNav aria-label="Workspace" activeVariant={variant}>
          <SidebarNav.Item href="#home" current tag="Now">
            Home
          </SidebarNav.Item>
          <SidebarNav.Item href="#inbox" tag="New">
            Inbox
          </SidebarNav.Item>
        </SidebarNav>,
      );
      expect(screen.getByRole('link', { name: 'Home Now' })).toHaveClass(activeClass[variant]);
      expect(screen.getByRole('link', { name: 'Inbox New' })).not.toHaveClass(...activeClasses);
      expect(screen.getByText('Now').closest('.root')).toHaveClass(currentTagClass[variant]);
      // Items that are not current always carry a tertiary tag.
      expect(screen.getByText('New').closest('.root')).toHaveClass('tertiary');
    },
  );

  it('lets an item override the active variant of the navigation', () => {
    render(
      <SidebarNav aria-label="Workspace" activeVariant="primary">
        <SidebarNav.Item href="#home" current activeVariant="default" tag="3">
          Home
        </SidebarNav.Item>
        <SidebarNav.Item href="#inbox" activeVariant="neutral">
          Inbox
        </SidebarNav.Item>
      </SidebarNav>,
    );
    const home = screen.getByRole('link', { name: 'Home 3' });
    expect(home).toHaveClass('active');
    expect(home).not.toHaveClass('primary');
    expect(screen.getByText('3').closest('.root')).toHaveClass('secondary');
    // The override only matters once the item is current.
    expect(screen.getByRole('link', { name: 'Inbox' })).not.toHaveClass(...activeClasses);
  });

  it('renders secondary text, icons and tag, in the order Figma draws them', () => {
    render(
      <SidebarNav aria-label="Workspace">
        <SidebarNav.Item
          href="#inbox"
          secondaryText="Unread"
          leftIcon={<IconPlus data-testid="left" />}
          rightIcon={<IconPlus data-testid="right" />}
          tag="12"
        >
          Inbox
        </SidebarNav.Item>
      </SidebarNav>,
    );
    const link = screen.getByRole('link', { name: 'Inbox Unread 12' });
    const left = within(link).getByTestId('left');
    const right = within(link).getByTestId('right');
    const tag = within(link).getByText('12');
    expect(left).toHaveAttribute('aria-hidden', 'true');
    const follows = (a: Element, b: Element) =>
      Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(follows(left, within(link).getByText('Inbox'))).toBe(true);
    expect(follows(within(link).getByText('Inbox'), within(link).getByText('Unread'))).toBe(true);
    expect(follows(within(link).getByText('Unread'), right)).toBe(true);
    expect(follows(right, tag)).toBe(true);
  });

  it('renders no tag when the slot is empty', () => {
    render(
      <SidebarNav aria-label="Workspace">
        <SidebarNav.Item href="#inbox">Inbox</SidebarNav.Item>
      </SidebarNav>,
    );
    expect(screen.getByRole('link', { name: 'Inbox' }).querySelector('.tag')).toBeNull();
  });

  it('renders an icon-only item named by aria-label', () => {
    render(
      <SidebarNav aria-label="Workspace">
        <SidebarNav.Item href="#add" aria-label="Add" leftIcon={<IconPlus data-testid="icon" />} />
      </SidebarNav>,
    );
    const link = screen.getByRole('link', { name: 'Add' });
    expect(link).toContainElement(screen.getByTestId('icon'));
    expect(link).toHaveTextContent('');
  });

  it('follows links on click and Enter, in document order with Tab', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <SidebarNav aria-label="Workspace">
        <SidebarNav.Item href="#home" current onClick={onClick}>
          Home
        </SidebarNav.Item>
        <SidebarNav.Item href="#projects" onClick={onClick} tag="4">
          Projects
        </SidebarNav.Item>
      </SidebarNav>,
    );
    // A click on the nested tag is a click on the link.
    await user.click(screen.getByText('4'));
    expect(onClick).toHaveBeenCalledTimes(1);

    await user.tab({ shift: true });
    expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Projects 4' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('forwards ref, className and native attributes on the navigation', () => {
    const ref = createRef<HTMLElement>();
    render(
      <SidebarNav ref={ref} className="custom" aria-label="Workspace" id="side-nav" data-section="aside">
        <SidebarNav.Item href="#home">Home</SidebarNav.Item>
      </SidebarNav>,
    );
    const nav = screen.getByRole('navigation');
    expect(ref.current).toBe(nav);
    expect(nav).toHaveClass('custom', 'root');
    expect(nav).toHaveAttribute('id', 'side-nav');
    expect(nav).toHaveAttribute('data-section', 'aside');
  });

  it('forwards ref, className and native attributes of an item to its link', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <SidebarNav aria-label="Workspace">
        <SidebarNav.Item
          ref={ref}
          className="custom"
          href="#docs"
          target="_blank"
          rel="noreferrer"
          data-id="docs"
        >
          Docs
        </SidebarNav.Item>
      </SidebarNav>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(ref.current).toBe(link);
    expect(link).toHaveClass('custom', 'link');
    expect(link).toHaveAttribute('href', '#docs');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noreferrer');
    expect(link).toHaveAttribute('data-id', 'docs');
  });

  it('renders the child element with asChild, keeping structure, styles and current state', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <SidebarNav aria-label="Workspace" activeVariant="tertiary">
        <SidebarNav.Item
          asChild
          current
          ref={ref}
          className="custom"
          leftIcon={<IconPlus data-testid="icon" />}
          tag="2"
        >
          <RouterLink to="#home">Home</RouterLink>
        </SidebarNav.Item>
        <SidebarNav.Item asChild secondaryText="Soon">
          <RouterLink to="#docs">Docs</RouterLink>
        </SidebarNav.Item>
      </SidebarNav>,
    );
    const home = screen.getByRole('link', { name: 'Home 2' });
    expect(home).toHaveAttribute('data-router-link');
    expect(home).toHaveAttribute('href', '#home');
    expect(home).toHaveAttribute('aria-current', 'page');
    expect(home).toHaveClass('link', 'md', 'tertiary', 'custom');
    expect(home).toContainElement(screen.getByTestId('icon'));
    expect(home.parentElement?.tagName).toBe('LI');
    expect(ref.current).toBe(home);

    const docs = screen.getByRole('link', { name: 'Docs Soon' });
    expect(docs).toHaveAttribute('href', '#docs');
    expect(docs).not.toHaveAttribute('aria-current');
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('exposes the item as a static member and as a named export', () => {
    expect(SidebarNav.Item).toBe(SidebarNavItem);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <SidebarNav aria-label="Workspace">
          <SidebarNav.Item href="#home" current leftIcon={<IconPlus />} tag="3">
            Home
          </SidebarNav.Item>
          <SidebarNav.Item href="#docs" secondaryText="Soon" rightIcon={<IconPlus />}>
            Docs
          </SidebarNav.Item>
          <SidebarNav.Item href="#add" aria-label="Add" leftIcon={<IconPlus />} />
        </SidebarNav>
        <SidebarNav aria-label="Account" size="xl" activeVariant="primary">
          <SidebarNav.Item asChild current>
            <RouterLink to="#profile">Profile</RouterLink>
          </SidebarNav.Item>
          <SidebarNav.Item href="#billing" tag="New">
            Billing
          </SidebarNav.Item>
        </SidebarNav>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
