import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Logo, Logomark, Logotype, logomarkVariants } from '.';

describe.each([
  ['Logomark', Logomark],
  ['Logotype', Logotype],
  ['Logo', Logo],
] as const)('%s', (_, Component) => {
  it('is decorative without a label', () => {
    const { container } = render(<Component data-testid="x" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('is an image named by label', () => {
    render(<Component label="Atomize" />);
    expect(screen.getAllByRole('img')).toHaveLength(1);
    expect(screen.getByRole('img', { name: 'Atomize' })).toBeInTheDocument();
  });

  it('sets the size, treating numbers as px', () => {
    const { rerender } = render(<Component data-testid="x" size={32} />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('32px');
    rerender(<Component data-testid="x" size="2rem" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('2rem');
    rerender(<Component data-testid="x" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('');
  });

  it('merges className and style, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Component
        ref={ref}
        data-testid="x"
        className="custom"
        style={{ opacity: 0.5 }}
        size={24}
        id="brand"
      />,
    );
    const root = screen.getByTestId('x');
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveStyle({ opacity: '0.5' });
    expect(root).toHaveAttribute('id', 'brand');
    expect(ref.current).toBe(root);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Component label="Atomize" />
        <Component />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});

describe('Logomark variants', () => {
  it.each(logomarkVariants)('renders %s', (variant) => {
    const { container } = render(<Logomark variant={variant} />);
    expect(container.querySelectorAll('svg path').length).toBeGreaterThan(0);
  });

  it('draws different artwork per variant', () => {
    const markup = logomarkVariants.map((variant) => {
      const { container, unmount } = render(<Logomark variant={variant} />);
      const html = container.innerHTML.replace(/_r_\w+_|«\w+»|:r\w+:/g, '');
      unmount();
      return html;
    });
    expect(new Set(markup).size).toBe(logomarkVariants.length);
  });

  it('keeps gradient and filter ids unique between copies', () => {
    const { container } = render(
      <>
        <Logomark />
        <Logomark />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((node) => node.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe('Logo', () => {
  it('passes the variant to the mark and shows the wordmark', () => {
    const { container } = render(<Logo variant="plus" />);
    expect(container.querySelectorAll('svg')).toHaveLength(2);
    expect(container.innerHTML).toContain('--az-surface-primary-med-em');
  });
});
