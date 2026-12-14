import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconMinus, IconPlus, IconSearch } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { IconButton } from '../IconButton';
import { IconButtonGroup, iconButtonGroupSizes } from './IconButtonGroup';

describe('IconButtonGroup', () => {
  it('renders a div around its icon buttons, and no group role without a name', () => {
    render(
      <IconButtonGroup data-testid="group">
        <IconButton aria-label="Zoom out">
          <IconMinus />
        </IconButton>
        <IconButton aria-label="Zoom in">
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    const group = screen.getByTestId('group');
    expect(group.tagName).toBe('DIV');
    expect(group).not.toHaveAttribute('role');
    expect(screen.getByRole('button', { name: 'Zoom out' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Zoom in' })).toBeInTheDocument();
  });

  it('is a group when it is labelled', () => {
    render(
      <IconButtonGroup aria-label="Zoom">
        <IconButton aria-label="Zoom in">
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    expect(screen.getByRole('group', { name: 'Zoom' })).toBeInTheDocument();
  });

  it('applies defaults: joined, md, tertiary square buttons', () => {
    render(
      <IconButtonGroup data-testid="group">
        <IconButton aria-label="Zoom in">
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    expect(screen.getByTestId('group')).toHaveClass('root', 'combined', 'md');
    expect(screen.getByRole('button')).toHaveClass('iconOnly', 'tertiary', 'md');
  });

  it('is always joined: Figma draws no spaced-out icon group', () => {
    // Reachable only from untyped callers (plain JS, spread of unknown props).
    const props = { variant: 'spaced-out' } as object;
    render(
      <IconButtonGroup data-testid="group" {...props}>
        <IconButton aria-label="Zoom in">
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    expect(screen.getByTestId('group')).toHaveClass('combined');
    expect(screen.getByTestId('group')).not.toHaveClass('spacedOut');
  });

  it.each(iconButtonGroupSizes)('renders the %s size and sizes its buttons', (size) => {
    render(
      <IconButtonGroup data-testid="group" size={size}>
        <IconButton aria-label="Zoom out">
          <IconMinus />
        </IconButton>
        <IconButton size="xl" aria-label="Zoom in">
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    expect(screen.getByTestId('group')).toHaveClass(size);
    for (const button of screen.getAllByRole('button')) expect(button).toHaveClass(size);
  });

  it('keeps the variant and the icon of each button', () => {
    render(
      <IconButtonGroup>
        <IconButton variant="primary" aria-label="Search">
          <IconSearch data-testid="icon" />
        </IconButton>
        <IconButton aria-label="Zoom in">
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    expect(screen.getByRole('button', { name: 'Search' })).toHaveClass('primary');
    expect(screen.getByRole('button', { name: 'Search' })).toContainElement(screen.getByTestId('icon'));
    expect(screen.getByRole('button', { name: 'Zoom in' })).toHaveClass('tertiary');
  });

  it('leaves every button reachable and operable with mouse and keyboard', async () => {
    const user = userEvent.setup();
    const onOut = vi.fn();
    const onIn = vi.fn();
    render(
      <IconButtonGroup>
        <IconButton aria-label="Zoom out" onClick={onOut}>
          <IconMinus />
        </IconButton>
        <IconButton aria-label="Zoom in" onClick={onIn}>
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Zoom out' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Zoom in' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onIn).toHaveBeenCalledTimes(2);

    await user.click(screen.getByRole('button', { name: 'Zoom out' }));
    expect(onOut).toHaveBeenCalledTimes(1);
  });

  it('skips a disabled button', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <IconButtonGroup>
        <IconButton aria-label="Zoom out" disabled onClick={onClick}>
          <IconMinus />
        </IconButton>
        <IconButton aria-label="Zoom in">
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    await user.click(screen.getByRole('button', { name: 'Zoom out' }));
    expect(onClick).not.toHaveBeenCalled();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Zoom in' })).toHaveFocus();
  });

  it('merges className, forwards other props and the ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <IconButtonGroup ref={ref} className="custom" id="zoom" data-testid="group">
        <IconButton aria-label="Zoom in">
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    const group = screen.getByTestId('group');
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('root', 'custom');
    expect(group).toHaveAttribute('id', 'zoom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <IconButtonGroup aria-label="Zoom">
        <IconButton aria-label="Zoom out">
          <IconMinus />
        </IconButton>
        <IconButton aria-label="Zoom in" disabled>
          <IconPlus />
        </IconButton>
      </IconButtonGroup>,
    );
    await expectNoA11yViolations(container);
  });
});
