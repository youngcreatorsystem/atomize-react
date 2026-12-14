#!/usr/bin/env node
/**
 * Generates multi-colour artwork (logos, brand marks) from Figma components.
 *   → packages/ui/src/assets/generated/<file>.tsx
 *
 * Unlike icons, artwork keeps its paints: colours bound to Figma variables become
 * tokens, gradients and shadows are reproduced as SVG. Requires the local decode
 * (.figma/decoded) and `pnpm tokens:build`. The generated files are committed.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { gid, loadDocument } from './lib.mjs';
import { loadBlobs, collectShapes } from './geometry.mjs';
import { createPainter } from './paint.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const doc = loadDocument(join(root, '.figma/decoded/nodes.ndjson'));
const blobs = loadBlobs(join(root, '.figma/decoded/blobs.ndjson'));
const outDir = join(root, 'packages/ui/src/assets/generated');
const { colorOf, gradientMatrix, round2, stopsOf } = createPainter(root);
const styles = new Map(doc.nodes.filter((n) => n.styleType).map((s) => [gid(s.guid), s]));

/**
 * What to generate. `set` is a Figma component set (each variant becomes one
 * component, named `prefix` + the variant value); `component` is a single one.
 * `rename` maps Figma variant values to export suffixes.
 */
const FILES = {
  logos: [
    {
      set: 'Logomark',
      prefix: 'Logomark',
      rename: { atomize_mark_plus: 'Plus', atomize_mark_custom: 'Custom' },
      // The base colour of the "custom" mark is a literal in Figma, meant to be replaced.
      literals: { '#d7ff37': 'var(--az-logomark-color, #d7ff37)' },
    },
    { component: 'Logotype', name: 'Logotype' },
  ],
};

const pascal = (s) =>
  s
    .split(/[\s_\-/.]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');

// Shapes without a path of their own do not take a spread in Figma.
const SPREADS = new Set(['RECTANGLE', 'ROUNDED_RECTANGLE', 'ELLIPSE', 'FRAME', 'SYMBOL', 'INSTANCE']);

function effectsOf(node, literal) {
  // A styled node keeps a flattened copy of the effects; the style itself still knows the variables.
  const list = styles.get(gid(node.styleIdForEffect?.guid))?.effects ?? node.effects ?? [];
  return list
    .filter((e) => e.visible !== false && (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW'))
    .map((e) => {
      const spread = SPREADS.has(node.type) || e.type === 'INNER_SHADOW' ? round2(e.spread ?? 0) : 0;
      return {
        t: e.type === 'DROP_SHADOW' ? 'd' : 'i',
        x: round2(e.offset.x),
        y: round2(e.offset.y),
        b: round2(e.radius),
        ...(spread ? { s: spread } : {}),
        c: literal(colorOf(e.color, e.colorVar)),
      };
    });
}

function build(node, name, literals = {}) {
  const literal = (color) => literals[color] ?? color;
  const gradients = [];
  const layers = [];
  let current = null;
  for (const shape of collectShapes(doc, blobs, node, () => null)) {
    if (current?.node !== shape.node) {
      const fx = effectsOf(shape.node, literal);
      current = { node: shape.node, s: [], ...(fx.length ? { fx } : {}) };
      layers.push(current);
    }
    const paint = shape.rawPaint;
    const base = {
      d: shape.d,
      ...(shape.fillRule ? { r: 1 } : {}),
      ...(shape.opacity < 1 ? { o: round2(shape.opacity) } : {}),
    };
    if (paint.type === 'SOLID') {
      current.s.push({ ...base, f: literal(colorOf(paint.color, paint.colorVar)) });
    } else if (paint.type === 'GRADIENT_LINEAR' || paint.type === 'GRADIENT_RADIAL') {
      const gradient = {
        ...(paint.type === 'GRADIENT_RADIAL' ? { k: 'r' } : {}),
        m: gradientMatrix(paint, shape),
        s: stopsOf(paint).map(([offset, color]) => [offset, literal(color)]),
      };
      const key = JSON.stringify(gradient);
      let index = gradients.findIndex((g) => JSON.stringify(g) === key);
      if (index < 0) index = gradients.push(gradient) - 1;
      current.s.push({ ...base, g: index });
    } else {
      throw new Error(`${name}: unsupported paint ${paint.type} on "${shape.node.name}"`);
    }
  }
  if (!layers.length) throw new Error(`${name}: no geometry`);
  return {
    name,
    figma: node.name,
    box: [round2(node.size.x), round2(node.size.y)],
    layers: layers.map(({ s, fx }) => ({ s, ...(fx ? { fx } : {}) })),
    gradients,
  };
}

mkdirSync(outDir, { recursive: true });
for (const [file, entries] of Object.entries(FILES)) {
  const arts = [];
  for (const entry of entries) {
    if (entry.set) {
      const set = doc.nodes.find(
        (n) => n.name === entry.set && doc.kids(n).some((k) => k.type === 'SYMBOL' && k.name.includes('=')),
      );
      if (!set) throw new Error(`Component set "${entry.set}" not found`);
      for (const variant of doc.kids(set).filter((k) => k.type === 'SYMBOL')) {
        const value = variant.name.split('=').pop().trim();
        arts.push(build(variant, `${entry.prefix}${entry.rename?.[value] ?? pascal(value)}`, entry.literals));
      }
    } else {
      const node = doc.nodes.find((n) => n.type === 'SYMBOL' && n.name === entry.component);
      if (!node) throw new Error(`Component "${entry.component}" not found`);
      arts.push(build(node, entry.name, entry.literals));
    }
  }
  arts.sort((a, b) => a.name.localeCompare(b.name));
  const body = arts
    .map(
      (a) =>
        `/** Figma: ${a.figma} */\nexport const ${a.name}Art = /*#__PURE__*/ createArt('${a.name}Art', ${JSON.stringify(a.box)}, ${JSON.stringify(a.layers)}${a.gradients.length ? `, ${JSON.stringify(a.gradients)}` : ''});`,
    )
    .join('\n\n');
  writeFileSync(
    join(outDir, `${file}.tsx`),
    `// GENERATED by tools/figma/build-assets.mjs — do not edit.\nimport { createArt } from '../createArt';\n\n${body}\n`,
  );
  console.log(`assets: ${file} — ${arts.map((a) => a.name).join(', ')}`);
}
