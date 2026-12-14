import { defaultTheme, themeAttributes, useTheme } from './ThemeProvider';

/**
 * Theme attributes for content rendered in a portal. A portal leaves the
 * subtree of its `ThemeProvider`, and with it the tokens of that theme; the
 * full set of `data-az-*` attributes on the portalled element brings them back.
 *
 * Outside any provider (the context still holds its default object) nothing is
 * added, so the content inherits from the themed `<html>` or `<body>`.
 */
export function usePortalTheme(): ReturnType<typeof themeAttributes> | undefined {
  const theme = useTheme();
  return theme === defaultTheme ? undefined : themeAttributes(theme);
}
