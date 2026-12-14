import { defaultTheme, type ThemeAxes } from '@ui/theme/ThemeProvider';
import {
  accentValues,
  artboards,
  brandValues,
  radiusValues,
  themeValues,
  typefaceValues,
} from '@ui/tokens/generated/axes';

/** A value editable from the Controls panel. Always serialisable, so it fits in the URL. */
export type ArgValue = string | number | boolean;

export type Viewport = 'fluid' | keyof typeof artboards;
export const viewports: readonly { id: Viewport; label: string; width: number | null }[] = [
  { id: 'fluid', label: 'Fluid', width: null },
  { id: 'mobile', label: 'Mobile', width: artboards.mobile },
  { id: 'tablet', label: 'Tablet', width: artboards.tablet },
  { id: 'desktop', label: 'Desktop', width: artboards.desktop },
];

export const pseudoStates = ['none', 'hover', 'focus-visible', 'active'] as const;
export type Pseudo = (typeof pseudoStates)[number];

export const tabs = ['canvas', 'docs'] as const;
export type Tab = (typeof tabs)[number];

export const axisValues = {
  theme: themeValues,
  brand: brandValues,
  accent: accentValues,
  radius: radiusValues,
  typeface: typefaceValues,
} as const satisfies Record<keyof ThemeAxes, readonly string[]>;
export const axisKeys = Object.keys(axisValues) as (keyof ThemeAxes)[];

/** Everything needed to reproduce what is on screen. Mirrored in the URL. */
export interface ExplorerState {
  /** `atoms-button--playground` for a story, `tokens-colors` for a token page. */
  path: string;
  tab: Tab;
  axes: ThemeAxes;
  viewport: Viewport;
  /** Interaction state forced on the story, to inspect hover/focus without a pointer. */
  pseudo: Pseudo;
  /** Control values that differ from the story defaults. */
  args: Record<string, ArgValue>;
}

export const defaultState: ExplorerState = {
  path: '',
  tab: 'canvas',
  axes: defaultTheme,
  viewport: 'fluid',
  pseudo: 'none',
  args: {},
};

const pick = <T extends string>(value: string | null, allowed: readonly T[], fallback: T): T =>
  allowed.includes(value as T) ? (value as T) : fallback;

const encodeArg = (value: ArgValue) =>
  typeof value === 'boolean'
    ? `b.${value ? 1 : 0}`
    : typeof value === 'number'
      ? `n.${value}`
      : `s.${encodeURIComponent(value)}`;

function decodeArg(raw: string): ArgValue | undefined {
  const body = raw.slice(2);
  if (raw.startsWith('b.')) return body === '1';
  if (raw.startsWith('n.')) return Number.isFinite(Number(body)) ? Number(body) : undefined;
  if (raw.startsWith('s.')) return decodeURIComponent(body);
  return undefined;
}

export function fromSearch(search: string): ExplorerState {
  const q = new URLSearchParams(search);
  const axes: Record<string, string> = { ...defaultTheme };
  for (const key of axisKeys)
    axes[key] = pick(q.get(key), axisValues[key] as readonly string[], defaultTheme[key]);
  const args: Record<string, ArgValue> = {};
  for (const pair of (q.get('args') ?? '').split(';')) {
    const at = pair.indexOf(':');
    if (at < 1) continue;
    try {
      const value = decodeArg(pair.slice(at + 1));
      if (value !== undefined) args[decodeURIComponent(pair.slice(0, at))] = value;
    } catch {
      // Malformed escape in a hand-edited URL: ignore that pair.
    }
  }
  return {
    path: q.get('path') ?? '',
    tab: pick(q.get('tab'), tabs, 'canvas'),
    axes: axes as unknown as ThemeAxes,
    viewport: pick(
      q.get('vp'),
      viewports.map((v) => v.id),
      'fluid',
    ),
    pseudo: pick(q.get('pseudo'), pseudoStates, 'none'),
    args,
  };
}

/** Query string for a state, listing only what differs from the defaults. */
export function toSearch(state: ExplorerState): string {
  const q = new URLSearchParams();
  if (state.path) q.set('path', state.path);
  if (state.tab !== 'canvas') q.set('tab', state.tab);
  for (const key of axisKeys) if (state.axes[key] !== defaultTheme[key]) q.set(key, state.axes[key]);
  if (state.viewport !== 'fluid') q.set('vp', state.viewport);
  if (state.pseudo !== 'none') q.set('pseudo', state.pseudo);
  const args = Object.entries(state.args)
    .map(([key, value]) => `${encodeURIComponent(key)}:${encodeArg(value)}`)
    .join(';');
  if (args) q.set('args', args);
  const out = q.toString();
  return out ? `?${out}` : '';
}
