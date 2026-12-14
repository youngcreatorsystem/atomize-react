import { createContext, forwardRef, useContext, useMemo, type HTMLAttributes } from 'react';
import { Slot } from 'radix-ui';
import type { Accent, Brand, Radius, Theme, Typeface } from '../tokens/generated/axes';

/** The five independent theme axes of the kit. Each maps to a Figma variable collection. */
export interface ThemeAxes {
  /** Colour theme. Figma collection "Theme". */
  theme: Theme;
  /** Brand palette and font families. Figma collections "Primitives" + "Font". */
  brand: Brand;
  /** Which brand colour plays the primary role. Figma collection "Color Type". */
  accent: Accent;
  /** Corner style. Figma collection "Radius". */
  radius: Radius;
  /** Font pairing. Figma collection "Typography" (the mobile scale switches by media query, or with `data-az-scale="mobile"` on a subtree). */
  typeface: Typeface;
}

export const defaultTheme: ThemeAxes = {
  theme: 'light',
  brand: 'atomize',
  accent: 'primary',
  radius: 'regular',
  typeface: '1',
};

const ThemeContext = createContext<ThemeAxes>(defaultTheme);

/** Current theme axes, resolved through every enclosing `ThemeProvider`. */
export const useTheme = (): ThemeAxes => useContext(ThemeContext);

/**
 * `data-az-*` attributes for a set of axes. Use it to theme an element you own,
 * typically `<html {...themeAttributes({ theme: 'dark' })}>` for SSR.
 *
 * Always pass the full set: token aliases are re-evaluated on the element that
 * carries the attributes, so a partial set would leave inherited aliases stale.
 */
export function themeAttributes(axes: Partial<ThemeAxes> = {}): Record<`data-az-${keyof ThemeAxes}`, string> {
  const resolved = { ...defaultTheme, ...axes };
  return {
    'data-az-theme': resolved.theme,
    'data-az-brand': resolved.brand,
    'data-az-accent': resolved.accent,
    'data-az-radius': resolved.radius,
    'data-az-typeface': resolved.typeface,
  };
}

export interface ThemeProviderProps extends Partial<ThemeAxes>, HTMLAttributes<HTMLElement> {
  /** Merge the theme attributes onto the single child instead of rendering a wrapper `div`. */
  asChild?: boolean;
}

/**
 * Scopes a theme to a subtree. Axes left undefined inherit from the nearest
 * provider, so `<ThemeProvider theme="dark">` flips only the colour theme.
 * Providers can be nested freely.
 */
export const ThemeProvider = forwardRef<HTMLElement, ThemeProviderProps>(function ThemeProvider(
  { theme, brand, accent, radius, typeface, asChild = false, children, ...rest },
  ref,
) {
  const parent = useTheme();
  const value = useMemo<ThemeAxes>(
    () => ({
      theme: theme ?? parent.theme,
      brand: brand ?? parent.brand,
      accent: accent ?? parent.accent,
      radius: radius ?? parent.radius,
      typeface: typeface ?? parent.typeface,
    }),
    [theme, brand, accent, radius, typeface, parent],
  );
  const Component = asChild ? Slot.Root : 'div';
  return (
    <ThemeContext.Provider value={value}>
      <Component ref={ref as never} {...themeAttributes(value)} {...rest}>
        {children}
      </Component>
    </ThemeContext.Provider>
  );
});
