import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconInfo } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Button } from '../Button';
import { Link } from '../Link';
import { Alert, alertTones } from './Alert';

describe('Alert', () => {
  it('renders a polite live region with its title by default', () => {
    render(<Alert title="General information" />);
    const alert = screen.getByRole('status');
    expect(alert.tagName).toBe('DIV');
    expect(alert).toHaveClass('root');
    expect(alert).toHaveTextContent('General information');
    for (const tone of alertTones) expect(alert).not.toHaveClass(tone);
    expect(alert).not.toHaveClass('toned');
  });

  it.each(['default', 'info', 'success'] as const)('announces the %s tone politely', (tone) => {
    render(<Alert tone={tone} title="Title" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it.each(['warning', 'danger'] as const)('announces the %s tone at once', (tone) => {
    render(<Alert tone={tone} title="Title" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it.each(alertTones.filter((tone) => tone !== 'default'))('renders the %s tone', (tone) => {
    render(<Alert tone={tone} title="Title" data-testid="alert" />);
    expect(screen.getByTestId('alert')).toHaveClass('toned', tone);
  });

  it('renders the description under the title', () => {
    render(<Alert title="Title" description="Something you might like to know." />);
    const title = screen.getByText('Title');
    const description = screen.getByText('Something you might like to know.');
    expect(title.compareDocumentPosition(description)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it('renders the icon in a decorative FeatureIcon', () => {
    render(<Alert title="Title" icon={<IconInfo data-testid="icon" />} />);
    const icon = screen.getByTestId('icon');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    // Composes the atom instead of restyling it.
    expect(icon.parentElement).toHaveClass('root', 'primaryLight', 'xs', 'icon');
  });

  it('renders nothing for the slots that are empty', () => {
    render(<Alert title="Title" />);
    const card = screen.getByRole('status').firstElementChild;
    expect(card?.children).toHaveLength(1);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('renders the actions of both groups, start group first', () => {
    render(
      <Alert
        title="Title"
        leftActions={
          <>
            <Button variant="tertiary" size="sm">
              Retry
            </Button>
            <Link href="/help" variant="secondary" size="sm">
              Help
            </Link>
          </>
        }
        rightActions={
          <Button variant="primary-light" size="sm">
            Accept
          </Button>
        }
      />,
    );
    const retry = screen.getByRole('button', { name: 'Retry' });
    const accept = screen.getByRole('button', { name: 'Accept' });
    expect(screen.getByRole('link', { name: 'Help' })).toHaveAttribute('href', '/help');
    expect(retry.compareDocumentPosition(accept)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(retry.parentElement).toHaveClass('left');
    expect(accept.parentElement).toHaveClass('right');
  });

  it('runs the actions with the mouse and the keyboard', async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(
      <Alert
        title="Title"
        leftActions={
          <Button variant="tertiary" size="sm" onClick={onRetry}>
            Retry
          </Button>
        }
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Retry' }));
    await user.keyboard('{Enter}');
    expect(onRetry).toHaveBeenCalledTimes(2);
  });

  it('has no close button without onClose', () => {
    render(<Alert title="Title" closeLabel="Dismiss" />);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('calls onClose from the close button, by mouse and by keyboard', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<Alert title="Title" onClose={onClose} />);
    const close = screen.getByRole('button', { name: 'Close' });
    expect(close).toHaveClass('iconOnly', 'tertiary', 'xs');
    await user.click(close);
    expect(onClose).toHaveBeenCalledTimes(1);
    close.blur();
    await user.tab();
    expect(close).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClose).toHaveBeenCalledTimes(3);
    // The alert is stateless: it stays until the owner removes it.
    expect(screen.getByRole('status')).toBeInTheDocument();
  });

  it('names the close button with closeLabel and describes it with the title', () => {
    render(<Alert title="Payment failed" onClose={() => {}} closeLabel="Dismiss" />);
    const close = screen.getByRole('button', { name: 'Dismiss' });
    expect(close).toHaveAccessibleDescription('Payment failed');
  });

  it('keeps the title clear of the close button when there is no icon', () => {
    const { rerender } = render(<Alert title="Title" onClose={() => {}} />);
    expect(screen.getByText('Title').parentElement).toHaveClass('besideClose');
    rerender(<Alert title="Title" onClose={() => {}} icon={<IconInfo />} />);
    expect(screen.getByText('Title').parentElement).not.toHaveClass('besideClose');
    rerender(<Alert title="Title" />);
    expect(screen.getByText('Title').parentElement).not.toHaveClass('besideClose');
  });

  it('puts the close button last in the tab order', async () => {
    const user = userEvent.setup();
    render(
      <Alert
        title="Title"
        onClose={() => {}}
        leftActions={
          <Button variant="tertiary" size="sm">
            Retry
          </Button>
        }
      />,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Retry' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
  });

  it('forwards ref, className and native attributes, and lets the role be replaced', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Alert ref={ref} title="Title" className="custom" id="notice" role="group" aria-label="Notice" />);
    const group = screen.getByRole('group', { name: 'Notice' });
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('custom', 'root');
    expect(group).toHaveAttribute('id', 'notice');
    expect(within(group).getByText('Title')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        {alertTones.map((tone) => (
          <Alert
            key={tone}
            tone={tone}
            title={`A ${tone} alert`}
            description="Something you might like to know."
            icon={<IconInfo />}
            onClose={() => {}}
            leftActions={
              <>
                <Button variant="tertiary" size="sm">
                  Retry
                </Button>
                <Link href="/help" variant="secondary" size="sm">
                  Help
                </Link>
              </>
            }
            rightActions={
              <Button variant="secondary" size="sm">
                Learn more
              </Button>
            }
          />
        ))}
        <Alert title="Title only" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
