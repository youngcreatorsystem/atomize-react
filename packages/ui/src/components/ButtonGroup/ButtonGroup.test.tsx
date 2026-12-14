import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Button } from '../Button';
import { IconButton } from '../IconButton';
import { ButtonGroup, buttonGroupSizes, buttonGroupVariants } from './ButtonGroup';

describe('ButtonGroup', () => {
  it('renders a div around its buttons, and no group role without a name', () => {
    render(
      <ButtonGroup data-testid="group">
        <Button>Day</Button>
        <Button>Week</Button>
        <Button>Month</Button>
      </ButtonGroup>,
    );
    const group = screen.getByTestId('group');
    expect(group.tagName).toBe('DIV');
    expect(group).not.toHaveAttribute('role');
    expect(screen.getAllByRole('button').map((button) => button.textContent)).toEqual([
      'Day',
      'Week',
      'Month',
    ]);
  });

  it('is a group when it is labelled', () => {
    const { rerender } = render(
      <ButtonGroup aria-label="Period">
        <Button>Day</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole('group', { name: 'Period' })).toBeInTheDocument();

    rerender(
      <>
        <span id="period">Period</span>
        <ButtonGroup aria-labelledby="period">
          <Button>Day</Button>
        </ButtonGroup>
      </>,
    );
    expect(screen.getByRole('group', { name: 'Period' })).toBeInTheDocument();
  });

  it('applies defaults: combined, md, tertiary buttons', () => {
    render(
      <ButtonGroup data-testid="group">
        <Button>Day</Button>
        <Button>Week</Button>
      </ButtonGroup>,
    );
    expect(screen.getByTestId('group')).toHaveClass('root', 'combined', 'md');
    for (const button of screen.getAllByRole('button')) expect(button).toHaveClass('tertiary', 'md');
  });

  it.each(buttonGroupVariants)('renders the %s variant', (variant) => {
    render(
      <ButtonGroup data-testid="group" variant={variant}>
        <Button>Day</Button>
      </ButtonGroup>,
    );
    const expected = variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    expect(screen.getByTestId('group')).toHaveClass(expected);
  });

  it.each(buttonGroupSizes)('renders the %s size and sizes its buttons', (size) => {
    render(
      <ButtonGroup data-testid="group" size={size}>
        <Button>Day</Button>
        <Button size="xl">Week</Button>
        <IconButton aria-label="Add">
          <IconPlus />
        </IconButton>
      </ButtonGroup>,
    );
    expect(screen.getByTestId('group')).toHaveClass(size);
    for (const button of screen.getAllByRole('button')) expect(button).toHaveClass(size);
    if (size !== 'xl') expect(screen.getByRole('button', { name: 'Week' })).not.toHaveClass('xl');
  });

  it('keeps the variant a button asks for', () => {
    render(
      <ButtonGroup>
        <Button variant="primary">Save</Button>
        <Button>Cancel</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass('primary');
    expect(screen.getByRole('button', { name: 'Save' })).not.toHaveClass('tertiary');
    expect(screen.getByRole('button', { name: 'Cancel' })).toHaveClass('tertiary');
  });

  it('keeps the other props of its buttons', () => {
    render(
      <ButtonGroup>
        <Button tone="danger" leftIcon={<IconPlus data-testid="icon" />} aria-pressed="true">
          Delete
        </Button>
      </ButtonGroup>,
    );
    const button = screen.getByRole('button', { name: 'Delete' });
    expect(button).toHaveClass('tertiary', 'toned', 'danger');
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toContainElement(screen.getByTestId('icon'));
  });

  it('skips empty children and keeps other content as it is', () => {
    render(
      <ButtonGroup data-testid="group">
        {null}
        {false}
        <Button>Day</Button>
        text
      </ButtonGroup>,
    );
    const group = screen.getByTestId('group');
    expect(group.children).toHaveLength(1);
    expect(group).toHaveTextContent('Daytext');
  });

  it('opens fragments, so the buttons inside them are sized too', () => {
    render(
      <ButtonGroup size="lg">
        <Button>Day</Button>
        <>
          <Button>Week</Button>
          <>
            <Button variant="primary">Month</Button>
          </>
        </>
      </ButtonGroup>,
    );
    for (const button of screen.getAllByRole('button')) expect(button).toHaveClass('lg');
    expect(screen.getByRole('button', { name: 'Week' })).toHaveClass('tertiary');
    expect(screen.getByRole('button', { name: 'Month' })).toHaveClass('primary');
  });

  it('leaves every button reachable and operable with mouse and keyboard', async () => {
    const user = userEvent.setup();
    const onDay = vi.fn();
    const onWeek = vi.fn();
    render(
      <ButtonGroup>
        <Button onClick={onDay}>Day</Button>
        <Button onClick={onWeek}>Week</Button>
      </ButtonGroup>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Day' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Week' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onWeek).toHaveBeenCalledTimes(2);

    await user.click(screen.getByRole('button', { name: 'Day' }));
    expect(onDay).toHaveBeenCalledTimes(1);
  });

  it('skips a disabled button', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ButtonGroup>
        <Button disabled onClick={onClick}>
          Day
        </Button>
        <Button>Week</Button>
      </ButtonGroup>,
    );
    await user.click(screen.getByRole('button', { name: 'Day' }));
    expect(onClick).not.toHaveBeenCalled();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Week' })).toHaveFocus();
  });

  it('merges className, forwards other props and the ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ButtonGroup ref={ref} className="custom" id="period" data-testid="group">
        <Button>Day</Button>
      </ButtonGroup>,
    );
    const group = screen.getByTestId('group');
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('root', 'custom');
    expect(group).toHaveAttribute('id', 'period');
  });

  it('lets an explicit role win', () => {
    render(
      <ButtonGroup role="toolbar" aria-label="Formatting">
        <Button>Bold</Button>
      </ButtonGroup>,
    );
    expect(screen.getByRole('toolbar', { name: 'Formatting' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <ButtonGroup aria-label="Period">
          <Button aria-pressed="true">Day</Button>
          <Button aria-pressed="false">Week</Button>
          <Button disabled>Month</Button>
        </ButtonGroup>
        <ButtonGroup variant="spaced-out">
          <Button>Back</Button>
          <Button variant="primary">Continue</Button>
        </ButtonGroup>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
