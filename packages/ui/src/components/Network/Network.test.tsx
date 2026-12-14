import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Network, networkNames } from './Network';

const first = networkNames[0]!;

describe('Network', () => {
  it('is decorative without a label', () => {
    const { container } = render(<Network name={first} />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is an image named by label', () => {
    render(<Network name={first} label="Ethereum" />);
    expect(screen.getByRole('img', { name: 'Ethereum' })).toBeInTheDocument();
  });

  it.each(networkNames)('draws %s', (name) => {
    const { container } = render(<Network name={name} />);
    expect(container.querySelectorAll('svg path, svg image').length).toBeGreaterThan(0);
  });

  it('draws different artwork for each name', () => {
    const markup = networkNames.map((name) => {
      const { container, unmount } = render(<Network name={name} />);
      const parts = [...container.querySelectorAll('path, image')].map(
        (node) => node.getAttribute('d') ?? node.getAttribute('href'),
      );
      unmount();
      return parts.join('|');
    });
    expect(new Set(markup).size).toBe(networkNames.length);
  });

  it('sets the size, treating numbers as px', () => {
    const { rerender } = render(<Network name={first} data-testid="x" size={32} />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('32px');
    rerender(<Network name={first} data-testid="x" size="2rem" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('2rem');
    rerender(<Network name={first} data-testid="x" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('');
  });

  it('merges className and style, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Network
        ref={ref}
        name={first}
        data-testid="x"
        className="custom"
        style={{ opacity: 0.5 }}
        id="mark"
      />,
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
        {networkNames.map((name) => (
          <Network key={name} name={name} />
        ))}
        <Network name={first} />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Network name={first} label="Ethereum" />
        <Network name={first} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
