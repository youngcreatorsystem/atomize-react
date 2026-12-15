import { createContext, forwardRef, useContext, useMemo, type HTMLAttributes } from 'react';
import { Slot } from 'radix-ui';
import { defaultTheme, themeAttributes, type ThemeAxes } from './attributes';

export { defaultTheme, themeAttributes, type ThemeAxes };

const ThemeContext = createContext<ThemeAxes>(defaultTheme);

/** Current theme axes, resolved through every enclosing `ThemeProvider`. */
export const useTheme = (): ThemeAxes => useContext(ThemeContext);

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
