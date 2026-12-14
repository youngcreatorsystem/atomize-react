import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import {
  Divider,
  dividerEnds,
  dividerHorizontalAligns,
  dividerOrientations,
  dividerVerticalAligns,
} from './Divider';

describe('Divider', () => {
  it('renders a native <hr>, a horizontal separator', () => {
    render(<Divider />);
    const divider = screen.getByRole('separator');
    expect(divider.tagName).toBe('HR');
    // Horizontal is the default orientation of a separator: nothing to declare.
    expect(divider).not.toHaveAttribute('aria-orientation');
    expect(divider).not.toHaveAttribute('role');
    expect(divider).toHaveAttribute('data-orientation', 'horizontal');
  });

  it('applies defaults: horizontal, center, pointed', () => {
    render(<Divider />);
    expect(screen.getByRole('separator')).toHaveClass('root', 'horizontal', 'center', 'pointed');
  });

  it.each(dividerOrientations)('renders the %s orientation', (orientation) => {
    render(<Divider orientation={orientation} />);
    const divider = screen.getByRole('separator');
    expect(divider).toHaveClass(orientation);
    expect(divider).toHaveAttribute('data-orientation', orientation);
  });

  it('exposes the vertical orientation to assistive tech', () => {
    render(<Divider orientation="vertical" />);
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical');
  });

  it.each(dividerHorizontalAligns)('aligns a horizontal line to the %s', (align) => {
    render(<Divider align={align} />);
    expect(screen.getByRole('separator')).toHaveClass('horizontal', align);
  });

  it.each(dividerVerticalAligns)('aligns a vertical line to the %s', (align) => {
    render(<Divider orientation="vertical" align={align} />);
    expect(screen.getByRole('separator')).toHaveClass('vertical', align);
  });

  it.each(dividerEnds)('renders %s ends', (ends) => {
    render(<Divider ends={ends} />);
    expect(screen.getByRole('separator')).toHaveClass(ends);
  });

  it.each(dividerOrientations)('leaves the accessibility tree when decorative (%s)', (orientation) => {
    render(<Divider orientation={orientation} decorative data-testid="divider" />);
    const divider = screen.getByTestId('divider');
    expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    expect(divider).toHaveAttribute('role', 'none');
    expect(divider).not.toHaveAttribute('aria-orientation');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLHRElement>();
    render(<Divider ref={ref} className="custom" id="split" aria-label="End of results" />);
    const divider = screen.getByRole('separator', { name: 'End of results' });
    expect(ref.current).toBe(divider);
    expect(divider).toHaveClass('custom', 'root');
    expect(divider).toHaveAttribute('id', 'split');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <p>Above</p>
        <Divider />
        <p>Below</p>
        <Divider ends="rounded" align="bottom" decorative />
        <div style={{ display: 'flex' }}>
          <span>Left</span>
          <Divider orientation="vertical" />
          <span>Middle</span>
          <Divider orientation="vertical" align="right" decorative />
          <span>Right</span>
        </div>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
