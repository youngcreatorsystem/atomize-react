import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Wallet, walletNames } from './Wallet';

const first = walletNames[0]!;

describe('Wallet', () => {
  it('is decorative without a label', () => {
    const { container } = render(<Wallet name={first} />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is an image named by label', () => {
    render(<Wallet name={first} label="MetaMask" />);
    expect(screen.getByRole('img', { name: 'MetaMask' })).toBeInTheDocument();
  });

  it.each(walletNames)('draws %s', (name) => {
    const { container } = render(<Wallet name={name} />);
    expect(container.querySelectorAll('svg path, svg image').length).toBeGreaterThan(0);
  });

  it('draws different artwork for each name', () => {
    const markup = walletNames.map((name) => {
      const { container, unmount } = render(<Wallet name={name} />);
      const parts = [...container.querySelectorAll('path, image')].map(
        (node) => node.getAttribute('d') ?? node.getAttribute('href'),
      );
      unmount();
      return parts.join('|');
    });
    expect(new Set(markup).size).toBe(walletNames.length);
  });

  it('sets the size, treating numbers as px', () => {
    const { rerender } = render(<Wallet name={first} data-testid="x" size={32} />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('32px');
    rerender(<Wallet name={first} data-testid="x" size="2rem" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('2rem');
    rerender(<Wallet name={first} data-testid="x" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('');
  });

  it('merges className and style, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Wallet ref={ref} name={first} data-testid="x" className="custom" style={{ opacity: 0.5 }} id="mark" />,
    );
    const root = screen.getByTestId('x');
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveStyle({ opacity: '0.5' });
    expect(root).toHaveAttribute('id', 'mark');
    expect(ref.current).toBe(root);
  });

  it('keeps ids unique between copies', () => {
    const { container } = render(
      <>
        {walletNames.map((name) => (
          <Wallet key={name} name={name} />
        ))}
        <Wallet name={first} />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Wallet name={first} label="MetaMask" />
        <Wallet name={first} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
