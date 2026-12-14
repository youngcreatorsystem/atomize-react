import { createRef, forwardRef, type AnchorHTMLAttributes } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import {
  MobileNav,
  MobileNavItem,
  mobileNavActiveVariants,
  mobileNavDefaultSizes,
  mobileNavSizes,
  mobileNavVariants,
  type MobileNavActiveVariant,
} from './MobileNav';

const activeClass: Record<MobileNavActiveVariant, string> = {
  primary: 'primary',
  'primary-light': 'primaryLight',
  'primary-naked': 'primaryNaked',
  neutral: 'neutral',
  default: 'active',
  naked: 'naked',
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

describe('MobileNav', () => {
  it('renders a navigation landmark holding a list of links', () => {
    render(
      <MobileNav aria-label="Main">
        <MobileNav.Item href="#home" current icon={<IconPlus />}>
          Home
        </MobileNav.Item>
        <MobileNav.Item href="#search" icon={<IconPlus />}>
          Search
        </MobileNav.Item>
        <MobileNav.Item href="#profile" icon={<IconPlus />}>
          Profile
        </MobileNav.Item>
      </MobileNav>,
    );
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav.tagName).toBe('NAV');
    const list = within(nav).getByRole('list');
    expect(list.tagName).toBe('UL');
    expect(within(list).getAllByRole('listitem')).toHaveLength(3);
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Home', 'Search', 'Profile']);
    for (const link of links) {
      expect(link.tagName).toBe('A');
      expect(link.parentElement?.tagName).toBe('LI');
    }
  });

  it('applies defaults: default bar, lg, current item in the plain active look', () => {
    render(
      <MobileNav aria-label="Main">
        <MobileNav.Item href="#home" current>
          Home
        </MobileNav.Item>
        <MobileNav.Item href="#search">Search</MobileNav.Item>
      </MobileNav>,
    );
    expect(screen.getByRole('navigation')).toHaveClass('root', 'default', 'lg');
    const home = screen.getByRole('link', { name: 'Home' });
    expect(home).toHaveClass('link', 'lg', 'active');
    expect(home).not.toHaveClass('inactive');
    const other = screen.getByRole('link', { name: 'Search' });
    expect(other).toHaveClass('link', 'lg', 'inactive');
    expect(other).not.toHaveClass(...activeClasses);
  });

  it('exposes the current item with aria-current="page" and no other', () => {
    render(
      <MobileNav aria-label="Main">
        <MobileNav.Item href="#home">Home</MobileNav.Item>
        <MobileNav.Item href="#search" current>
          Search
        </MobileNav.Item>
      </MobileNav>,
    );
    expect(screen.getByRole('link', { name: 'Search' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
  });

  it.each(mobileNavVariants)('renders the %s variant', (variant) => {
    render(
      <MobileNav aria-label="Main" variant={variant}>
        <MobileNav.Item href="#home" current>
          Home
        </MobileNav.Item>
      </MobileNav>,
    );
    const nav = screen.getByRole('navigation');
    expect(nav).toHaveClass(variant);
    expect(nav).not.toHaveClass(...mobileNavVariants.filter((other) => other !== variant));
  });

  it.each(mobileNavSizes)('renders the floating variant in the %s size, on the bar and its items', (size) => {
    render(
      <MobileNav aria-label="Main" variant="floating" size={size}>
        <MobileNav.Item href="#home" current>
          Home
        </MobileNav.Item>
        <MobileNav.Item href="#search">Search</MobileNav.Item>
      </MobileNav>,
    );
    expect(screen.getByRole('navigation')).toHaveClass('floating', size);
    for (const link of screen.getAllByRole('link')) expect(link).toHaveClass(size);
  });

  it.each(mobileNavDefaultSizes)('renders the default variant in the %s size', (size) => {
    render(
      <MobileNav aria-label="Main" variant="default" size={size}>
        <MobileNav.Item href="#home">Home</MobileNav.Item>
      </MobileNav>,
    );
    expect(screen.getByRole('navigation')).toHaveClass('default', size);
    expect(screen.getByRole('link')).toHaveClass(size);
  });

  it('falls back to lg for a size the default variant does not have', () => {
    // Reachable only from untyped callers (plain JS, spread of unknown props).
    const props = { variant: 'default', size: 'md' } as unknown as { variant: 'default' };
    render(
      <MobileNav aria-label="Main" {...props}>
        <MobileNav.Item href="#home">Home</MobileNav.Item>
      </MobileNav>,
    );
    expect(screen.getByRole('navigation')).toHaveClass('default', 'lg');
    expect(screen.getByRole('navigation')).not.toHaveClass('md');
    expect(screen.getByRole('link')).toHaveClass('lg');
    expect(screen.getByRole('link')).not.toHaveClass('md');
  });

  it('draws a decorative home indicator in the default variant only, unless turned off', () => {
    const { container, rerender } = render(
      <MobileNav aria-label="Main">
        <MobileNav.Item href="#home">Home</MobileNav.Item>
      </MobileNav>,
    );
    const indicator = container.querySelector('.homeIndicator');
    expect(indicator).toBeInTheDocument();
    expect(indicator).toHaveAttribute('aria-hidden', 'true');
    // It is not part of the list of destinations.
    expect(screen.getByRole('list')).not.toContainElement(indicator as HTMLElement);

    rerender(
      <MobileNav aria-label="Main" homeIndicator={false}>
        <MobileNav.Item href="#home">Home</MobileNav.Item>
      </MobileNav>,
    );
    expect(container.querySelector('.homeIndicator')).toBeNull();

    rerender(
      <MobileNav aria-label="Main" variant="floating">
        <MobileNav.Item href="#home">Home</MobileNav.Item>
      </MobileNav>,
    );
    expect(container.querySelector('.homeIndicator')).toBeNull();
  });

  it.each(mobileNavActiveVariants)('paints the current item with the %s active variant', (variant) => {
    render(
      <MobileNav aria-label="Main" activeVariant={variant}>
        <MobileNav.Item href="#home" current>
          Home
        </MobileNav.Item>
        <MobileNav.Item href="#search">Search</MobileNav.Item>
      </MobileNav>,
    );
    const home = screen.getByRole('link', { name: 'Home' });
    expect(home).toHaveClass(activeClass[variant]);
    expect(home).not.toHaveClass(...activeClasses.filter((other) => other !== activeClass[variant]));
    expect(screen.getByRole('link', { name: 'Search' })).not.toHaveClass(...activeClasses);
  });

  it('lets an item override the active variant of the navigation', () => {
    render(
      <MobileNav aria-label="Main" activeVariant="primary">
        <MobileNav.Item href="#home" current activeVariant="naked">
          Home
        </MobileNav.Item>
        <MobileNav.Item href="#search" activeVariant="neutral">
          Search
        </MobileNav.Item>
      </MobileNav>,
    );
    const home = screen.getByRole('link', { name: 'Home' });
    expect(home).toHaveClass('naked');
    expect(home).not.toHaveClass('primary');
    // The override only matters once the item is current.
    expect(screen.getByRole('link', { name: 'Search' })).toHaveClass('inactive');
    expect(screen.getByRole('link', { name: 'Search' })).not.toHaveClass(...activeClasses);
  });

  it('renders icon, image and label, the visuals above the label', () => {
    render(
      <MobileNav aria-label="Main">
        <MobileNav.Item href="#profile" icon={<IconPlus data-testid="icon" />} imageSrc="/avatar.png">
          Profile
        </MobileNav.Item>
      </MobileNav>,
    );
    const link = screen.getByRole('link', { name: 'Profile' });
    const icon = within(link).getByTestId('icon');
    const image = link.querySelector('img') as HTMLImageElement;
    const label = within(link).getByText('Profile');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(image).toHaveAttribute('src', '/avatar.png');
    expect(image).toHaveAttribute('alt', '');
    const follows = (a: Element, b: Element) =>
      Boolean(a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING);
    expect(follows(image, label)).toBe(true);
    expect(follows(icon, label)).toBe(true);
  });

  it('renders an icon-only item named by aria-label', () => {
    render(
      <MobileNav aria-label="Main">
        <MobileNav.Item href="#add" aria-label="Add" icon={<IconPlus data-testid="icon" />} />
      </MobileNav>,
    );
    const link = screen.getByRole('link', { name: 'Add' });
    expect(link).toContainElement(screen.getByTestId('icon'));
    expect(link).toHaveTextContent('');
  });

  it('follows links on click and Enter, in document order with Tab', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <MobileNav aria-label="Main">
        <MobileNav.Item href="#home" current onClick={onClick}>
          Home
        </MobileNav.Item>
        <MobileNav.Item href="#search" onClick={onClick}>
          Search
        </MobileNav.Item>
      </MobileNav>,
    );
    await user.click(screen.getByRole('link', { name: 'Search' }));
    expect(onClick).toHaveBeenCalledTimes(1);

    await user.tab({ shift: true });
    expect(screen.getByRole('link', { name: 'Home' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('link', { name: 'Search' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('forwards ref, className and native attributes on the navigation', () => {
    const ref = createRef<HTMLElement>();
    render(
      <MobileNav ref={ref} className="custom" aria-label="Main" id="mobile-nav" data-section="footer">
        <MobileNav.Item href="#home">Home</MobileNav.Item>
      </MobileNav>,
    );
    const nav = screen.getByRole('navigation');
    expect(ref.current).toBe(nav);
    expect(nav).toHaveClass('custom', 'root');
    expect(nav).toHaveAttribute('id', 'mobile-nav');
    expect(nav).toHaveAttribute('data-section', 'footer');
  });

  it('forwards ref, className and native attributes of an item to its link', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <MobileNav aria-label="Main">
        <MobileNav.Item
          ref={ref}
          className="custom"
          href="#docs"
          target="_blank"
          rel="noreferrer"
          data-id="docs"
        >
          Docs
        </MobileNav.Item>
      </MobileNav>,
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
      <MobileNav aria-label="Main" variant="floating" size="md" activeVariant="primary-light">
        <MobileNav.Item asChild current ref={ref} className="custom" icon={<IconPlus data-testid="icon" />}>
          <RouterLink to="#home">Home</RouterLink>
        </MobileNav.Item>
        <MobileNav.Item asChild>
          <RouterLink to="#search">Search</RouterLink>
        </MobileNav.Item>
      </MobileNav>,
    );
    const home = screen.getByRole('link', { name: 'Home' });
    expect(home).toHaveAttribute('data-router-link');
    expect(home).toHaveAttribute('href', '#home');
    expect(home).toHaveAttribute('aria-current', 'page');
    expect(home).toHaveClass('link', 'md', 'primaryLight', 'custom');
    expect(home).toContainElement(screen.getByTestId('icon'));
    expect(home.parentElement?.tagName).toBe('LI');
    expect(ref.current).toBe(home);

    const search = screen.getByRole('link', { name: 'Search' });
    expect(search).toHaveAttribute('href', '#search');
    expect(search).not.toHaveAttribute('aria-current');
    expect(screen.getAllByRole('link')).toHaveLength(2);
  });

  it('exposes the item as a static member and as a named export', () => {
    expect(MobileNav.Item).toBe(MobileNavItem);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <MobileNav aria-label="Main">
          <MobileNav.Item href="#home" current icon={<IconPlus />}>
            Home
          </MobileNav.Item>
          <MobileNav.Item href="#profile" imageSrc="/avatar.png">
            Profile
          </MobileNav.Item>
          <MobileNav.Item href="#add" aria-label="Add" icon={<IconPlus />} />
        </MobileNav>
        <MobileNav aria-label="Shortcuts" variant="floating" size="md" activeVariant="primary">
          <MobileNav.Item asChild current icon={<IconPlus />}>
            <RouterLink to="#wallet">Wallet</RouterLink>
          </MobileNav.Item>
          <MobileNav.Item href="#settings" icon={<IconPlus />}>
            Settings
          </MobileNav.Item>
        </MobileNav>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
