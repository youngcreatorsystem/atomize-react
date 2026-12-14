import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconSearch } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { IconButton, iconButtonSizes, iconButtonVariants } from './IconButton';

describe('IconButton', () => {
  it('renders a button named by aria-label, with a decorative icon', () => {
    render(
      <IconButton aria-label="Search">
        <IconSearch data-testid="icon" />
      </IconButton>,
    );
    const button = screen.getByRole('button', { name: 'Search' });
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('root', 'iconOnly', 'primary', 'md');
    expect(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true');
    expect(button).toHaveTextContent('');
  });

  it.each(iconButtonVariants)('applies the %s variant', (variant) => {
    render(
      <IconButton aria-label="Search" variant={variant}>
        <IconSearch />
      </IconButton>,
    );
    const className = variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    expect(screen.getByRole('button')).toHaveClass(className);
  });

  it.each(iconButtonSizes)('applies the %s size', (size) => {
    render(
      <IconButton aria-label="Search" size={size}>
        <IconSearch />
      </IconButton>,
    );
    expect(screen.getByRole('button')).toHaveClass(size);
  });

  it('merges className and forwards other props and the ref', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <IconButton ref={ref} aria-label="Search" className="custom" data-testid="x" aria-pressed="true">
        <IconSearch />
      </IconButton>,
    );
    const button = screen.getByTestId('x');
    expect(button).toHaveClass('iconOnly', 'custom');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(ref.current).toBe(button);
  });

  it('fires onClick with mouse and keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButton aria-label="Search" onClick={onClick}>
        <IconSearch />
      </IconButton>,
    );
    await user.click(screen.getByRole('button'));
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('does nothing when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButton aria-label="Search" disabled onClick={onClick}>
        <IconSearch />
      </IconButton>,
    );
    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders a link with asChild, keeping the icon and the name', () => {
    render(
      <IconButton asChild aria-label="Search the docs">
        <a href="/search">
          <IconSearch data-testid="icon" />
        </a>
      </IconButton>,
    );
    const link = screen.getByRole('link', { name: 'Search the docs' });
    expect(link).toHaveAttribute('href', '/search');
    expect(link).toHaveClass('root', 'iconOnly');
    expect(link).toContainElement(screen.getByTestId('icon'));
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <IconButton aria-label="Search">
          <IconSearch />
        </IconButton>
        <IconButton aria-label="Search, disabled" variant="secondary" disabled>
          <IconSearch />
        </IconButton>
        <IconButton asChild aria-label="Search the docs" variant="quaternary">
          <a href="/search">
            <IconSearch />
          </a>
        </IconButton>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
