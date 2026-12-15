import { type HTMLAttributes } from 'react';
import { defaultTheme, themeAttributes, type ThemeAxes } from './attributes';
export { defaultTheme, themeAttributes, type ThemeAxes };
/** Current theme axes, resolved through every enclosing `ThemeProvider`. */
export declare const useTheme: () => ThemeAxes;
export interface ThemeProviderProps extends Partial<ThemeAxes>, HTMLAttributes<HTMLElement> {
    /** Merge the theme attributes onto the single child instead of rendering a wrapper `div`. */
    asChild?: boolean;
}
/**
 * Scopes a theme to a subtree. Axes left undefined inherit from the nearest
 * provider, so `<ThemeProvider theme="dark">` flips only the colour theme.
 * Providers can be nested freely.
 */
export declare const ThemeProvider: import("react").ForwardRefExoticComponent<ThemeProviderProps & import("react").RefAttributes<HTMLElement>>;
