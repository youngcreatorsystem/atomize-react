import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Dialog } from 'radix-ui';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ModalOverlay } from './ModalOverlay';

describe('ModalOverlay', () => {
  it('renders an empty div with no semantics of its own', () => {
    render(<ModalOverlay data-testid="overlay" />);
    const overlay = screen.getByTestId('overlay');
    expect(overlay.tagName).toBe('DIV');
    expect(overlay).toHaveClass('root');
    expect(overlay).toBeEmptyDOMElement();
    expect(overlay).not.toHaveAttribute('role');
    expect(overlay).not.toHaveAttribute('tabindex');
    expect(overlay).not.toHaveAttribute('aria-hidden');
  });

  it('is only a layer: it cannot be focused', async () => {
    const user = userEvent.setup();
    render(<ModalOverlay data-testid="overlay" />);
    await user.tab();
    expect(screen.getByTestId('overlay')).not.toHaveFocus();
    expect(document.body).toHaveFocus();
  });

  it('forwards clicks, so a modal can close when the scrim is pressed', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<ModalOverlay data-testid="overlay" onClick={onClick} />);
    await user.click(screen.getByTestId('overlay'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('renders children, for modals that scroll inside the overlay', () => {
    render(
      <ModalOverlay data-testid="overlay">
        <p>Inside</p>
      </ModalOverlay>,
    );
    expect(screen.getByTestId('overlay')).toContainElement(screen.getByText('Inside'));
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(<ModalOverlay ref={ref} className="custom" id="scrim" data-state="open" data-testid="overlay" />);
    const overlay = screen.getByTestId('overlay');
    expect(ref.current).toBe(overlay);
    expect(overlay).toHaveClass('custom', 'root');
    expect(overlay).toHaveAttribute('id', 'scrim');
    expect(overlay).toHaveAttribute('data-state', 'open');
  });

  it('works as the overlay of a Radix dialog', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLDivElement>();
    render(
      <Dialog.Root>
        <Dialog.Trigger>Open</Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay asChild>
            <ModalOverlay ref={ref} data-testid="overlay" />
          </Dialog.Overlay>
          <Dialog.Content aria-describedby={undefined}>
            <Dialog.Title>Title</Dialog.Title>
            <Dialog.Close>Close</Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>,
    );
    expect(screen.queryByTestId('overlay')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Open' }));
    const overlay = screen.getByTestId('overlay');
    expect(overlay).toHaveClass('root');
    expect(overlay).toHaveAttribute('data-state', 'open');
    expect(ref.current).toBe(overlay);
    expect(screen.getByRole('dialog', { name: 'Title' })).toBeInTheDocument();

    await user.keyboard('{Escape}');
    expect(screen.queryByTestId('overlay')).not.toBeInTheDocument();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <p>Page content</p>
        <ModalOverlay />
        <div role="dialog" aria-modal="true" aria-label="Confirm">
          <button type="button">Close</button>
        </div>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
