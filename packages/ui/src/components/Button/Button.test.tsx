import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Button, buttonSizes, buttonTonedVariants, buttonVariants } from './Button';

describe('Button', () => {
  it('renders a native button with type="button" by default', () => {
    render(<Button>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAttribute('type', 'button');
  });

  it('applies defaults: primary, md', () => {
    render(<Button>Save</Button>);
    expect(screen.getByRole('button')).toHaveClass('root', 'primary', 'md');
  });

  it.each(buttonVariants)('renders the %s variant', (variant) => {
    render(<Button variant={variant}>Label</Button>);
    const expected = variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    expect(screen.getByRole('button')).toHaveClass(expected);
  });

  it.each(buttonSizes)('renders the %s size', (size) => {
    render(<Button size={size}>Label</Button>);
    expect(screen.getByRole('button')).toHaveClass(size);
  });

  it('ignores a tone on variants that do not support it', () => {
    // Reachable only from untyped callers (plain JS, spread of unknown props).
    const props = { tone: 'danger', variant: 'neutral' } as unknown as { variant: 'neutral' };
    render(<Button {...props}>Label</Button>);
    expect(screen.getByRole('button')).not.toHaveClass('toned');
    expect(screen.getByRole('button')).not.toHaveClass('danger');
  });

  it.each(buttonTonedVariants.flatMap((v) => [['success', v] as const, ['danger', v] as const]))(
    'renders tone %s with variant %s',
    (tone, variant) => {
      render(
        <Button tone={tone} variant={variant}>
          Label
        </Button>,
      );
      expect(screen.getByRole('button')).toHaveClass('toned', tone);
    },
  );

  it('renders secondary text, icons and image', () => {
    render(
      <Button
        secondaryText="12"
        leftIcon={<IconPlus data-testid="left" />}
        rightIcon={<IconPlus data-testid="right" />}
        imageSrc="/avatar.png"
      >
        Add
      </Button>,
    );
    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByTestId('left')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('right')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add 12' })).toBeInTheDocument();
  });

  it('calls onClick on click, Enter and Space', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Go</Button>);
    await user.click(screen.getByRole('button'));
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('is focusable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Button>Go</Button>);
    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
  });

  it('does not fire or take focus when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        Go
      </Button>,
    );
    await user.click(screen.getByRole('button'));
    await user.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).toBeDisabled();
    expect(screen.getByRole('button')).not.toHaveFocus();
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Button ref={ref} className="custom" type="submit" aria-pressed="true">
        Go
      </Button>,
    );
    expect(ref.current).toBe(screen.getByRole('button'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('type', 'submit');
    expect(ref.current).toHaveAttribute('aria-pressed', 'true');
  });

  it('renders the child element with asChild, keeping structure and styles', () => {
    render(
      <Button asChild variant="secondary" rightIcon={<IconPlus data-testid="icon" />}>
        <a href="/docs">Docs</a>
      </Button>,
    );
    const link = screen.getByRole('link', { name: 'Docs' });
    expect(link).toHaveAttribute('href', '/docs');
    expect(link).toHaveClass('root', 'secondary');
    expect(link).toContainElement(screen.getByTestId('icon'));
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('marks an asChild link as aria-disabled', () => {
    render(
      <Button asChild disabled>
        <a href="/docs">Docs</a>
      </Button>,
    );
    expect(screen.getByRole('link')).toHaveAttribute('aria-disabled', 'true');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Button>Default</Button>
        <Button disabled>Disabled</Button>
        <Button tone="danger" variant="tertiary" leftIcon={<IconPlus />}>
          Delete
        </Button>
        <Button aria-label="Add item" leftIcon={<IconPlus />} />
        <Button asChild>
          <a href="/docs">Docs</a>
        </Button>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
