#!/usr/bin/env node
/**
 * Generates the icon set from the Figma "Icons" page.
 *   → packages/ui/src/icons/generated/icons.tsx   (one tree-shakeable component per icon)
 *   → packages/ui/src/icons/generated/names.ts    (name union + registry for <Icon name>)
 *
 * Requires the local decode (.figma/decoded). The generated files are committed,
 * so CI never needs the Figma source.
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { cssColor, gid, loadDocument } from './lib.mjs';
import { loadBlobs, collectShapes, coverage } from './geometry.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const doc = loadDocument(join(root, '.figma/decoded/nodes.ndjson'));
const blobs = loadBlobs(join(root, '.figma/decoded/blobs.ndjson'));
const outDir = join(root, 'packages/ui/src/icons/generated');

/** Figma layer-name typos, fixed in code (docs/01-inventory.md §6.10). */
const RENAME = { Attachement: 'Attachment', Calender: 'Calendar' };
/**
 * Layers whose Figma name hides what they are, by node id:
 * - one of the two "Arrow_up_down" is a pair of chevrons, not the filled twin of the arrows;
 * - "Light_theme_line" is the outline twin of "Light_theme", named unlike every other pair.
 */
const RENAME_BY_ID = { '12115:98': 'Chevron_up_down', '12064:5116': 'Light_theme' };

const pascal = (s) =>
  s
    .split(/[\s_\-/.]+/)
    .filter(Boolean)
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join('');
const kebab = (s) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_.]+/g, '-')
    .toLowerCase();

// Figma ships several icons twice under the same name (line + filled pair, no
// naming hint). Within a pair the more detailed outline keeps the base name and
// the other one becomes `…Filled` (docs/01-inventory.md §6.17).
const groups = new Map();
for (const node of doc.nodes) {
  if (node.type !== 'SYMBOL' || !node.name.startsWith('Icon / ')) continue;
  if (!doc.pageOf(node)?.name.includes('Icons')) continue;
  const shapes = collectShapes(doc, blobs, node, () => 'currentColor');
  if (!shapes.length) {
    console.warn(`! ${node.name}: no geometry`);
    continue;
  }
  let raw = node.name.slice('Icon / '.length).trim();
  raw = RENAME_BY_ID[gid(node.guid)] ?? RENAME[raw] ?? raw;
  if (!groups.has(raw)) groups.set(raw, []);
  const list = groups.get(raw);
  const signature = shapes.map((s) => s.d).join('|');
  if (list.some((x) => x.signature === signature)) continue; // exact duplicate
  list.push({ node, shapes, signature, area: coverage(shapes, node.size.x, node.size.y) });
}

/* ── Colour ──────────────────────────────────────────────────────────────────
 * Almost every icon is a single ink and follows `currentColor`. A few are drawn
 * in several colours (Add, Verification tick, brand logos): those keep their own
 * paints, bound to design tokens wherever Figma binds them to a variable.
 */
const variables = JSON.parse(readFileSync(join(root, 'tokens/figma/variables.json'), 'utf8'));
const tokenMeta = JSON.parse(
  readFileSync(join(root, 'packages/ui/src/tokens/generated/tokens.json'), 'utf8'),
);
const cssVarById = new Map();
for (const collection of variables.collections) {
  const generated = tokenMeta.collections.find((c) => c.name === collection.name);
  for (const variable of collection.variables) {
    const token = generated?.tokens.find((t) => t.name === variable.name);
    if (token) cssVarById.set(variable.id, token.cssVar);
  }
}
const colorOf = (color, colorVar) => {
  const id = colorVar?.value?.alias?.guid ? gid(colorVar.value.alias.guid) : null;
  const cssVar = id ? cssVarById.get(id) : null;
  return cssVar ? `var(${cssVar})` : cssColor(color);
};
const round2 = (n) => Math.round(n * 100) / 100;
const solidKey = (paint) =>
  [paint.color.r, paint.color.g, paint.color.b].map((v) => Math.round(v * 255)).join(',');

