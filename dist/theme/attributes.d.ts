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
export declare const defaultTheme: ThemeAxes;
/**
 * `data-az-*` attributes for a set of axes. Use it to theme an element you own,
 * typically `<html {...themeAttributes({ theme: 'dark' })}>` for SSR.
 *
 * Always pass the full set: token aliases are re-evaluated on the element that
 * carries the attributes, so a partial set would leave inherited aliases stale.
 */
export declare function themeAttributes(axes?: Partial<ThemeAxes>): Record<`data-az-${keyof ThemeAxes}`, string>;
