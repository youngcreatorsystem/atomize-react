import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { walletNames } from '../Wallet';
import { WalletSelection } from './WalletSelection';

describe('WalletSelection', () => {
  it('renders a button named by the wallet and the action', () => {
    render(<WalletSelection wallet="metamask">Metamask</WalletSelection>);
    const button = screen.getByRole('button', { name: 'Metamask Connect' });
    expect(button.tagName).toBe('BUTTON');
    expect(button).toHaveAttribute('type', 'button');
    expect(button).toHaveClass('root', 'md', 'interactive');
  });

  it.each(walletNames)('draws the %s mark as decoration', (name) => {
    const { container } = render(<WalletSelection wallet={name}>Wallet</WalletSelection>);
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('prefers a custom lead over the wallet', () => {
    const { container } = render(
      <WalletSelection wallet="metamask" lead={<span data-testid="mark" />}>
        Ledger
      </WalletSelection>,
    );
    expect(screen.getByTestId('mark')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('changes and removes the action', () => {
    const { rerender } = render(
      <WalletSelection wallet="phantom" action="Install">
        Phantom
      </WalletSelection>,
    );
    expect(screen.getByRole('button', { name: 'Phantom Install' })).toBeInTheDocument();

    rerender(
      <WalletSelection wallet="phantom" action={null}>
        Phantom
      </WalletSelection>,
    );
    expect(screen.getByRole('button', { name: 'Phantom' })).toBeInTheDocument();
    expect(screen.queryByText('Connect')).not.toBeInTheDocument();
  });

  it('is pressed with the pointer and the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <WalletSelection wallet="trust" onClick={onClick}>
        Trust
      </WalletSelection>,
    );
    await user.click(screen.getByRole('button'));
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('is skipped by the keyboard and not pressed when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <WalletSelection wallet="trust" disabled onClick={onClick}>
        Trust
      </WalletSelection>,
    );
    await user.tab();
    expect(screen.getByRole('button')).not.toHaveFocus();
    await user.click(screen.getByRole('button'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('forwards the ref, the class and the attributes to the button', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <WalletSelection ref={ref} wallet="coinbase" className="mine" data-testid="row" type="submit">
        Coinbase
      </WalletSelection>,
    );
    const button = screen.getByTestId('row');
    expect(ref.current).toBe(button);
    expect(button).toHaveClass('root', 'mine');
    expect(button).toHaveAttribute('type', 'submit');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div role="group" aria-label="Connect a wallet">
        <WalletSelection wallet="metamask">Metamask</WalletSelection>
        <WalletSelection wallet="rainbow" disabled>
          Rainbow
        </WalletSelection>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
