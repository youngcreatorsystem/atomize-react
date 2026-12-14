import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { NavIndicator, navIndicatorCounts } from './NavIndicator';

/** The state of each dot, read from the class Indicator puts on it. */
const states = (root: HTMLElement) =>
  Array.from(root.children, (dot) => (dot.classList.contains('active') ? 'active' : 'inactive'));

describe('NavIndicator', () => {
  it('renders a decorative span, hidden from assistive tech, by default', () => {
    render(<NavIndicator data-testid="nav" />);
    const nav = screen.getByTestId('nav');
    expect(nav.tagName).toBe('SPAN');
    expect(nav).toHaveClass('root');
    expect(nav).toHaveAttribute('aria-hidden', 'true');
    expect(nav).not.toHaveAttribute('role');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('applies defaults: four dots, the first one active, as Figma draws it', () => {
    render(<NavIndicator data-testid="nav" />);
    expect(states(screen.getByTestId('nav'))).toEqual(['active', 'inactive', 'inactive', 'inactive']);
  });

  it.each(navIndicatorCounts)('renders %i dots', (count) => {
    render(<NavIndicator count={count} data-testid="nav" />);
    const nav = screen.getByTestId('nav');
    expect(nav.children).toHaveLength(count);
    expect(states(nav).filter((state) => state === 'active')).toHaveLength(1);
  });

  it.each([0, 1, 2, 3])('draws the dot at position %i as the active pill', (current) => {
    render(<NavIndicator count={4} current={current} data-testid="nav" />);
    const expected = [0, 1, 2, 3].map((index) => (index === current ? 'active' : 'inactive'));
    expect(states(screen.getByTestId('nav'))).toEqual(expected);
  });

  it('uses the hollow pill of Figma for the active dot, never the solid one', () => {
    render(<NavIndicator current={1} data-testid="nav" />);
    for (const dot of screen.getByTestId('nav').children) {
      expect(dot).not.toHaveClass('active2');
    }
  });

  it.each([
    [-1, 0],
    [7, 2],
    [1.9, 1],
    [Number.NaN, 0],
    [Number.POSITIVE_INFINITY, 0],
  ])('brings an out-of-range position (%s) back into the row (%i)', (current, expected) => {
    render(<NavIndicator count={3} current={current} data-testid="nav" />);
    expect(states(screen.getByTestId('nav')).indexOf('active')).toBe(expected);
  });

  it('moves the active dot when the position changes', () => {
    const { rerender } = render(<NavIndicator count={3} current={0} data-testid="nav" />);
    expect(states(screen.getByTestId('nav'))).toEqual(['active', 'inactive', 'inactive']);
    rerender(<NavIndicator count={3} current={2} data-testid="nav" />);
    expect(states(screen.getByTestId('nav'))).toEqual(['inactive', 'inactive', 'active']);
  });

  it('becomes one image with an accessible name when labelled', () => {
    render(<NavIndicator count={4} current={1} label="Slide 2 of 4" />);
    const nav = screen.getByRole('img', { name: 'Slide 2 of 4' });
    expect(nav).not.toHaveAttribute('aria-hidden');
    // The dots stay decorative: the name of the row says it all.
    for (const dot of nav.children) {
      expect(dot).toHaveAttribute('aria-hidden', 'true');
    }
  });

  it('is not a control: nothing in it can be focused', async () => {
    const user = userEvent.setup();
    render(<NavIndicator label="Slide 1 of 4" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('tab')).not.toBeInTheDocument();
    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<NavIndicator ref={ref} className="custom" id="steps" label="Step 1 of 4" aria-live="polite" />);
    const nav = screen.getByRole('img', { name: 'Step 1 of 4' });
    expect(ref.current).toBe(nav);
    expect(nav).toHaveClass('custom', 'root');
    expect(nav).toHaveAttribute('id', 'steps');
    expect(nav).toHaveAttribute('aria-live', 'polite');
  });

  it('lets native attributes win over the ones the component derives', () => {
    render(<NavIndicator aria-hidden={false} role="presentation" data-testid="nav" />);
    const nav = screen.getByTestId('nav');
    expect(nav).toHaveAttribute('aria-hidden', 'false');
    expect(nav).toHaveAttribute('role', 'presentation');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <NavIndicator />
        <NavIndicator count={2} current={1} />
        <NavIndicator count={3} current={2} label="Step 3 of 3" />
        <NavIndicator count={4} current={1} label="Slide 2 of 4" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
