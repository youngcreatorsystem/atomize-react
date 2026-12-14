import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Network, type NetworkName } from '../Network';
import { NetworkGroup, networkGroupSizes } from './NetworkGroup';

const names: NetworkName[] = ['ethereum', 'zircuit', 'base', 'optimism-mainnet', 'sol', 'arbitrum'];

const networks = (count = names.length) =>
  names.slice(0, count).map((name) => <Network key={name} name={name} label={name} />);

const drawn = () => screen.queryAllByRole('img').map((img) => img.getAttribute('aria-label'));

describe('NetworkGroup', () => {
  it('renders a span with every network, and no group role without a name', () => {
    render(<NetworkGroup data-testid="group">{networks()}</NetworkGroup>);
    const group = screen.getByTestId('group');
    expect(group.tagName).toBe('SPAN');
    expect(group).not.toHaveAttribute('role');
    expect(drawn()).toEqual(names);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('is a group when it is labelled', () => {
    const { rerender } = render(<NetworkGroup aria-label="Supported networks">{networks(2)}</NetworkGroup>);
    expect(screen.getByRole('group', { name: 'Supported networks' })).toBeInTheDocument();

    rerender(
      <>
        <span id="networks">Networks</span>
        <NetworkGroup aria-labelledby="networks">{networks(2)}</NetworkGroup>
      </>,
    );
    expect(screen.getByRole('group', { name: 'Networks' })).toBeInTheDocument();
  });

  it('applies the default size, xs', () => {
    render(<NetworkGroup data-testid="group">{networks(2)}</NetworkGroup>);
    expect(screen.getByTestId('group')).toHaveClass('root', 'xs');
  });

  it.each(networkGroupSizes)('renders the %s size', (size) => {
    render(
      <NetworkGroup data-testid="group" size={size}>
        {networks(3)}
      </NetworkGroup>,
    );
    expect(screen.getByTestId('group')).toHaveClass(size);
    expect(drawn()).toEqual(names.slice(0, 3));
  });

  it('leaves the networks to be sized by the group, not by a size of their own', () => {
    render(
      <NetworkGroup>
        <Network name="base" data-testid="network" />
      </NetworkGroup>,
    );
    expect(screen.getByTestId('network').style.getPropertyValue('--_size')).toBe('');
  });

  it('draws at most `max` networks and counts the rest in a "+N" button', () => {
    render(<NetworkGroup max={4}>{networks()}</NetworkGroup>);
    expect(drawn()).toEqual(names.slice(0, 4));
    const more = screen.getByRole('button', { name: '+2' });
    expect(more.tagName).toBe('BUTTON');
    expect(more).toHaveClass('more', 'secondary', 'xs');
  });

  it('shows no button when `max` leaves nothing out', () => {
    render(<NetworkGroup max={6}>{networks()}</NetworkGroup>);
    expect(drawn()).toHaveLength(6);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('counts up to `total` when the group stands for more networks than it was given', () => {
    const { rerender } = render(<NetworkGroup total={10}>{networks(5)}</NetworkGroup>);
    expect(drawn()).toHaveLength(5);
    expect(screen.getByRole('button', { name: '+5' })).toBeInTheDocument();

    rerender(
      <NetworkGroup total={10} max={2}>
        {networks(5)}
      </NetworkGroup>,
    );
    expect(drawn()).toHaveLength(2);
    expect(screen.getByRole('button', { name: '+8' })).toBeInTheDocument();

    // A total below the networks passed cannot hide networks that are there.
    rerender(<NetworkGroup total={1}>{networks(3)}</NetworkGroup>);
    expect(drawn()).toHaveLength(3);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('uses the xs button at xxs too, where the group shrinks it', () => {
    render(
      <NetworkGroup size="xxs" max={2}>
        {networks()}
      </NetworkGroup>,
    );
    expect(screen.getByRole('button', { name: '+4' })).toHaveClass('more', 'secondary', 'xs');
  });

  it('draws at most four networks and no button as an icon', () => {
    const { rerender } = render(
      <NetworkGroup size="icon" total={20}>
        {networks()}
      </NetworkGroup>,
    );
    expect(drawn()).toEqual(names.slice(0, 4));
    expect(screen.queryByRole('button')).not.toBeInTheDocument();

    rerender(
      <NetworkGroup size="icon" max={2}>
        {networks()}
      </NetworkGroup>,
    );
    expect(drawn()).toEqual(names.slice(0, 2));

    rerender(
      <NetworkGroup size="icon" max={9}>
        {networks()}
      </NetworkGroup>,
    );
    expect(drawn()).toEqual(names.slice(0, 4));
  });

  it('passes `moreProps` to the "+N" button, keeping its look', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <NetworkGroup
        max={2}
        moreProps={{ onClick, 'aria-label': '4 more networks', 'aria-expanded': false, className: 'custom' }}
      >
        {networks()}
      </NetworkGroup>,
    );
    const more = screen.getByRole('button', { name: '4 more networks' });
    expect(more).toHaveTextContent('+4');
    expect(more).toHaveAttribute('aria-expanded', 'false');
    expect(more).toHaveClass('more', 'secondary', 'custom');

    await user.click(more);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('operates the "+N" button with the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <NetworkGroup max={2} moreProps={{ onClick }}>
        {networks()}
      </NetworkGroup>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: '+4' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('does nothing when the "+N" button is disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <NetworkGroup max={2} moreProps={{ onClick, disabled: true }}>
        {networks()}
      </NetworkGroup>,
    );
    await user.click(screen.getByRole('button', { name: '+4' }));
    await user.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: '+4' })).not.toHaveFocus();
  });

  it('skips empty children', () => {
    render(
      <NetworkGroup data-testid="group">
        {null}
        {false}
        <Network name="base" />
      </NetworkGroup>,
    );
    expect(screen.getByTestId('group').children).toHaveLength(1);
  });

  it('opens fragments, so their networks are counted one by one', () => {
    render(
      <NetworkGroup max={2}>
        <>
          <Network name="base" label="base" />
          <Network name="sol" label="sol" />
          <Network name="sui" label="sui" />
        </>
        <Network name="aptos" label="aptos" />
      </NetworkGroup>,
    );
    expect(drawn()).toEqual(['base', 'sol']);
    expect(screen.getByRole('button', { name: '+2' })).toBeInTheDocument();
  });

  it('merges className, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <NetworkGroup ref={ref} className="custom" id="networks" data-testid="group">
        {networks(2)}
      </NetworkGroup>,
    );
    const group = screen.getByTestId('group');
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('root', 'custom');
    expect(group).toHaveAttribute('id', 'networks');
  });

  it('lets an explicit role win', () => {
    render(
      <NetworkGroup size="icon" role="img" aria-label="Four networks">
        <Network name="base" />
      </NetworkGroup>,
    );
    expect(screen.getByRole('img', { name: 'Four networks' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <NetworkGroup aria-label="Supported networks" max={3} moreProps={{ 'aria-label': '3 more networks' }}>
          {networks()}
        </NetworkGroup>
        <NetworkGroup size="xxs" total={9}>
          <Network name="base" />
          <Network name="sol" />
        </NetworkGroup>
        <NetworkGroup size="icon" role="img" aria-label="Ethereum, Zircuit, Base and Optimism">
          <Network name="ethereum" />
          <Network name="zircuit" />
          <Network name="base" />
          <Network name="optimism-mainnet" />
        </NetworkGroup>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
