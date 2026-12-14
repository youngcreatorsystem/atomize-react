import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { StatusBar } from './StatusBar';

describe('StatusBar', () => {
  it('renders a div with the clock, the island and the glyphs, in that order', () => {
    render(<StatusBar data-testid="bar" />);
    const bar = screen.getByTestId('bar');
    expect(bar.tagName).toBe('DIV');
    expect(bar).toHaveClass('root');
    expect(bar.children).toHaveLength(3);
    expect(bar.children[0]).toHaveClass('time');
    expect(bar.children[1]).toHaveClass('island');
    expect(bar.children[2]).toHaveClass('indicators');
  });

  it('shows the time Figma writes by default', () => {
    render(<StatusBar />);
    expect(screen.getByText('12.27')).toBeInTheDocument();
  });

  it('shows a custom time', () => {
    render(<StatusBar time="9:41" />);
    expect(screen.getByText('9:41')).toBeInTheDocument();
    expect(screen.queryByText('12.27')).not.toBeInTheDocument();
  });

  it('accepts rich content as the time', () => {
    render(<StatusBar time={<time dateTime="09:41">9:41</time>} />);
    expect(screen.getByText('9:41').tagName).toBe('TIME');
  });

  it('exposes only the clock: the island and the glyphs are hidden from assistive tech', () => {
    render(<StatusBar data-testid="bar" time="9:41" />);
    const bar = screen.getByTestId('bar');
    expect(bar.children[0]).not.toHaveAttribute('aria-hidden');
    expect(bar.children[1]).toHaveAttribute('aria-hidden', 'true');
    expect(bar.children[2]).toHaveAttribute('aria-hidden', 'true');
    // Nothing but the clock carries text.
    expect(bar).toHaveTextContent(/^9:41$/);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('draws four signal bars, the Wi-Fi box and a battery of body, charge and cap', () => {
    render(<StatusBar data-testid="bar" />);
    const [connection, wifi, battery] = Array.from(screen.getByTestId('bar').children[2]?.children ?? []);
    expect(connection).toHaveClass('connection');
    expect(connection?.children).toHaveLength(4);
    expect(wifi).toHaveClass('wifi');
    expect(battery).toHaveClass('battery');
    expect(battery?.children).toHaveLength(3);
  });

  it('is a picture of the system bar: no role, no live region, not focusable', async () => {
    const user = userEvent.setup();
    render(<StatusBar data-testid="bar" />);
    const bar = screen.getByTestId('bar');
    expect(bar).not.toHaveAttribute('role');
    expect(bar).not.toHaveAttribute('aria-live');
    expect(bar).not.toHaveAttribute('tabindex');
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
    expect(screen.queryByRole('timer')).not.toBeInTheDocument();
    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(<StatusBar ref={ref} className="custom" id="status-bar" data-testid="bar" />);
    const bar = screen.getByTestId('bar');
    expect(ref.current).toBe(bar);
    expect(bar).toHaveClass('custom', 'root');
    expect(bar).toHaveAttribute('id', 'status-bar');
  });

  it('can be hidden as a whole when the mock-up around it is decorative', () => {
    render(<StatusBar aria-hidden="true" data-testid="bar" />);
    expect(screen.getByTestId('bar')).toHaveAttribute('aria-hidden', 'true');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <StatusBar />
        <StatusBar time="9:41" />
        <StatusBar time={<time dateTime="18:05">18:05</time>} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
