import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconLock } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Token } from '../Token';
import { TokenWithIcon, tokenWithIconSizes } from './TokenWithIcon';

describe('TokenWithIcon', () => {
  it('renders a span with the token and the icon in a badge after it', () => {
    render(
      <TokenWithIcon data-testid="root" icon={<IconLock data-testid="icon" />}>
        <Token name="eth" label="ETH" />
      </TokenWithIcon>,
    );
    const root = screen.getByTestId('root');
    const token = screen.getByRole('img', { name: 'ETH' });
    expect(root.tagName).toBe('SPAN');
    expect(root).not.toHaveAttribute('role');
    expect(root.firstElementChild).toBe(token);
    expect(root.lastElementChild).toHaveClass('badge');
    expect(root.lastElementChild).toContainElement(screen.getByTestId('icon'));
    expect(root.lastElementChild).not.toContainElement(token);
  });

  it('applies the default size, md', () => {
    render(
      <TokenWithIcon data-testid="root">
        <Token name="eth" />
      </TokenWithIcon>,
    );
    expect(screen.getByTestId('root')).toHaveClass('root', 'md');
  });

  it.each(tokenWithIconSizes)('renders the %s size', (size) => {
    render(
      <TokenWithIcon data-testid="root" size={size} icon={<IconLock />}>
        <Token name="eth" />
      </TokenWithIcon>,
    );
    expect(screen.getByTestId('root')).toHaveClass(size);
  });

  it('keeps the icon decorative unless it has a label', () => {
    const { rerender } = render(
      <TokenWithIcon icon={<IconLock data-testid="icon" />}>
        <Token name="eth" />
      </TokenWithIcon>,
    );
    expect(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();

    rerender(
      <TokenWithIcon icon={<IconLock label="Locked" />}>
        <Token name="eth" />
      </TokenWithIcon>,
    );
    expect(screen.getByRole('img', { name: 'Locked' })).toBeInTheDocument();
  });

  it.each([undefined, null, false, ''])('draws no badge when icon is %s', (icon) => {
    render(
      <TokenWithIcon data-testid="root" icon={icon}>
        <Token name="eth" />
      </TokenWithIcon>,
    );
    expect(screen.getByTestId('root').children).toHaveLength(1);
  });

  it('takes the badge only from `icon`', () => {
    // Reachable only from untyped callers (plain JS, spread of unknown props).
    const props = { network: <span data-testid="stray" /> } as object;
    render(
      <TokenWithIcon data-testid="root" {...props}>
        <Token name="eth" />
      </TokenWithIcon>,
    );
    expect(screen.queryByTestId('stray')).not.toBeInTheDocument();
    expect(screen.getByTestId('root').children).toHaveLength(1);
  });

  it('merges className, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <TokenWithIcon ref={ref} className="custom" id="asset" data-testid="root">
        <Token name="eth" />
      </TokenWithIcon>,
    );
    const root = screen.getByTestId('root');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveAttribute('id', 'asset');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <TokenWithIcon icon={<IconLock label="Locked" />}>
          <Token name="eth" label="ETH" />
        </TokenWithIcon>
        <TokenWithIcon icon={<IconLock />}>
          <Token name="eth" />
        </TokenWithIcon>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
