import {
  Fragment,
  forwardRef,
  useId,
  type ForwardRefExoticComponent,
  type RefAttributes,
  type SVGAttributes,
} from 'react';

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

// Bounds the filter region; larger than any shadow in the kit.
const BLEED = 64;

function Effects({
  id,
  box,
  effects,
}: {
  id: string;
  box: readonly [number, number];
  effects: readonly ArtEffect[];
}) {
  return (
    <filter
      id={id}
      x={-BLEED}
      y={-BLEED}
      width={box[0] + BLEED * 2}
      height={box[1] + BLEED * 2}
      filterUnits="userSpaceOnUse"
      colorInterpolationFilters="sRGB"
    >
      {effects.map((effect, index) => {
        const name = `e${index}`;
        const inner = effect.t === 'i';
        const spread = effect.s ?? 0;
        // A positive spread grows a drop shadow but shrinks the shape an inner shadow is cut from.
        const grow = inner ? spread < 0 : spread > 0;
        return (
          <Fragment key={index}>
            {spread ? (
              <feMorphology
                in="SourceAlpha"
                operator={grow ? 'dilate' : 'erode'}
                radius={Math.abs(spread)}
                result={`${name}a`}
              />
            ) : null}
            <feOffset
              in={spread ? `${name}a` : 'SourceAlpha'}
              dx={effect.x}
              dy={effect.y}
              result={`${name}b`}
            />
            <feGaussianBlur in={`${name}b`} stdDeviation={effect.b / 2} result={`${name}c`} />
            {inner ? (
              <feComposite in="SourceAlpha" in2={`${name}c`} operator="out" result={`${name}c`} />
            ) : null}
            <feFlood style={{ floodColor: effect.c }} result={`${name}d`} />
            <feComposite in={`${name}d`} in2={`${name}c`} operator="in" result={name} />
          </Fragment>
        );
      })}
      <feMerge>
        {effects.map((effect, index) =>
          effect.t === 'd' ? <feMergeNode key={index} in={`e${index}`} /> : null,
        )}
        <feMergeNode in="SourceGraphic" />
        {effects.map((effect, index) =>
          effect.t === 'i' ? <feMergeNode key={index} in={`e${index}`} /> : null,
        )}
      </feMerge>
    </filter>
  );
}

/**
 * Builds an SVG component from artwork generated out of Figma (logos, brand
 * marks, illustrations). Unlike icons it keeps its own colours, gradients and
 * shadows. It has no intrinsic size: the component using it sizes it.
 */
export function createArt(
  displayName: string,
  box: readonly [number, number],
  layers: readonly ArtLayer[],
  gradients: readonly ArtGradient[] = [],
  images: readonly ArtImage[] = [],
): ArtComponent {
  const Art = forwardRef<SVGSVGElement, ArtProps>(function Art({ label, style, ...rest }, ref) {
    // Ids must be unique per rendered copy, or two copies would share one definition.
    const id = useId();
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`0 0 ${box[0]} ${box[1]}`}
        focusable="false"
        {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
        {...rest}
        style={{ display: 'block', overflow: 'visible', flexShrink: 0, ...style }}
      >
        <defs>
          {gradients.map((gradient, index) => {
            const common = {
              id: `${id}g${index}`,
              gradientUnits: 'userSpaceOnUse' as const,
              gradientTransform: `matrix(${gradient.m.join(' ')})`,
            };
            const stops = gradient.s.map(([offset, color], stop) => (
              <stop key={stop} offset={offset} style={{ stopColor: color }} />
            ));
            return gradient.k === 'r' ? (
              <radialGradient key={index} {...common} cx={0.5} cy={0.5} r={0.5}>
                {stops}
              </radialGradient>
            ) : (
              <linearGradient key={index} {...common} x1={0} y1={0.5} x2={1} y2={0.5}>
                {stops}
              </linearGradient>
            );
          })}
          {layers.map((layer, index) =>
            layer.fx ? <Effects key={index} id={`${id}f${index}`} box={box} effects={layer.fx} /> : null,
          )}
        </defs>
        {layers.map((layer, index) => (
          <g key={index} filter={layer.fx ? `url(#${id}f${index})` : undefined}>
            {layer.s.map((shape, at) => {
              const image = shape.i === undefined ? undefined : images[shape.i];
              if (image) {
                const clip = `${id}c${index}-${at}`;
                return (
                  <Fragment key={at}>
                    <clipPath id={clip}>
                      <path d={shape.d} clipRule={shape.r ? 'evenodd' : undefined} />
                    </clipPath>
                    <image
                      href={image.h}
                      x={image.b[0]}
                      y={image.b[1]}
                      width={image.b[2]}
                      height={image.b[3]}
                      preserveAspectRatio={image.st ? 'none' : 'xMidYMid slice'}
                      clipPath={`url(#${clip})`}
                      opacity={shape.o}
                    />
                  </Fragment>
                );
              }
              return (
                <path
                  key={at}
                  d={shape.d}
                  fill={shape.g === undefined ? undefined : `url(#${id}g${shape.g})`}
                  fillRule={shape.r ? 'evenodd' : undefined}
                  clipRule={shape.r ? 'evenodd' : undefined}
                  opacity={shape.o}
                  // As a style, so token references (`var(--az-…)`) resolve in every browser.
                  style={shape.f ? { fill: shape.f } : undefined}
                />
              );
            })}
          </g>
        ))}
      </svg>
    );
  });
  Art.displayName = displayName;
  return Object.assign(Art, { box });
}
