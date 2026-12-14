import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Token } from '../Token';
import { TokenPair, tokenPairSizes } from './TokenPair';

describe('TokenPair', () => {
  it('renders a span with the two tokens in order', () => {
    render(
      <TokenPair data-testid="root">
        <Token name="usdc" label="USDC" />
        <Token name="usdt" label="USDT" />
      </TokenPair>,
    );
    const root = screen.getByTestId('root');
    expect(root.tagName).toBe('SPAN');
    expect(root).not.toHaveAttribute('role');
    expect(root.children).toHaveLength(2);
    expect(root.firstElementChild).toBe(screen.getByRole('img', { name: 'USDC' }));
    expect(root.lastElementChild).toBe(screen.getByRole('img', { name: 'USDT' }));
  });

  it('applies the default size, md', () => {
    render(
      <TokenPair data-testid="root">
        <Token name="usdc" />
        <Token name="usdt" />
      </TokenPair>,
    );
    expect(screen.getByTestId('root')).toHaveClass('root', 'md');
  });

  it.each(tokenPairSizes)('renders the %s size', (size) => {
    render(
      <TokenPair data-testid="root" size={size}>
        <Token name="usdc" />
        <Token name="usdt" />
      </TokenPair>,
    );
    expect(screen.getByTestId('root')).toHaveClass(size);
  });

  it('leaves the tokens to be sized by the component, not by a size of their own', () => {
    render(
      <TokenPair>
        <Token name="usdc" data-testid="first" />
        <Token name="usdt" data-testid="second" />
      </TokenPair>,
    );
    expect(screen.getByTestId('first').style.getPropertyValue('--_size')).toBe('');
    expect(screen.getByTestId('second').style.getPropertyValue('--_size')).toBe('');
  });

  it('accepts a single token', () => {
    render(
      <TokenPair data-testid="root">
        <Token name="usdc" label="USDC" />
      </TokenPair>,
    );
    expect(screen.getByTestId('root').children).toHaveLength(1);
    expect(screen.getByRole('img', { name: 'USDC' })).toBeInTheDocument();
  });

  it('is decorative when its tokens have no label', () => {
    render(
      <TokenPair>
        <Token name="usdc" />
        <Token name="usdt" />
      </TokenPair>,
    );
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('merges className, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <TokenPair ref={ref} className="custom" id="pool" data-testid="root">
        <Token name="usdc" />
        <Token name="usdt" />
      </TokenPair>,
    );
    const root = screen.getByTestId('root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveAttribute('id', 'pool');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <TokenPair>
          <Token name="usdc" label="USDC" />
          <Token name="usdt" label="USDT" />
        </TokenPair>
        <TokenPair role="img" aria-label="ETH and DAI pool">
          <Token name="eth" />
          <Token name="dai" />
        </TokenPair>
        <TokenPair>
          <Token name="eth" />
          <Token name="dai" />
        </TokenPair>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
