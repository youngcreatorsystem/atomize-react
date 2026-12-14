import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Network } from '../Network';
import { Token } from '../Token';
import { TokenWithNetwork, tokenWithNetworkSizes } from './TokenWithNetwork';

describe('TokenWithNetwork', () => {
  it('renders a span with the token and the network in a badge after it', () => {
    render(
      <TokenWithNetwork data-testid="root" network={<Network name="base" label="on Base" />}>
        <Token name="usdc" label="USDC" />
      </TokenWithNetwork>,
    );
    const root = screen.getByTestId('root');
    const token = screen.getByRole('img', { name: 'USDC' });
    const network = screen.getByRole('img', { name: 'on Base' });
    expect(root.tagName).toBe('SPAN');
    expect(root).not.toHaveAttribute('role');
    expect(root.firstElementChild).toBe(token);
    expect(root.lastElementChild).toHaveClass('badge');
    expect(root.lastElementChild).toContainElement(network);
    expect(root.lastElementChild).not.toContainElement(token);
  });

  it('applies the default size, md', () => {
    render(
      <TokenWithNetwork data-testid="root">
        <Token name="usdc" />
      </TokenWithNetwork>,
    );
    expect(screen.getByTestId('root')).toHaveClass('root', 'md');
  });

  it.each(tokenWithNetworkSizes)('renders the %s size', (size) => {
    render(
      <TokenWithNetwork data-testid="root" size={size} network={<Network name="base" />}>
        <Token name="usdc" />
      </TokenWithNetwork>,
    );
    expect(screen.getByTestId('root')).toHaveClass(size);
  });

  it('leaves the marks to be sized by the component, not by a size of their own', () => {
    render(
      <TokenWithNetwork network={<Network name="base" data-testid="network" />}>
        <Token name="usdc" data-testid="token" />
      </TokenWithNetwork>,
    );
    expect(screen.getByTestId('token').style.getPropertyValue('--_size')).toBe('');
    expect(screen.getByTestId('network').style.getPropertyValue('--_size')).toBe('');
  });

  it.each([undefined, null, false, ''])('draws no badge when network is %s', (network) => {
    render(
      <TokenWithNetwork data-testid="root" network={network}>
        <Token name="usdc" />
      </TokenWithNetwork>,
    );
    expect(screen.getByTestId('root').children).toHaveLength(1);
  });

  it('is decorative when its marks have no label', () => {
    render(
      <TokenWithNetwork network={<Network name="base" />}>
        <Token name="usdc" />
      </TokenWithNetwork>,
    );
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('merges className, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <TokenWithNetwork ref={ref} className="custom" id="asset" data-testid="root">
        <Token name="usdc" />
      </TokenWithNetwork>,
    );
    const root = screen.getByTestId('root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveAttribute('id', 'asset');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <TokenWithNetwork network={<Network name="base" label="on Base" />}>
          <Token name="usdc" label="USDC" />
        </TokenWithNetwork>
        <TokenWithNetwork network={<Network name="ethereum" />}>
          <Token name="eth" />
        </TokenWithNetwork>
        <TokenWithNetwork role="img" aria-label="USDC on Arbitrum" network={<Network name="arbitrum" />}>
          <Token name="usdc" />
        </TokenWithNetwork>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
