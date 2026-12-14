import { createRef, forwardRef, type AnchorHTMLAttributes } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import {
  TopNav,
  TopNavItem,
  topNavActiveVariants,
  topNavInactiveVariants,
  topNavSizes,
  type TopNavActiveVariant,
} from './TopNav';

const activeClass: Record<TopNavActiveVariant, string> = {
  primary: 'primary',
  'primary-light': 'primaryLight',
  secondary: 'secondary',
  default: 'active',
  naked: 'naked',
  neutral: 'neutral',
};
const activeClasses = Object.values(activeClass);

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

describe('TopNav', () => {
  it('renders a navigation landmark holding a list of links', () => {
    render(
      <TopNav aria-label="Main">
        <TopNav.Item href="#home" current>
          Home
        </TopNav.Item>
        <TopNav.Item href="#docs">Docs</TopNav.Item>
        <TopNav.Item href="#pricing">Pricing</TopNav.Item>
      </TopNav>,
    );
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav.tagName).toBe('NAV');
    const list = within(nav).getByRole('list');
    expect(list.tagName).toBe('UL');
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Home', 'Docs', 'Pricing']);
    for (const link of links) {
      expect(link.tagName).toBe('A');
      expect(link.parentElement?.tagName).toBe('LI');
    }
  });

  it('applies defaults: md, current item primary-light, the others plain', () => {
    render(
      <TopNav aria-label="Main">
        <TopNav.Item href="#home" current>
          Home
        </TopNav.Item>
        <TopNav.Item href="#docs">Docs</TopNav.Item>
      </TopNav>,
    );
    expect(screen.getByRole('navigation')).toHaveClass('root', 'md');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass('link', 'md', 'primaryLight');
    const other = screen.getByRole('link', { name: 'Docs' });
    expect(other).toHaveClass('link', 'md');
    expect(other).not.toHaveClass('outlined', ...activeClasses);
  });

  it('exposes the current item with aria-current="page" and no other', () => {
    render(
      <TopNav aria-label="Main">
        <TopNav.Item href="#home">Home</TopNav.Item>
        <TopNav.Item href="#docs" current>
          Docs
        </TopNav.Item>
      </TopNav>,
    );
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it.each(topNavSizes)('renders the %s size on the navigation and its items', (size) => {
    render(
      <TopNav aria-label="Main" size={size}>
        <TopNav.Item href="#home" current>
          Home
        </TopNav.Item>
        <TopNav.Item href="#docs">Docs</TopNav.Item>
      </TopNav>,
    );
    expect(screen.getByRole('navigation')).toHaveClass(size);
    for (const link of screen.getAllByRole('link')) expect(link).toHaveClass(size);
  });

  it.each(topNavActiveVariants)('paints the current item with the %s active variant', (variant) => {
    render(
      <TopNav aria-label="Main" activeVariant={variant}>
        <TopNav.Item href="#home" current>
          Home
        </TopNav.Item>
        <TopNav.Item href="#docs">Docs</TopNav.Item>
      </TopNav>,
    );
    expect(screen.getByRole('link', { name: 'Home' })).toHaveClass(activeClass[variant]);
    expect(screen.getByRole('link', { name: 'Docs' })).not.toHaveClass(...activeClasses);
  });

  it.each(topNavInactiveVariants)('paints the other items with the %s inactive variant', (variant) => {
    render(
      <TopNav aria-label="Main" inactiveVariant={variant}>
        <TopNav.Item href="#home" current>
          Home
        </TopNav.Item>
        <TopNav.Item href="#docs">Docs</TopNav.Item>
      </TopNav>,
    );
    const other = screen.getByRole('link', { name: 'Docs' });
    if (variant === 'outlined') expect(other).toHaveClass('outlined');
    else expect(other).not.toHaveClass('outlined');
    // The current item never takes the inactive look.
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass('outlined');
  });

  it('lets an item override the variants of the navigation', () => {
    render(
      <TopNav aria-label="Main" activeVariant="primary" inactiveVariant="default">
        <TopNav.Item href="#home" current activeVariant="neutral">
          Home
        </TopNav.Item>
        <TopNav.Item href="#docs" inactiveVariant="outlined">
          Docs
        </TopNav.Item>
        <TopNav.Item href="#pricing">Pricing</TopNav.Item>
      </TopNav>,
    );
    const home = screen.getByRole('link', { name: 'Home' });
    expect(home).toHaveClass('neutral');
    expect(home).not.toHaveClass('primary');
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveClass('outlined');
    expect(screen.getByRole('link', { name: 'Pricing' })).not.toHaveClass('outlined');
  });

  it('renders secondary text, icons and image', () => {
    render(
      <TopNav aria-label="Main">
        <TopNav.Item
          href="#inbox"
          secondaryText="12"
          leftIcon={<IconPlus data-testid="left" />}
          rightIcon={<IconPlus data-testid="right" />}
          imageSrc="/avatar.png"
        >
          Inbox
        </TopNav.Item>
      </TopNav>,
    );
    const link = screen.getByRole('link', { name: 'Inbox 12' });
    expect(within(link).getByText('12')).toBeInTheDocument();
    expect(within(link).getByTestId('left')).toHaveAttribute('aria-hidden', 'true');
    expect(within(link).getByTestId('right')).toBeInTheDocument();
    const image = link.querySelector('img');
    expect(image).toHaveAttribute('src', '/avatar.png');
    expect(image).toHaveAttribute('alt', '');
  });

  it('renders an icon-only item named by aria-label', () => {
    render(
      <TopNav aria-label="Main">
        <TopNav.Item href="#add" aria-label="Add" leftIcon={<IconPlus data-testid="icon" />} />
      </TopNav>,
    );
    const link = screen.getByRole('link', { name: 'Add' });
    expect(link).toContainElement(screen.getByTestId('icon'));
    expect(link).toHaveTextContent('');
  });

  it('follows links on click and Enter, in document order with Tab', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <TopNav aria-label="Main">
        <TopNav.Item href="#home" current onClick={onClick}>
          Home
        </TopNav.Item>
        <TopNav.Item href="#docs" onClick={onClick}>
          Docs
        </TopNav.Item>
      </TopNav>,
    );
    await user.click(screen.getByRole('link', { name: 'Docs' }));
    expect(onClick).toHaveBeenCalledTimes(1);

    await user.tab({ shift: true });
    expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Docs' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('forwards ref, className and native attributes on the navigation', () => {
    const ref = createRef<HTMLElement>();
    render(
      <TopNav ref={ref} className="custom" aria-label="Main" id="main-nav" data-section="header">
        <TopNav.Item href="#home">Home</TopNav.Item>
      </TopNav>,
    );
    const nav = screen.getByRole('navigation');
    expect(ref.current).toBe(nav);
    expect(nav).toHaveClass('custom', 'root');
    expect(nav).toHaveAttribute('id', 'main-nav');
    expect(nav).toHaveAttribute('data-section', 'header');
  });

  it('forwards ref, className and native attributes of an item to its link', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <TopNav aria-label="Main">
        <TopNav.Item
          ref={ref}
          className="custom"
          href="#docs"
          target="_blank"
          rel="noreferrer"
          data-id="docs"
        >
          Docs
        </TopNav.Item>
      </TopNav>,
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
      <TopNav aria-label="Main" activeVariant="secondary">
        <TopNav.Item asChild current ref={ref} className="custom" leftIcon={<IconPlus data-testid="icon" />}>
          <RouterLink to="#home">Home</RouterLink>
        </TopNav.Item>
        <TopNav.Item asChild secondaryText="3">
          <RouterLink to="#docs">Docs</RouterLink>
        </TopNav.Item>
      </TopNav>,
    );
    const home = screen.getByRole('link', { name: 'Home' });
    expect(home).toHaveAttribute('data-router-link');
    expect(home).toHaveAttribute('href', '#home');
    expect(home).toHaveAttribute('aria-current', 'page');
    expect(home).toHaveClass('link', 'md', 'secondary', 'custom');
    expect(home).toContainElement(screen.getByTestId('icon'));
    expect(home.parentElement?.tagName).toBe('LI');
    expect(ref.current).toBe(home);

    const docs = screen.getByRole('link', { name: 'Docs 3' });
    expect(docs).toHaveAttribute('href', '#docs');
    expect(docs).not.toHaveAttribute('aria-current');
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('exposes the item as a static member and as a named export', () => {
    expect(TopNav.Item).toBe(TopNavItem);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <TopNav aria-label="Main">
          <TopNav.Item href="#home" current leftIcon={<IconPlus />}>
            Home
          </TopNav.Item>
          <TopNav.Item href="#docs" secondaryText="12">
            Docs
          </TopNav.Item>
          <TopNav.Item href="#add" aria-label="Add" leftIcon={<IconPlus />} />
        </TopNav>
        <TopNav aria-label="Account" size="sm" activeVariant="primary" inactiveVariant="outlined">
          <TopNav.Item asChild current>
            <RouterLink to="#profile">Profile</RouterLink>
          </TopNav.Item>
          <TopNav.Item href="#billing" imageSrc="/avatar.png">
            Billing
          </TopNav.Item>
        </TopNav>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
