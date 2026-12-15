import { type ForwardRefExoticComponent, type RefAttributes, type SVGAttributes } from 'react';
export interface ArtProps extends Omit<SVGAttributes<SVGSVGElement>, 'children'> {
    /** Accessible name. Without it the artwork is decorative and hidden from assistive tech. */
    label?: string;
}
export type ArtComponent = ForwardRefExoticComponent<ArtProps & RefAttributes<SVGSVGElement>> & {
    /** Width and height the artwork is drawn at in Figma, in px. */
    readonly box: readonly [number, number];
};
/** d = path, r = evenodd, o = opacity, f = fill colour, g = gradient index, i = image index. */
export interface ArtShape {
    d: string;
    r?: 1;
    o?: number;
    f?: string;
    g?: number;
    i?: number;
}
/** Raster fill: h = data URI, b = x, y, width, height in artwork units, st = stretch instead of cover. */
export interface ArtImage {
    h: string;
    b: readonly number[];
    st?: 1;
}
/** A Figma shadow: t = drop or inner, x/y = offset, b = blur, s = spread, c = colour. */
export interface ArtEffect {
    t: 'd' | 'i';
    x: number;
    y: number;
    b: number;
    s?: number;
    c: string;
}
/** One Figma layer: its shapes in paint order and the effects applied to the whole layer. */
export interface ArtLayer {
    s: readonly ArtShape[];
    fx?: readonly ArtEffect[];
}
/**
 * Gradient: m = matrix from Figma gradient space (ramp along x from 0 to 1) to
 * artwork units, s = [offset, colour] stops, k = 'r' for radial.
 */
export interface ArtGradient {
    k?: 'r';
    m: readonly number[];
    s: readonly (readonly [number, string])[];
}
/**
 * Builds an SVG component from artwork generated out of Figma (logos, brand
 * marks, illustrations). Unlike icons it keeps its own colours, gradients and
 * shadows. It has no intrinsic size: the component using it sizes it.
 */
export declare function createArt(displayName: string, box: readonly [number, number], layers: readonly ArtLayer[], gradients?: readonly ArtGradient[], images?: readonly ArtImage[]): ArtComponent;
