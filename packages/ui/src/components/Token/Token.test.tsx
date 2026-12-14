import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Token, tokenNames } from './Token';

const first = tokenNames[0]!;

describe('Token', () => {
  it('is decorative without a label', () => {
    const { container } = render(<Token name={first} />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is an image named by label', () => {
    render(<Token name={first} label="Bitcoin" />);
    expect(screen.getByRole('img', { name: 'Bitcoin' })).toBeInTheDocument();
  });

  it.each(tokenNames)('draws %s', (name) => {
    const { container } = render(<Token name={name} />);
    expect(container.querySelectorAll('svg path, svg image').length).toBeGreaterThan(0);
  });

  it('draws different artwork for each name', () => {
    const markup = tokenNames.map((name) => {
      const { container, unmount } = render(<Token name={name} />);
      const parts = [...container.querySelectorAll('path, image')].map(
        (node) => node.getAttribute('d') ?? node.getAttribute('href'),
      );
      unmount();
      return parts.join('|');
    });
    expect(new Set(markup).size).toBe(tokenNames.length);
  });

  it('sets the size, treating numbers as px', () => {
    const { rerender } = render(<Token name={first} data-testid="x" size={32} />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('32px');
    rerender(<Token name={first} data-testid="x" size="2rem" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('2rem');
    rerender(<Token name={first} data-testid="x" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('');
  });

  it('merges className and style, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Token ref={ref} name={first} data-testid="x" className="custom" style={{ opacity: 0.5 }} id="mark" />,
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
        {tokenNames.map((name) => (
          <Token key={name} name={name} />
        ))}
        <Token name={first} />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Token name={first} label="Bitcoin" />
        <Token name={first} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
