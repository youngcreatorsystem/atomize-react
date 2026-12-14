import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Wallet, walletNames } from '../Wallet';
import { WalletGroup, walletGroupSizes } from './WalletGroup';

const wallets = (count = walletNames.length) =>
  walletNames.slice(0, count).map((name) => <Wallet key={name} name={name} label={name} />);

const drawn = () => screen.queryAllByRole('img').map((img) => img.getAttribute('aria-label'));

describe('WalletGroup', () => {
  it('renders a span with every wallet, and no group role without a name', () => {
    render(<WalletGroup data-testid="group">{wallets()}</WalletGroup>);
    const group = screen.getByTestId('group');
    expect(group.tagName).toBe('SPAN');
    expect(group).not.toHaveAttribute('role');
    expect(walletNames).toHaveLength(6);
    expect(drawn()).toEqual(walletNames);
  });

  it('is a group when it is labelled', () => {
    const { rerender } = render(<WalletGroup aria-label="Supported wallets">{wallets(2)}</WalletGroup>);
    expect(screen.getByRole('group', { name: 'Supported wallets' })).toBeInTheDocument();

    rerender(
      <>
        <span id="wallets">Wallets</span>
        <WalletGroup aria-labelledby="wallets">{wallets(2)}</WalletGroup>
      </>,
    );
    expect(screen.getByRole('group', { name: 'Wallets' })).toBeInTheDocument();
  });

  it('applies the default size, xs', () => {
    render(<WalletGroup data-testid="group">{wallets(2)}</WalletGroup>);
    expect(screen.getByTestId('group')).toHaveClass('root', 'xs');
  });

  it.each(walletGroupSizes)('renders the %s size', (size) => {
    render(
      <WalletGroup data-testid="group" size={size}>
        {wallets(3)}
      </WalletGroup>,
    );
    expect(screen.getByTestId('group')).toHaveClass(size);
    expect(drawn()).toEqual(walletNames.slice(0, 3));
  });

  it('leaves the wallets to be sized by the group, not by a size of their own', () => {
    render(
      <WalletGroup>
        <Wallet name="metamask" data-testid="wallet" />
      </WalletGroup>,
    );
    expect(screen.getByTestId('wallet').style.getPropertyValue('--_size')).toBe('');
  });

  it('draws at most four wallets as an icon', () => {
    render(<WalletGroup size="icon">{wallets()}</WalletGroup>);
    expect(drawn()).toEqual(walletNames.slice(0, 4));
  });

  it('skips empty children', () => {
    render(
      <WalletGroup data-testid="group">
        {null}
        {false}
        <Wallet name="metamask" />
      </WalletGroup>,
    );
    expect(screen.getByTestId('group').children).toHaveLength(1);
  });

  it('opens fragments, so their wallets are counted one by one', () => {
    render(
      <WalletGroup size="icon">
        <>
          <Wallet name="metamask" label="metamask" />
          <Wallet name="phantom" label="phantom" />
          <Wallet name="rainbow" label="rainbow" />
        </>
        <Wallet name="trust" label="trust" />
        <Wallet name="coinbase" label="coinbase" />
      </WalletGroup>,
    );
    expect(drawn()).toEqual(['metamask', 'phantom', 'rainbow', 'trust']);
  });

  it('merges className, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <WalletGroup ref={ref} className="custom" id="wallets" data-testid="group">
        {wallets(2)}
      </WalletGroup>,
    );
    const group = screen.getByTestId('group');
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('root', 'custom');
    expect(group).toHaveAttribute('id', 'wallets');
  });

  it('lets an explicit role win', () => {
    render(
      <WalletGroup size="icon" role="img" aria-label="Four wallets">
        <Wallet name="metamask" />
      </WalletGroup>,
    );
    expect(screen.getByRole('img', { name: 'Four wallets' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <WalletGroup aria-label="Supported wallets">{wallets()}</WalletGroup>
        <WalletGroup size="xxs">
          <Wallet name="metamask" />
          <Wallet name="phantom" />
        </WalletGroup>
        <WalletGroup size="icon" role="img" aria-label="MetaMask, Phantom, Rainbow and Trust">
          <Wallet name="metamask" />
          <Wallet name="phantom" />
          <Wallet name="rainbow" />
          <Wallet name="trust" />
        </WalletGroup>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
