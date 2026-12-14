import {
  forwardRef,
  useId,
  type ForwardRefExoticComponent,
  type RefAttributes,
  type SVGAttributes,
} from 'react';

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

const DEFAULT_SIZE = 'var(--az-icon-size, 1.5rem)';

/** Builds an icon component from generated path data. Colour follows `currentColor`. */
export function createIcon(
  displayName: string,
  shapes: readonly IconShape[],
  box: readonly [number, number] = [24, 24],
  gradients?: readonly IconGradient[],
): IconComponent {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon({ size, label, style, ...rest }, ref) {
    // Gradient ids must be unique per rendered icon, or two copies would share one definition.
    const id = useId();
    const dimension = size === undefined ? DEFAULT_SIZE : typeof size === 'number' ? `${size}px` : size;
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${box[0]} ${box[1]}`}
        fill="currentColor"
        focusable="false"
        {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
        {...rest}
        style={{ width: dimension, height: dimension, flexShrink: 0, display: 'block', ...style }}
      >
        {gradients ? (
          <defs>
            {gradients.map((gradient, index) => (
              <linearGradient
                key={index}
                id={`${id}-${index}`}
                gradientUnits="userSpaceOnUse"
                x1={gradient.p[0]}
                y1={gradient.p[1]}
                x2={gradient.p[2]}
                y2={gradient.p[3]}
              >
                {gradient.s.map(([offset, color]) => (
                  <stop key={offset} offset={offset} style={{ stopColor: color }} />
                ))}
              </linearGradient>
            ))}
          </defs>
        ) : null}
        {shapes.map((shape, index) => (
          <path
            key={index}
            d={shape.d}
            fill={shape.g === undefined ? undefined : `url(#${id}-${shape.g})`}
            fillRule={shape.r ? 'evenodd' : undefined}
            clipRule={shape.r ? 'evenodd' : undefined}
            opacity={shape.o}
            // As a style, so token references (`var(--az-…)`) resolve in every browser.
            style={shape.f ? { fill: shape.f } : undefined}
          />
        ))}
      </svg>
    );
  });
  Icon.displayName = displayName;
  return Icon;
}
