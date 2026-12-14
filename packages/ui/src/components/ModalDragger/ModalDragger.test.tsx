import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ModalDragger } from './ModalDragger';

describe('ModalDragger', () => {
  it('renders an empty decorative span, hidden from assistive tech', () => {
    render(<ModalDragger data-testid="dragger" />);
    const dragger = screen.getByTestId('dragger');
    expect(dragger.tagName).toBe('SPAN');
    expect(dragger).toHaveClass('root');
    expect(dragger).toBeEmptyDOMElement();
    expect(dragger).toHaveAttribute('aria-hidden', 'true');
    expect(dragger).not.toHaveAttribute('role');
  });

  it('is only a mark: no control, not focusable', async () => {
    const user = userEvent.setup();
    render(<ModalDragger data-testid="dragger" />);
    const dragger = screen.getByTestId('dragger');
    expect(dragger).not.toHaveAttribute('tabindex');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
    await user.tab();
    expect(dragger).not.toHaveFocus();
    expect(document.body).toHaveFocus();
  });

  it('forwards pointer events, so a sheet can listen for the drag', async () => {
    const user = userEvent.setup();
    const events: string[] = [];
    render(
      <ModalDragger
        data-testid="dragger"
        onPointerDown={() => events.push('down')}
        onPointerUp={() => events.push('up')}
      />,
    );
    await user.pointer([
      { keys: '[MouseLeft>]', target: screen.getByTestId('dragger') },
      { keys: '[/MouseLeft]' },
    ]);
    expect(events).toEqual(['down', 'up']);
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<ModalDragger ref={ref} className="custom" id="grabber" data-testid="dragger" />);
    const dragger = screen.getByTestId('dragger');
    expect(ref.current).toBe(dragger);
    expect(dragger).toHaveClass('custom', 'root');
    expect(dragger).toHaveAttribute('id', 'grabber');
  });

  it('lets native attributes win over the ones the component sets', () => {
    render(<ModalDragger aria-hidden={false} role="img" aria-label="Drag to resize" />);
    const dragger = screen.getByRole('img', { name: 'Drag to resize' });
    expect(dragger).toHaveAttribute('aria-hidden', 'false');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div role="dialog" aria-label="Filters">
        <ModalDragger />
        <p>Sheet content</p>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
