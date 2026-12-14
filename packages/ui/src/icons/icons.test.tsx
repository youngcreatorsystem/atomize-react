import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Icon, IconAdd, IconSearch, IconVerificationTick, iconNames, iconRegistry } from '.';
import { expectNoA11yViolations } from '../test/a11y';

describe('icons', () => {
  it.each(iconNames)('%s renders an svg with path data', (name) => {
    const Component = iconRegistry[name];
    const { container } = render(<Component />);
    const svg = container.querySelector('svg');
    expect(svg).toBeInTheDocument();
    expect(svg?.querySelectorAll('path').length).toBeGreaterThan(0);
    for (const path of svg?.querySelectorAll('path') ?? []) expect(path.getAttribute('d')).toMatch(/^M/);
  });

  it('is decorative by default', () => {
    const { container } = render(<IconSearch />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('becomes an image with an accessible name when labelled', async () => {
    const { container } = render(<IconSearch label="Search" />);
    expect(screen.getByRole('img', { name: 'Search' })).not.toHaveAttribute('aria-hidden');
    await expectNoA11yViolations(container);
  });

  it('follows currentColor and the --az-icon-size variable unless sized', () => {
    const { container, rerender } = render(<IconSearch />);
    const svg = () => container.querySelector('svg') as SVGSVGElement;
    expect(svg()).toHaveAttribute('fill', 'currentColor');
    expect(svg().style.width).toBe('var(--az-icon-size, 1.5rem)');
    rerender(<IconSearch size={20} />);
    expect(svg().style.width).toBe('20px');
    rerender(<IconSearch size="2em" />);
    expect(svg().style.height).toBe('2em');
  });

  it('renders by name and forwards props and ref', () => {
    let node: SVGSVGElement | null = null;
    render(<Icon name="search" data-testid="icon" className="custom" ref={(el) => void (node = el)} />);
    expect(screen.getByTestId('icon')).toHaveClass('custom');
    expect(node).toBe(screen.getByTestId('icon'));
  });

  it('keeps the own colours of multi-colour icons, bound to tokens', () => {
    const { container } = render(<IconAdd />);
    const fills = [...container.querySelectorAll('path')].map(
      (path) => path.style.fill || path.getAttribute('fill'),
    );
    expect(fills[0]).toBe('var(--az-surface-primary-med-em)');
    expect(fills[1]).toMatch(/^url\(#.+\)$/);
    expect(fills[2]).toBe('var(--az-text-white)');
  });

  it('gives every rendered copy its own gradient ids', () => {
    const { container } = render(
      <>
        <IconVerificationTick />
        <IconVerificationTick />
      </>,
    );
    const ids = [...container.querySelectorAll('linearGradient')].map((gradient) => gradient.id);
    expect(ids).toHaveLength(2);
    expect(new Set(ids).size).toBe(2);
    for (const svg of container.querySelectorAll('svg')) {
      const id = svg.querySelector('linearGradient')?.id;
      expect(svg.querySelector('path')?.getAttribute('fill')).toBe(`url(#${id})`);
    }
  });
});
