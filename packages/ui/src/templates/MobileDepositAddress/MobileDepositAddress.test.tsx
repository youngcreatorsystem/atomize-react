import { createRef, useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { Modal } from '../../components/Modal';
import { expectNoA11yViolations } from '../../test/a11y';
import { MobileDepositAddress } from './MobileDepositAddress';

const ADDRESS = '0x49a1b2c3d4e5f60718293a4b5c6d7e8f901223c5';

/**
 * jsdom has no ResizeObserver. The scrolling body of the Modal needs one to
 * mount; this stand-in reports once, on observe, like the real one.
 */
class ResizeObserverStub implements ResizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {}
  observe() {
    this.callback([], this);
  }
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
});

describe('MobileDepositAddress', () => {
  it('opens the sheet by default, as a dialog named by its hidden title', async () => {
    render(<MobileDepositAddress />);
    const dialog = await screen.findByRole('dialog', { name: 'Your deposit address' });
    expect(within(dialog).getByRole('heading', { name: 'Your deposit address' })).toBeInTheDocument();
    expect(dialog).toHaveAttribute('data-layout', 'mobile');
  });

  it('keeps one main and renders the sheet inside the screen', async () => {
    const ref = createRef<HTMLDivElement>();
    const { container } = render(<MobileDepositAddress ref={ref} className="custom" data-testid="screen" />);
    const dialog = await screen.findByRole('dialog');
    expect(ref.current).toBe(screen.getByTestId('screen'));
    expect(ref.current).toHaveClass('screen', 'root', 'custom');
    expect(ref.current).toContainElement(dialog);
    expect(container.querySelectorAll('main')).toHaveLength(1);
  });

  it('shows the copy of the sheet: the shortened address, the QR code, the networks and the note', async () => {
    render(<MobileDepositAddress />);
    const dialog = await screen.findByRole('dialog');
    expect(within(dialog).getByText('0x49...23c5')).toBeInTheDocument();
    expect(within(dialog).getByRole('img', { name: 'QR code of your deposit address' })).toHaveAttribute(
      'data-variant',
      'round',
    );
    const group = within(dialog).getByRole('group', { name: 'Supported networks' });
    expect(within(group).getByRole('button', { name: '5 more networks' })).toHaveTextContent('+5');
    expect(
      within(dialog).getByText('You can send and receive on all the supported networks listed above.'),
    ).toBeInTheDocument();
    expect(within(dialog).queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
  });

  it('shortens the address it is given', async () => {
    render(<MobileDepositAddress address="0xabcdef0123456789abcdef0123456789abcd9999" />);
    expect(await screen.findByText('0xab...9999')).toBeInTheDocument();
  });

  it('calls onShare and hands the whole address to onCopy, and stays open', async () => {
    const onShare = vi.fn();
    const onCopy = vi.fn();
    render(<MobileDepositAddress onShare={onShare} onCopy={onCopy} />);
    await userEvent.click(await screen.findByRole('button', { name: 'Share' }));
    await userEvent.click(screen.getByRole('button', { name: 'Copy' }));
    expect(onShare).toHaveBeenCalledTimes(1);
    expect(onCopy).toHaveBeenCalledWith(ADDRESS);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
  });

  it('keeps focus in the sheet and closes on Escape', async () => {
    const onOpenChange = vi.fn();
    render(<MobileDepositAddress onOpenChange={onOpenChange} />);
    const dialog = await screen.findByRole('dialog');
    expect(dialog).toContainElement(document.activeElement as HTMLElement);
    await userEvent.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('starts closed when asked to and opens from a trigger on the screen behind', async () => {
    render(
      <MobileDepositAddress defaultOpen={false}>
        <Modal.Trigger>Show the deposit address</Modal.Trigger>
      </MobileDepositAddress>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    const trigger = screen.getByRole('button', { name: 'Show the deposit address' });
    expect(screen.getByRole('main')).toContainElement(trigger);
    await userEvent.click(trigger);
    expect(await screen.findByRole('dialog', { name: 'Your deposit address' })).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  it('follows a controlled open state', async () => {
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <MobileDepositAddress open={open} onOpenChange={setOpen}>
          <button type="button" onClick={() => setOpen(true)}>
            Deposit
          </button>
        </MobileDepositAddress>
      );
    }
    render(<Controlled />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Deposit' }));
    expect(await screen.findByRole('dialog')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('has no accessibility violations, open and closed', async () => {
    const { container, rerender } = render(<MobileDepositAddress />);
    await screen.findByRole('dialog');
    await expectNoA11yViolations(container);
    rerender(<MobileDepositAddress open={false} />);
    await expectNoA11yViolations(container);
  });
});
