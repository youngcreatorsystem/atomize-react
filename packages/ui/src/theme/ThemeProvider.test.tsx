import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ThemeProvider, defaultTheme, themeAttributes, useTheme } from './ThemeProvider';

function Probe() {
  return <output>{JSON.stringify(useTheme())}</output>;
}
const read = () => JSON.parse(screen.getByRole('status').textContent ?? '{}') as typeof defaultTheme;

describe('ThemeProvider', () => {
  it('exposes the defaults without a provider', () => {
    render(<Probe />);
    expect(read()).toEqual(defaultTheme);
  });

  it('always writes all five axes, so aliases resolve on the themed element', () => {
    render(<ThemeProvider data-testid="root" theme="dark" />);
    const root = screen.getByTestId('root');
    expect(root).toHaveAttribute('data-az-theme', 'dark');
    expect(root).toHaveAttribute('data-az-brand', 'piccoli-mondi');
    expect(root).toHaveAttribute('data-az-accent', 'nero');
    expect(root).toHaveAttribute('data-az-radius', 'regular');
    expect(root).toHaveAttribute('data-az-typeface', '1');
  });

  it('inherits unspecified axes from the parent provider', () => {
    render(
      <ThemeProvider theme="dark" brand="project-x" radius="round">
        <ThemeProvider data-testid="inner" theme="light">
          <Probe />
        </ThemeProvider>
      </ThemeProvider>,
    );
    expect(read()).toEqual({ ...defaultTheme, theme: 'light', brand: 'project-x', radius: 'round' });
    expect(screen.getByTestId('inner')).toHaveAttribute('data-az-brand', 'project-x');
  });

  it('merges onto its child with asChild', () => {
    render(
      <ThemeProvider asChild accent="tertiary">
        <main data-testid="main" className="app" />
      </ThemeProvider>,
    );
    const main = screen.getByTestId('main');
    expect(main.tagName).toBe('MAIN');
    expect(main).toHaveClass('app');
    expect(main).toHaveAttribute('data-az-accent', 'tertiary');
  });

  it('themeAttributes fills in defaults', () => {
    expect(themeAttributes({ theme: 'glass' })).toEqual({
      'data-az-theme': 'glass',
      'data-az-brand': 'piccoli-mondi',
      'data-az-accent': 'nero',
      'data-az-radius': 'regular',
      'data-az-typeface': '1',
    });
  });
});
