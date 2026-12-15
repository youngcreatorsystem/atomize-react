import { type ForwardRefExoticComponent, type RefAttributes, type SVGAttributes } from 'react';
export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'children'> {
    /**
     * Width and height. A number is treated as px. Defaults to the
     * `--az-icon-size` custom property (set by parent components) or 1.5rem.
     */
    size?: number | string;
    /** Accessible name. Without it the icon is decorative and hidden from assistive tech. */
    label?: string;
}
export type IconComponent = ForwardRefExoticComponent<IconProps & RefAttributes<SVGSVGElement>>;
/**
 * Compact shape record emitted by the icon generator: d = path, r = evenodd,
 * o = opacity. Multi-colour icons also carry f = own fill or g = gradient index;
 * without either a shape follows `currentColor`.
 */
export interface IconShape {
    d: string;
    r?: 1;
    o?: number;
    f?: string;
    g?: number;
}
/** Linear gradient of a multi-colour icon: p = x1, y1, x2, y2 in icon units, s = [offset, colour] stops. */
export interface IconGradient {
    p: readonly number[];
    s: readonly (readonly [number, string])[];
}
/** Builds an icon component from generated path data. Colour follows `currentColor`. */
export declare function createIcon(displayName: string, shapes: readonly IconShape[], box?: readonly [number, number], gradients?: readonly IconGradient[]): IconComponent;
