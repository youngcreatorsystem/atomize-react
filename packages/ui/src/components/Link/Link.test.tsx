import { createRef, forwardRef, type AnchorHTMLAttributes } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconArrowRight, IconLink } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Link, linkSizes, linkVariants } from './Link';

/** Stand-in for a router link: a component that owns its destination. */
const RouterLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }>(
  function RouterLink({ to, children, ...rest }, ref) {
    return (
      <a ref={ref} href={to} {...rest}>
        {children}
      </a>
    );
  },
);

describe('Link', () => {
  it('renders a native anchor with its href', () => {
    render(<Link href="/docs">Docs</Link>);
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).not.toHaveAttribute('role');
    expect(link).not.toHaveAttribute('aria-disabled');
  });

  it('applies defaults: primary, md', () => {
    render(<Link href="/docs">Docs</Link>);
    expect(screen.getByRole('link')).toHaveClass('root', 'primary', 'md');
  });

  it.each(linkVariants)('renders the %s variant', (variant) => {
    render(
      <Link href="/docs" variant={variant}>
        Docs
      </Link>,
    );
    expect(screen.getByRole('link')).toHaveClass(variant);
  });

  it.each(linkSizes)('renders the %s size', (size) => {
    render(
      <Link href="/docs" size={size}>
        Docs
      </Link>,
    );
    expect(screen.getByRole('link')).toHaveClass(size);
  });

  it('renders the icons around the text, hidden from assistive tech', () => {
    render(
      <Link
        href="/docs"
        leftIcon={<IconLink data-testid="left" />}
        rightIcon={<IconArrowRight data-testid="right" />}
      >
        Docs
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    const [left, text, right] = Array.from(link.children);
    expect(left).toContainElement(screen.getByTestId('left'));
    expect(text).toHaveTextContent('Docs');
    expect(right).toContainElement(screen.getByTestId('right'));
    expect(screen.getByTestId('left')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders no empty slots', () => {
    render(<Link href="/docs">Docs</Link>);
    expect(screen.getByRole('link').children).toHaveLength(1);
  });

  it('takes its name from aria-label when it only has an icon', () => {
    render(<Link href="/docs" aria-label="Documentation" leftIcon={<IconLink />} />);
    const link = screen.getByRole('link', { name: 'Documentation' });
    expect(link.children).toHaveLength(1);
  });

  it('calls onClick on click and on Enter', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
    render(
      <Link href="/docs" onClick={onClick}>
        Docs
      </Link>,
    );
    await user.click(screen.getByRole('link'));
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('is focusable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Link href="/docs">Docs</Link>);
    await user.tab();
    expect(screen.getByRole('link')).toHaveFocus();
  });

  it('is inert when disabled: no href, no focus, no click, announced as a disabled link', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Link href="/docs" disabled onClick={onClick}>
        Docs
      </Link>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link.tagName).toBe('A');
    expect(link).not.toHaveAttribute('href');
    expect(link).toHaveAttribute('aria-disabled', 'true');
    await user.click(link);
    await user.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(link).not.toHaveFocus();
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLAnchorElement>();
    render(
      <Link
        ref={ref}
        className="custom"
        href="https://example.com"
        target="_blank"
        rel="noreferrer"
        data-track="cta"
      >
        Docs
      </Link>,
    );
    expect(ref.current).toBe(screen.getByRole('link'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('target', '_blank');
    expect(ref.current).toHaveAttribute('rel', 'noreferrer');
    expect(ref.current).toHaveAttribute('data-track', 'cta');
  });

  describe('asChild', () => {
    it('renders the child element, keeping structure, styles, props and ref', async () => {
      const user = userEvent.setup();
      const ref = createRef<HTMLAnchorElement>();
      const onClick = vi.fn((event: { preventDefault: () => void }) => event.preventDefault());
      render(
        <Link
          asChild
          ref={ref}
          variant="secondary"
          size="lg"
          rightIcon={<IconArrowRight data-testid="icon" />}
          onClick={onClick}
        >
          <RouterLink to="/pricing">Pricing</RouterLink>
        </Link>,
      );
      const link = screen.getByRole('link', { name: 'Pricing' });
      expect(screen.getAllByRole('link')).toHaveLength(1);
      expect(link).toHaveAttribute('href', '/pricing');
      expect(link).toHaveClass('root', 'secondary', 'lg');
      expect(link).toContainElement(screen.getByTestId('icon'));
      expect(ref.current).toBe(link);
      await user.click(link);
      expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('strips the href of a disabled native anchor', () => {
      render(
        <Link asChild disabled>
          <a href="/pricing">Pricing</a>
        </Link>,
      );
      const link = screen.getByRole('link', { name: 'Pricing' });
      expect(link).not.toHaveAttribute('href');
      expect(link).toHaveAttribute('aria-disabled', 'true');
    });

    it('cancels the navigation of a disabled router link and takes it out of the tab order', async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      const onChildClick = vi.fn((event: { defaultPrevented: boolean }) => event.defaultPrevented);
      render(
        // The wrapper sees the event after the link has handled it, like a router would.
        // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions
        <div onClick={onChildClick}>
          <Link asChild disabled onClick={onClick}>
            <RouterLink to="/pricing">Pricing</RouterLink>
          </Link>
        </div>,
      );
      const link = screen.getByRole('link', { name: 'Pricing' });
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).toHaveAttribute('tabindex', '-1');
      await user.click(link);
      expect(onClick).not.toHaveBeenCalled();
      expect(onChildClick).toHaveReturnedWith(true);
      await user.tab();
      expect(link).not.toHaveFocus();
    });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Link href="/docs">Default</Link>
        <Link href="/docs" variant="secondary" rightIcon={<IconArrowRight />}>
          Secondary
        </Link>
        <Link href="/docs" disabled>
          Disabled
        </Link>
        <Link href="/docs" aria-label="Copy link" leftIcon={<IconLink />} />
        <Link asChild>
          <RouterLink to="/pricing">Router link</RouterLink>
        </Link>
        <Link asChild disabled>
          <RouterLink to="/pricing">Disabled router link</RouterLink>
        </Link>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
