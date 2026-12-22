import type { Accent, Brand, Radius, Theme, Typeface } from '../tokens/generated/axes';

// No hooks and no context here: this module also runs where React client
// features do not, such as a React Server Component.

/** The five independent theme axes of the kit. Each maps to a Figma variable collection. */
export interface ThemeAxes {
  /** Colour theme. Figma collection "Theme". */
  theme: Theme;
  /** Brand palette, fonts, weights, type scale and shape. Figma collections "Primitives" + "Font", or a brand file in tokens/brands. */
  brand: Brand;
  /**
   * The project's highlight colour (`--az-accent`): progress, highlighter, selected pills, charts.
   * `nero` keeps the project black and white; the named values are the Piccoli Mondi palette.
   * The Figma values (`primary`…`quaternary`) pick which palette a Figma brand uses.
   */
  accent: Accent;
  /** Corner style. Figma collection "Radius". */
  radius: Radius;
  /** Font pairing. Figma collection "Typography" (the mobile scale switches by media query, or with `data-az-scale="mobile"` on a subtree). */
  typeface: Typeface;
}

export const defaultTheme: ThemeAxes = {
  theme: 'light',
  brand: 'piccoli-mondi',
  accent: 'nero',
  radius: 'regular',
  typeface: '1',
};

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
