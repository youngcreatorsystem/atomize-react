#!/usr/bin/env node
/**
 * Token pipeline: Figma variables + styles → CSS custom properties.
 *
 *   tokens/figma/variables.json ─┐
 *   tokens/figma/styles.json  ───┼─→ packages/ui/src/tokens/generated/tokens.css
 *                                ├─→ packages/ui/src/tokens/generated/tokens.json  (metadata for docs)
 *                                └─→ packages/ui/src/tokens/generated/axes.ts      (typed theme axes)
 *
 * Every Figma collection mode becomes a value of a theme axis, selected with a
 * `data-az-*` attribute. Aliases between variables are preserved as `var()`
 * references, so a single attribute flips the whole chain.
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const outDir = join(root, 'packages/ui/src/tokens/generated');
const read = (f) => JSON.parse(readFileSync(join(root, 'tokens/figma', f), 'utf8'));
const { collections } = read('variables.json');
const styles = read('styles.json');

const PREFIX = 'az';
/** Below this width the `*_mobile` typography modes apply (see docs/01-inventory.md §6.5–6.6). */
const MOBILE_MAX = 767.98;

/* ───────────────────────────── naming ───────────────────────────── */

export const kebab = (s) =>
  String(s)
    .replace(/[\p{Extended_Pictographic}️‍]/gu, '')
    .replace(/[—%]/g, ' ')
    .trim()
    .replace(/[\s_/]+/g, '-')
    .replace(/[^a-zA-Z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .toLowerCase();

function tokenName(collection, name) {
  switch (collection) {
    case 'Primitives':
      return name.startsWith('Color/') ? kebab(name) : `color-${kebab(name)}`;
    case 'Color Type':
      return kebab(name.replace(/^Brand\//, 'accent/'));
    case 'Radius':
      return kebab(name.replace(/^Radius\//, 'radius/').replace(/radius_(?=[^/]*$)/, ''));
    case 'Font':
      if (!name.includes('/')) {
        const m = name.replace(/\s+/g, '').match(/^(display|body)_font_(\d)$/);
        return `font-${m[1]}-${m[2]}`;
      }
      return kebab(name);
    case 'Artboards':
      return 'artboard-width';
    default:
      return kebab(name);
  }
}
const cssVar = (collection, name) => `--${PREFIX}-${tokenName(collection, name)}`;

/* ───────────────────────────── axes ───────────────────────────── */

const axisOf = {
  'Color Type': 'accent',
  Primitives: 'brand',
  Font: 'brand',
  Theme: 'theme',
  Radius: 'radius',
  Typography: 'typeface',
};
const modeValue = (collection, mode) => {
  if (collection === 'Typography') return mode.match(/Typeface_(\d)/)[1];
  return kebab(mode);
};
const axes = { theme: [], brand: [], accent: [], radius: [], typeface: [] };
for (const c of collections) {
  const axis = axisOf[c.name];
  if (!axis) continue;
  for (const m of c.modes) {
    if (c.name === 'Typography' && m.endsWith('_mobile')) continue;
    const v = modeValue(c.name, m);
    if (!axes[axis].includes(v)) axes[axis].push(v);
  }
}
// Accent order follows the semantic ranking, not Figma's column order.
axes.accent.sort(
  (a, b) =>
    ['primary', 'secondary', 'tertiary', 'quaternary'].indexOf(a) -
    ['primary', 'secondary', 'tertiary', 'quaternary'].indexOf(b),
);

/* ───────────────────────────── values ───────────────────────────── */

const byRef = new Map();
for (const c of collections)
  for (const v of c.variables) byRef.set(`${c.name}/${v.name}`, { collection: c.name, variable: v });

const rem = (px) => (px === 0 ? '0' : `${+(px / 16).toFixed(4)}rem`);
const px = (v) => (v === 0 ? '0' : `${v}px`);

const fontFallback = (family) => {
  if (/mono/i.test(family)) return 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
  if (/lastik|season/i.test(family)) return 'ui-serif, Georgia, "Times New Roman", serif';
  return 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
};

function literal(collection, variable, value) {
  if (variable.type === 'COLOR') return value;
  if (variable.type === 'STRING') return `"${value}", ${fontFallback(value)}`;
  if (variable.type === 'FLOAT') {
    if (collection === 'Spacing + Sizing') return rem(value);
    if (collection === 'Typography' && /\/(size|line_height)\//.test(variable.name)) return rem(value);
    if (/weight/.test(variable.name)) return String(value);
    return px(value);
  }
  return String(value);
}

function valueFor(collection, variable, mode) {
  const entry = variable.values[mode];
  if (!entry) return null;
  if (entry.alias) {
    const target = byRef.get(entry.alias);
    if (target) return `var(${cssVar(target.collection, target.variable.name)})`;
  }
  return literal(collection, variable, entry.value);
}

/* ───────────────────────────── CSS ───────────────────────────── */

const blocks = [];
const block = (selector, decls, comment) => {
  if (!decls.length) return;
  blocks.push(
    `${comment ? `/* ${comment} */\n` : ''}${selector} {\n${decls.map((d) => `  ${d}`).join('\n')}\n}`,
  );
};
const scopeAll = `:root,\n[data-${PREFIX}-theme],\n[data-${PREFIX}-brand],\n[data-${PREFIX}-accent],\n[data-${PREFIX}-radius],\n[data-${PREFIX}-typeface],\n[data-${PREFIX}-scale]`;

const meta = {
  prefix: PREFIX,
  axes,
  collections: [],
  textStyles: [],
  effects: [],
  gradients: [],
  breakpoints: {},
};

const order = [
  'Color Type',
  'Primitives',
  'Font',
  'Theme',
  'Radius',
  'Spacing + Sizing',
  'Artboards',
  'Typography',
];
for (const name of order) {
  const c = collections.find((x) => x.name === name);
  const axis = axisOf[name];
  meta.collections.push({
    name,
    axis: axis ?? null,
    modes: c.modes,
    tokens: c.variables.map((v) => ({
      name: v.name,
      cssVar: cssVar(name, v.name),
      type: v.type,
      values: Object.fromEntries(
        c.modes.map((m) => [
          m,
          {
            value: v.values[m]?.value,
            alias: v.values[m]?.alias
              ? cssVar(byRef.get(v.values[m].alias).collection, byRef.get(v.values[m].alias).variable.name)
              : undefined,
          },
        ]),
      ),
    })),
  });

  if (name === 'Artboards') {
    const v = c.variables[0];
    block(
      ':root',
      c.modes.map((m) => `--${PREFIX}-artboard-${kebab(m)}: ${px(v.values[m].value)};`),
      'Artboards — reference viewport widths',
    );
    for (const m of c.modes) meta.breakpoints[kebab(m)] = v.values[m].value;
    continue;
  }
  if (!axis) {
    block(
      ':root',
      c.variables.map((v) => `${cssVar(name, v.name)}: ${valueFor(name, v, c.modes[0])};`),
      name,
    );
    continue;
  }
  if (name === 'Typography') {
    for (const mobile of [false, true]) {
      const parts = [];
      for (const [i, m] of c.modes.entries()) {
        if (m.endsWith('_mobile') !== mobile) continue;
        const value = modeValue(name, m);
        const base = c.modes.find((x) => !x.endsWith('_mobile') && modeValue(name, x) === value);
        const isDefault = value === axes.typeface[0];
        const selector = `${isDefault ? ':root,\n' : ''}[data-${PREFIX}-typeface="${value}"]`;
        // Mobile blocks only restate what actually changes against the desktop mode.
        const decls = c.variables
          .filter((v) => !mobile || JSON.stringify(v.values[m]) !== JSON.stringify(v.values[base]))
          .map((v) => `${cssVar(name, v.name)}: ${valueFor(name, v, m)};`);
        if (decls.length) parts.push(`${selector} {\n${decls.map((d) => `  ${d}`).join('\n')}\n}`);
        void i;
      }
      if (!mobile) blocks.push(`/* Typography — typeface axis */\n${parts.join('\n')}`);
      else {
        blocks.push(
          `/* Typography — mobile scale */\n@media (max-width: ${MOBILE_MAX}px) {\n${parts.join('\n').replace(/^/gm, '  ')}\n}`,
        );
        // The same scale for a subtree, whatever the window measures: a phone
        // mocked up on a desktop page. One block serves every typeface, which
        // holds only while their mobile modes change the same values.
        const bodies = new Set(parts.map((part) => part.slice(part.indexOf('{'))));
        if (bodies.size !== 1) throw new Error('Typography: the mobile modes of the typefaces differ');
        const pinned = `[data-${PREFIX}-scale="mobile"],\n[data-${PREFIX}-scale="mobile"] [data-${PREFIX}-typeface]`;
        blocks.push(`/* Typography — mobile scale, pinned on a subtree */\n${pinned} ${[...bodies][0]}`);
      }
    }
    continue;
  }
  const defaultValue = axes[axis][0];
  const sorted = [...c.modes].sort(
    (a, b) => axes[axis].indexOf(modeValue(name, a)) - axes[axis].indexOf(modeValue(name, b)),
  );
  for (const m of sorted) {
    const value = modeValue(name, m);
    const selector = `${value === defaultValue ? ':root,\n' : ''}[data-${PREFIX}-${axis}="${value}"]`;
    const decls = c.variables.map((v) => `${cssVar(name, v.name)}: ${valueFor(name, v, m)};`);
    if (name === 'Theme') decls.unshift(`color-scheme: ${value === 'dark' ? 'dark' : 'light'};`);
    block(selector, decls, `${name} — ${axis}="${value}"`);
  }
}

/* ───────────────── composites: typography, effects, gradients ───────────────── */

const refVar = (ref) => {
  const t = ref && byRef.get(ref);
  return t ? `var(${cssVar(t.collection, t.variable.name)})` : null;
};

// Text styles. Duplicated names keep the entry whose family matches its siblings.
const textGroups = new Map();
for (const t of styles.text) {
  const scale = t.name.split('/')[0];
  if (!textGroups.has(scale)) textGroups.set(scale, []);
  textGroups.get(scale).push(t);
}
const composite = [];
const seenText = new Set();
for (const [scale, list] of textGroups) {
  const families = list.map((t) => t.vars.FONT_FAMILY);
  const majority = families.sort(
    (a, b) => families.filter((f) => f === b).length - families.filter((f) => f === a).length,
  )[0];
  for (const t of list) {
    const dupes = list.filter((x) => x.name === t.name);
    if (dupes.length > 1 && t.vars.FONT_FAMILY !== majority) continue;
    if (seenText.has(t.name)) continue;
    seenText.add(t.name);
    const name = `--${PREFIX}-type-${kebab(t.name)}`;
    const weight = refVar(t.vars.FONT_STYLE) ?? t.fontWeight;
    const size = refVar(t.vars.FONT_SIZE) ?? rem(t.fontSize);
    const lh = refVar(t.vars.LINE_HEIGHT) ?? rem(t.lineHeight.value);
    const family = refVar(t.vars.FONT_FAMILY) ?? `"${t.fontFamily}"`;
    const tracking = refVar(t.vars.LETTER_SPACING) ?? px(t.letterSpacing?.value ?? 0);
    composite.push(`${name}: ${weight} ${size} / ${lh} ${family};`, `${name}-tracking: ${tracking};`);
    meta.textStyles.push({
      name: t.name,
      scale,
      cssVar: name,
      trackingVar: `${name}-tracking`,
      fontSize: t.fontSize,
      lineHeight: t.lineHeight?.value,
      fontWeight: t.fontWeight,
      fontFamily: t.fontFamily,
    });
  }
}
block(
  scopeAll,
  composite,
  'Text styles — `font: var(--az-type-*)` + `letter-spacing: var(--az-type-*-tracking)`',
);

// Effect styles → box-shadow lists (+ backdrop blur where Figma uses background blur).
const effectDecls = [];
const seenEffect = new Map();
for (const e of styles.effect) {
  const prev = seenEffect.get(e.name);
  if (prev && prev.effects.length >= e.effects.length) continue; // duplicates: richest definition wins
  seenEffect.set(e.name, e);
}
for (const e of seenEffect.values()) {
  const name = `--${PREFIX}-effect-${kebab(e.name)}`;
  const shadows = e.effects
    .filter((x) => x.type === 'DROP_SHADOW' || x.type === 'INNER_SHADOW')
    .map(
      (x) =>
        `${x.type === 'INNER_SHADOW' ? 'inset ' : ''}${px(x.x)} ${px(x.y)} ${px(x.blur)} ${px(x.spread)} ${refVar(x.var) ?? x.color}`,
    );
  const blur = e.effects.find((x) => x.type === 'BACKGROUND_BLUR' || x.type === 'GLASS');
  if (shadows.length) effectDecls.push(`${name}: ${shadows.join(', ')};`);
  // Figma blur radius is twice the CSS blur() standard deviation.
  if (blur) effectDecls.push(`${name}-backdrop: blur(${px(blur.blur / 2)});`);
  if (!shadows.length && !blur) continue;
  meta.effects.push({
    name: e.name,
    cssVar: shadows.length ? name : undefined,
    backdropVar: blur ? `${name}-backdrop` : undefined,
  });
}
block(scopeAll, effectDecls, 'Effect styles — elevation, focus rings, component effects');

// Fill styles → gradients.
function angle(t) {
  if (!t) return 180;
  const det = t.m00 * t.m11 - t.m01 * t.m10;
  const inv = (x, y) => {
    const dx = x - t.m02;
    const dy = y - t.m12;
    return [(t.m11 * dx - t.m01 * dy) / det, (-t.m10 * dx + t.m00 * dy) / det];
  };
  const [sx, sy] = inv(0, 0.5);
  const [ex, ey] = inv(1, 0.5);
  const deg = (Math.atan2(ex - sx, -(ey - sy)) * 180) / Math.PI;
  return Math.round(((deg % 360) + 360) % 360);
}
const gradientDecls = [];
const seenFill = new Map();
for (const f of styles.fill) {
  const prev = seenFill.get(f.name);
  const isGradient = f.paints.some((p) => p.type.startsWith('gradient'));
  if (prev && !isGradient) continue;
  seenFill.set(f.name, f);
}
for (const f of seenFill.values()) {
  const name = `--${PREFIX}-fill-${kebab(f.name)}`;
  const layers = [...f.paints].reverse().map((p) => {
    if (p.type === 'solid') {
      const c = refVar(p.var) ?? p.color;
      return `linear-gradient(${c}, ${c})`;
    }
    if (p.type === 'gradient_linear') {
      return `linear-gradient(${angle(p.transform)}deg, ${p.stops.map((s) => `${refVar(s.var) ?? s.color} ${+(s.position * 100).toFixed(2)}%`).join(', ')})`;
    }
    return null;
  });
  if (layers.some((l) => !l)) continue;
  gradientDecls.push(`${name}: ${layers.join(', ')};`);
  meta.gradients.push({ name: f.name, cssVar: name });
}
block(scopeAll, gradientDecls, 'Fill styles — gradients (use as background-image)');

/* ───────────── code layer: semantic aliases, accents, motion, brands ───────────── */
// Written by hand in tokens/semantic.css and tokens/brands/*.css, appended after
// the Figma tokens so they win. Brands and named accents found there join the
// typed axes; the first brand and accent listed in DEFAULTS are the defaults.
const DEFAULTS = { brand: 'piccoli-mondi', accent: 'nero' };
const codeFiles = [
  'tokens/semantic.css',
  ...readdirSync(join(root, 'tokens/brands'))
    .filter((f) => f.endsWith('.css'))
    .sort()
    .map((f) => `tokens/brands/${f}`),
];
for (const file of codeFiles) {
  const css = readFileSync(join(root, file), 'utf8');
  blocks.push(`/* ── ${file} ── */\n${css.trim()}`);
  for (const axis of ['brand', 'accent']) {
    for (const [, value] of css.matchAll(
      new RegExp(`\\[data-${PREFIX}-${axis}=['"]([a-z0-9-]+)['"]\\]`, 'g'),
    ))
      if (!axes[axis].includes(value)) axes[axis].push(value);
  }
}
for (const [axis, value] of Object.entries(DEFAULTS)) {
  axes[axis] = [value, ...axes[axis].filter((v) => v !== value)];
}
meta.axes = axes;

/* ───────────────────────────── write ───────────────────────────── */

mkdirSync(outDir, { recursive: true });
const banner = '/* GENERATED by tools/figma/build-tokens.mjs from tokens/figma/*.json — do not edit. */\n';
writeFileSync(join(outDir, 'tokens.css'), `${banner}\n${blocks.join('\n\n')}\n`);
writeFileSync(join(outDir, 'tokens.json'), JSON.stringify(meta));

const union = (values) => values.map((v) => `'${v}'`).join(' | ');
const cap = (s) => s[0].toUpperCase() + s.slice(1);
writeFileSync(
  join(outDir, 'axes.ts'),
  `// GENERATED by tools/figma/build-tokens.mjs — do not edit.\n\n` +
    Object.entries(axes)
      .map(
        ([axis, values]) =>
          `export const ${axis}Values = [${values.map((v) => `'${v}'`).join(', ')}] as const;\nexport type ${cap(axis)} = ${union(values)};`,
      )
      .join('\n\n') +
    `\n\n/** Reference viewport widths (Figma artboards), in px. */\nexport const artboards = ${JSON.stringify(meta.breakpoints)} as const;\n\n/** CSS breakpoints, in px. Below \`tablet\` the mobile typography scale applies. */\nexport const breakpoints = { tablet: 768, desktop: 1280 } as const;\n`,
);

const count = blocks.join('\n').match(/--az-[a-z0-9-]+:/g)?.length ?? 0;
console.log(
  `tokens.css: ${count} declarations, ${meta.textStyles.length} text styles, ${meta.effects.length} effects, ${meta.gradients.length} gradients → ${outDir}`,
);
