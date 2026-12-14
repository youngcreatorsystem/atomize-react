import type { A11yContrast } from '../protocol';

/**
 * Contrast measured from computed colours.
 *
 * axe-core gives up on text whose ancestor has a pseudo-element (our gradient
 * hairline is one) and reports it as "needs review". Those hairlines are masked
 * to the border and never sit behind the text, so the real background can be
 * rebuilt by compositing every ancestor's background colour and flat overlays.
 */
type RGBA = [number, number, number, number];

const COLOR = /rgba?\(([^)]+)\)/g;

function parse(value: string): RGBA | null {
  const match = /rgba?\(([^)]+)\)/.exec(value);
  if (!match?.[1]) return null;
  const [r, g, b, a = 1] = match[1]
    .split(/[\s,/]+/)
    .filter(Boolean)
    .map(Number.parseFloat);
  return r === undefined || g === undefined || b === undefined ? null : [r, g, b, a];
}

function over(top: RGBA, bottom: RGBA): RGBA {
  const alpha = top[3] + bottom[3] * (1 - top[3]);
  if (alpha === 0) return [0, 0, 0, 0];
  const mix = (i: 0 | 1 | 2) => (top[i] * top[3] + bottom[i] * bottom[3] * (1 - top[3])) / alpha;
  return [mix(0), mix(1), mix(2), alpha];
}

/** Splits a comma-separated CSS list without breaking inside functions. */
function splitLayers(value: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < value.length; i++) {
    const char = value[i];
    if (char === '(') depth++;
    else if (char === ')') depth--;
    else if (char === ',' && depth === 0) {
      out.push(value.slice(start, i).trim());
      start = i + 1;
    }
  }
  out.push(value.slice(start).trim());
  return out;
}

/** Background of one element, bottom to top. `null` when a layer is not a flat colour. */
function ownLayers(element: Element): RGBA[] | null {
  const style = getComputedStyle(element);
  const layers: RGBA[] = [];
  const color = parse(style.backgroundColor);
  if (color) layers.push(color);
  if (style.backgroundImage !== 'none') {
    // The first image listed is painted on top.
    for (const image of splitLayers(style.backgroundImage).reverse()) {
      const stops = image.match(COLOR);
      if (!image.startsWith('linear-gradient') || !stops || new Set(stops).size !== 1) return null;
      const flat = parse(stops[0] ?? '');
      if (!flat) return null;
      layers.push(flat);
    }
  }
  return layers;
}

function backgroundOf(element: Element): RGBA | null {
  const chain: Element[] = [];
  for (let node: Element | null = element; node; node = node.parentElement) chain.unshift(node);
  let background: RGBA = [255, 255, 255, 1];
  for (const node of chain) {
    const layers = ownLayers(node);
    if (!layers) return null;
    for (const layer of layers) background = over(layer, background);
  }
  return background;
}

function luminance([r, g, b]: RGBA): number {
  const channel = (value: number) => {
    const v = value / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

export function measureContrast(element: Element): Pick<A11yContrast, 'ratio' | 'required' | 'pass'> | null {
  const style = getComputedStyle(element);
  const background = backgroundOf(element);
  const color = parse(style.color);
  if (!background || !color) return null;
  const foreground = over(color, background);
  const [light, dark] = [luminance(foreground), luminance(background)].sort((a, b) => b - a) as [
    number,
    number,
  ];
  const ratio = Math.round(((light + 0.05) / (dark + 0.05)) * 100) / 100;
  // WCAG 1.4.3: large text is 24px, or 18.66px bold.
  const size = Number.parseFloat(style.fontSize);
  const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
  const required = large ? 3 : 4.5;
  return { ratio, required, pass: ratio >= required };
}
