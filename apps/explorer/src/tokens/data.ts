import raw from '@ui/tokens/generated/tokens.json';

export interface TokenValue {
  value: string | number;
  /** CSS variable this mode points at, when the Figma variable is an alias. */
  alias?: string;
}
export interface Token {
  name: string;
  cssVar: string;
  type: 'COLOR' | 'FLOAT' | 'STRING' | 'BOOLEAN';
  values: Record<string, TokenValue>;
}
export interface Collection {
  name: string;
  axis: 'theme' | 'brand' | 'accent' | 'radius' | 'typeface' | null;
  modes: string[];
  tokens: Token[];
}
export interface TextStyle {
  name: string;
  scale: string;
  cssVar: string;
  trackingVar: string;
}
export interface Effect {
  name: string;
  cssVar?: string;
  backdropVar?: string;
}
export interface Gradient {
  name: string;
  cssVar: string;
}

export const tokens = raw as unknown as {
  collections: Collection[];
  textStyles: TextStyle[];
  effects: Effect[];
  gradients: Gradient[];
};

export const collection = (name: string): Collection => {
  const found = tokens.collections.find((c) => c.name === name);
  if (!found) throw new Error(`Token collection "${name}" is missing from tokens.json`);
  return found;
};

/** Figma mode name → `data-az-*` attribute value ("Bright_Light" → "bright-light"). */
export const modeKey = (mode: string) =>
  mode
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Groups tokens by a path segment of their Figma name, keeping first-seen order. */
export function groupBy<T extends { name: string }>(items: T[], depth: number): [string, T[]][] {
  const groups = new Map<string, T[]>();
  for (const item of items) {
    const parts = item.name.split('/');
    const key = parts.slice(0, Math.min(depth, parts.length - 1)).join(' / ') || parts[0] || item.name;
    groups.set(key, [...(groups.get(key) ?? []), item]);
  }
  return [...groups];
}

export const leaf = (name: string) => name.split('/').pop() ?? name;
