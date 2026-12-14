import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Status, statusVariants } from './Status';

describe('Status', () => {
  it('renders a decorative span, hidden from assistive tech, by default', () => {
    render(<Status data-testid="status" />);
    const status = screen.getByTestId('status');
    expect(status.tagName).toBe('SPAN');
    expect(status).toHaveAttribute('aria-hidden', 'true');
    expect(status).not.toHaveAttribute('role');
    expect(status).toBeEmptyDOMElement();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('applies defaults: success, no outline', () => {
    render(<Status data-testid="status" />);
    expect(screen.getByTestId('status')).toHaveClass('root', 'success');
    expect(screen.getByTestId('status')).not.toHaveClass('outline');
  });

  it.each(statusVariants)('renders the %s variant', (variant) => {
    render(<Status variant={variant} data-testid="status" />);
    expect(screen.getByTestId('status')).toHaveClass(variant);
  });

  it.each(statusVariants)('renders the %s variant with an outline', (variant) => {
    render(<Status variant={variant} outline data-testid="status" />);
    expect(screen.getByTestId('status')).toHaveClass(variant, 'outline');
  });

  it('becomes an image with an accessible name when labelled', () => {
    render(<Status variant="danger" label="Busy" />);
    const status = screen.getByRole('img', { name: 'Busy' });
    expect(status).not.toHaveAttribute('aria-hidden');
    expect(status).toHaveClass('danger');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Status ref={ref} className="custom" id="presence" title="Online" label="Online" />);
    const status = screen.getByRole('img', { name: 'Online' });
    expect(ref.current).toBe(status);
    expect(status).toHaveClass('custom', 'root');
    expect(status).toHaveAttribute('id', 'presence');
    expect(status).toHaveAttribute('title', 'Online');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Status />
        <Status variant="warning" outline />
        <Status variant="danger" label="Busy" />
        <p>
          <Status variant="disabled" /> Offline
        </p>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