/** End points of a Figma linear gradient, in icon coordinates. */
function gradientPoints(paint, shape) {
  const { m00, m01, m02, m10, m11, m12 } = paint.transform;
  const det = m00 * m11 - m01 * m10;
  // Figma stores the matrix from the node's unit square to gradient space, where the ramp runs along x.
  const toNode = (x, y) => [
    (m11 * (x - m02) - m01 * (y - m12)) / det,
    (-m10 * (x - m02) + m00 * (y - m12)) / det,
  ];
  const t = shape.transform;
  const toIcon = ([x, y]) => {
    const px = x * shape.node.size.x;
    const py = y * shape.node.size.y;
    return [round2(t.m00 * px + t.m01 * py + t.m02), round2(t.m10 * px + t.m11 * py + t.m12)];
  };
  return [...toIcon(toNode(0, 0.5)), ...toIcon(toNode(1, 0.5))];
}

function paintShapes(shapes) {
  const base = (s) => ({
    d: s.d,
    ...(s.fillRule ? { r: 1 } : {}),
    ...(s.opacity < 1 ? { o: round2(s.opacity) } : {}),
  });
  const mono =
    shapes.every((s) => s.rawPaint.type === 'SOLID') &&
    new Set(shapes.map((s) => solidKey(s.rawPaint))).size === 1;
  if (mono) return { shapes: shapes.map(base), gradients: [] };
  const gradients = [];
  const out = shapes.map((s) => {
    const paint = s.rawPaint;
    if (paint.type === 'SOLID') return { ...base(s), f: colorOf(paint.color, paint.colorVar) };
    if (paint.type !== 'GRADIENT_LINEAR')
      throw new Error(`${s.node.name}: unsupported icon paint ${paint.type}`);
    const stops = (paint.stopsVar ?? paint.stops).map((stop) => [
      round2(stop.position),
      colorOf(stop.color, stop.colorVar),
    ]);
    const key = JSON.stringify([gradientPoints(paint, s), stops]);
    let index = gradients.findIndex((g) => g.key === key);
    if (index < 0) index = gradients.push({ key, p: gradientPoints(paint, s), s: stops }) - 1;
    return { ...base(s), g: index };
  });
  return { shapes: out, gradients: gradients.map(({ p, s }) => ({ p, s })) };
}

const icons = [];
for (const [raw, list] of groups) {
  for (let pair = 0; pair * 2 < list.length; pair++) {
    // Twins share a Figma name: the one covering less area is the outline, the other its filled version.
    const members = list.slice(pair * 2, pair * 2 + 2).sort((a, b) => a.area - b.area);
    if (process.env.ICON_DEBUG && members.length === 2)
      console.log(
        raw,
        members
          .map(
            (m) =>
              `${m.node.guid ? `${m.node.guid.sessionID}:${m.node.guid.localID}` : ''} area=${(m.area * 100).toFixed(1)}%`,
          )
          .join('  |  '),
      );
    members.forEach((m, i) => {
      const label = `${raw}${pair ? `_${pair + 1}` : ''}${i ? '_filled' : ''}`;
      icons.push({
        figmaName: m.node.name,
        component: `Icon${pascal(label)}`,
        name: kebab(label),
        size: [Math.round(m.node.size.x), Math.round(m.node.size.y)],
        ...paintShapes(m.shapes),
      });
    });
  }
}
icons.sort((a, b) => a.name.localeCompare(b.name));

mkdirSync(outDir, { recursive: true });
const banner = '// GENERATED by tools/figma/build-icons.mjs from the Figma "Icons" page — do not edit.\n';

const body = icons
  .map((i) => {
    const standard = i.size[0] === 24 && i.size[1] === 24;
    const size = standard ? (i.gradients.length ? ', undefined' : '') : `, [${i.size.join(', ')}]`;
    const gradients = i.gradients.length ? `, ${JSON.stringify(i.gradients)}` : '';
    return `export const ${i.component} = /*#__PURE__*/ createIcon('${i.component}', ${JSON.stringify(i.shapes)}${size}${gradients});`;
  })
  .join('\n');
writeFileSync(join(outDir, 'icons.tsx'), `${banner}import { createIcon } from '../createIcon';\n\n${body}\n`);

writeFileSync(
  join(outDir, 'names.ts'),
  `${banner}import * as all from './icons';\nimport type { IconComponent } from '../createIcon';\n\nexport const iconNames = [\n${icons.map((i) => `  '${i.name}',`).join('\n')}\n] as const;\n\nexport type IconName = (typeof iconNames)[number];\n\n/** Name → component registry. Importing it pulls in every icon. */\nexport const iconRegistry: Record<IconName, IconComponent> = {\n${icons.map((i) => `  '${i.name}': all.${i.component},`).join('\n')}\n};\n`,
);

console.log(`icons: ${icons.length} → ${outDir}`);
