import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Indicator, indicatorStates } from './Indicator';

const camel = (value: string) => value.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

describe('Indicator', () => {
  it('renders a decorative span, hidden from assistive tech, by default', () => {
    render(<Indicator data-testid="indicator" />);
    const indicator = screen.getByTestId('indicator');
    expect(indicator.tagName).toBe('SPAN');
    expect(indicator).toHaveAttribute('aria-hidden', 'true');
    expect(indicator).not.toHaveAttribute('role');
    expect(indicator).not.toHaveAttribute('aria-current');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('applies defaults: inactive', () => {
    render(<Indicator data-testid="indicator" />);
    expect(screen.getByTestId('indicator')).toHaveClass('root', 'inactive');
  });

  it.each(indicatorStates)('renders the %s state', (state) => {
    render(<Indicator state={state} data-testid="indicator" />);
    const indicator = screen.getByTestId('indicator');
    expect(indicator).toHaveClass(camel(state));
    for (const other of indicatorStates.filter((s) => s !== state)) {
      expect(indicator).not.toHaveClass(camel(other));
    }
  });

  it('becomes an image with an accessible name when labelled', () => {
    render(<Indicator label="Slide 1" />);
    const indicator = screen.getByRole('img', { name: 'Slide 1' });
    expect(indicator).not.toHaveAttribute('aria-hidden');
    expect(indicator).not.toHaveAttribute('aria-current');
  });

  it.each(['active', 'active-2'] as const)('marks a labelled %s indicator as current', (state) => {
    render(<Indicator state={state} label="Slide 2" />);
    expect(screen.getByRole('img', { name: 'Slide 2' })).toHaveAttribute('aria-current', 'true');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Indicator ref={ref} className="custom" id="step" label="Step 1" aria-current="step" />);
    const indicator = screen.getByRole('img', { name: 'Step 1' });
    expect(ref.current).toBe(indicator);
    expect(indicator).toHaveClass('custom', 'root');
    expect(indicator).toHaveAttribute('id', 'step');
    // Native attributes win over the ones the component derives.
    expect(indicator).toHaveAttribute('aria-current', 'step');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Indicator />
        <Indicator state="active" />
        <Indicator state="active-2" />
        <div role="group" aria-label="Slides">
          <Indicator state="active" label="Slide 1" />
          <Indicator label="Slide 2" />
          <Indicator label="Slide 3" />
        </div>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
