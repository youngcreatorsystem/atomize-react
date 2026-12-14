#!/usr/bin/env node
/**
 * Generates multi-colour artwork (logos, brand marks) from Figma components.
 *   → packages/ui/src/assets/generated/<file>.tsx
 *
 * Unlike icons, artwork keeps its paints: colours bound to Figma variables become
 * tokens, gradients and shadows are reproduced as SVG. Requires the local decode
 * (.figma/decoded) and `pnpm tokens:build`. The generated files are committed.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { gid, loadDocument } from './lib.mjs';
import { blobToPath, loadBlobs, collectShapes } from './geometry.mjs';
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
 * component, named `prefix` + the variant value); `component` is a single one;
 * `node` is any layer, by id.
 * `rename` maps Figma variant values to export suffixes.
 */
const FILES = {
  logos: [
    {
      set: 'Logomark',
      prefix: 'Logomark',
      registry: 'logomarkArt',
      rename: { atomize_mark_plus: 'Plus', atomize_mark_custom: 'Custom' },
      keys: { atomize_mark_plus: 'plus', atomize_mark_custom: 'custom' },
      // The base colour of the "custom" mark is a literal in Figma, meant to be replaced.
      literals: { '#d7ff37': 'var(--az-logomark-color, #d7ff37)' },
    },
    { component: 'Logotype', name: 'Logotype' },
  ],
  web3: [
    { set: 'Token', prefix: 'Token', registry: 'tokenArt', rename: { '1inch': 'OneInch' } },
    { set: 'Network', prefix: 'Network', registry: 'networkArt' },
    { set: 'Wallet', prefix: 'Wallet', registry: 'walletArt' },
  ],
  payment: [
    // The card around the mark is drawn in CSS (its radius follows the theme): keep the mark only.
    { set: 'Payment_method', prefix: 'Payment', registry: 'paymentArt', content: true },
  ],
  // Glyphs that exist only as layers inside the mobile chrome components, addressed by node id.
  mobile: [
    { node: '22133:50909', name: 'KeyboardPlus' },
    { node: '22133:50749', name: 'KeyboardAsterisk' },
    { node: '22133:50917', name: 'KeyboardHash' },
    { node: '22132:50672', name: 'KeyboardEmoji' },
    { node: '22132:50673', name: 'KeyboardEmojiSolid' },
    { node: '12050:290', name: 'StatusWifi' },
    { node: '12051:6', name: 'StatusLens' },
    // Keyboard glyphs typed as SF Symbols: the outlines Figma derived for the text are used,
    // since the typeface is not distributed. `text` is a text layer, alone or inside `instance`.
    { instance: '22121:16533', text: '22116:33223', name: 'KeyboardShiftFilled' },
    { instance: '22122:36011', text: '22116:33223', name: 'KeyboardShift' },
    { instance: '22121:16541', text: '22116:33223', name: 'KeyboardDelete' },
    { instance: '22122:36489', name: 'KeyboardDeleteLeft' },
    { instance: '22121:16545', name: 'KeyboardReturn' },
    { text: '22121:16689', name: 'KeyboardMic' },
    { text: '22122:36262', name: 'KeyboardSearch' },
    { node: '22122:36384', name: 'KeyboardAbc' },
    { node: '22122:36363', name: 'KeyboardCategoryStarEyes' },
    { node: '22122:36365', name: 'KeyboardCategoryRecents' },
    { node: '22122:36367', name: 'KeyboardCategoryEmoji' },
    { node: '22122:36369', name: 'KeyboardCategoryDogs' },
    { node: '22122:36371', name: 'KeyboardCategoryFoodAndDrink' },
    { node: '22122:36373', name: 'KeyboardCategoryVehicles' },
    { node: '22122:36375', name: 'KeyboardCategoryObjects' },
    { node: '22122:36377', name: 'KeyboardCategoryFavorites' },
    { node: '22122:36379', name: 'KeyboardCategoryFlags' },
    { node: '22122:36381', name: 'KeyboardCategoryDelete' },
  ],
};

/** Raster fills are embedded at this multiple of the size they are drawn at. */
const RASTER_SCALE = 4;
const imagesDir = join(root, '.figma/extracted/images');
const scratch = mkdtempSync(join(tmpdir(), 'atomize-assets-'));

/** Downscales an image fill with `sips` (macOS) and returns it as a data URI. */
function raster(hash, width, height) {
  const source = join(imagesDir, hash);
  if (!existsSync(source))
    throw new Error(`Image ${hash} not found: unzip the .fig images into .figma/extracted/images`);
  const side = Math.ceil(Math.max(width, height) * RASTER_SCALE);
  const out = join(scratch, `${hash}-${side}.png`);
  execFileSync('sips', ['-s', 'format', 'png', '-Z', String(side), source, '--out', out], {
    stdio: 'ignore',
  });
  return `data:image/png;base64,${readFileSync(out).toString('base64')}`;
}

const kebab = (s) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/[\s_.]+/g, '-')
    .toLowerCase();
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

function build(node, name, { literals = {}, inset = 0 } = {}) {
  const literal = (color) => literals[color] ?? color;
  const gradients = [];
  const images = [];
  const layers = [];
  let current = null;
  const options = inset
    ? { rootTransform: { m00: 1, m01: 0, m02: -inset, m10: 0, m11: 1, m12: -inset }, skipRoot: true }
    : {};
  for (const shape of collectShapes(doc, blobs, node, () => null, options)) {
    if (current?.node !== shape.node) {
      const fx = effectsOf(shape.node, literal);
      current = { node: shape.node, s: [], ...(fx.length ? { fx } : {}) };
      layers.push(current);
    }
    const paint = shape.rawPaint;
    // A token already carries its alpha (and changes it with the theme).
    const bound = paint.type === 'SOLID' && colorOf(paint.color, paint.colorVar).startsWith('var(');
    const opacity = bound ? shape.layerOpacity : shape.opacity;
    const base = {
      d: shape.d,
      ...(shape.fillRule ? { r: 1 } : {}),
      ...(opacity < 1 ? { o: round2(opacity) } : {}),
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
    } else if (paint.type === 'IMAGE') {
      const t = shape.transform;
      if (t.m01 || t.m10) throw new Error(`${name}: rotated image fill on "${shape.node.name}"`);
      const { x: w, y: h } = shape.node.size;
      images.push({
        h: raster(paint.image.hash.hex, w * t.m00, h * t.m11),
        b: [t.m02, t.m12, w * t.m00, h * t.m11].map(round2),
        ...(paint.imageScaleMode === 'STRETCH' ? { st: 1 } : {}),
      });
      current.s.push({ ...base, i: images.length - 1 });
    } else {
      throw new Error(`${name}: unsupported paint ${paint.type} on "${shape.node.name}"`);
    }
  }
  if (!layers.length) throw new Error(`${name}: no geometry`);
  return {
    name,
    figma: node.name,
    box: [round2(node.size.x - inset * 2), round2(node.size.y - inset * 2)],
    layers: layers.map(({ s, fx }) => ({ s, ...(fx ? { fx } : {}) })),
    gradients,
    images,
  };
}

/**
 * Artwork from the glyph outlines Figma keeps for a text layer (em units, y up),
 * for text set in a typeface that cannot be shipped. Inside an instance, the
 * overridden text is the one whose characters the instance replaces.
 */
function buildText(entry) {
  const byId = (id) => doc.nodes.find((n) => n.guid && gid(n.guid) === id);
  let textNode = entry.text ? byId(entry.text) : null;
  let derived = textNode?.derivedTextData;
  if (entry.instance) {
    const instance = byId(entry.instance);
    if (!instance) throw new Error(`${entry.name}: instance ${entry.instance} not found`);
    const last = (path) => gid(path.guids[path.guids.length - 1]);
    const typed = (instance.symbolData?.symbolOverrides ?? []).filter((o) => o.textData);
    const target = entry.text ?? (typed.length === 1 ? last(typed[0].guidPath) : null);
    if (!target) throw new Error(`${entry.name}: name the text layer, ${typed.length} are overridden`);
    textNode = byId(target);
    derived = (instance.derivedSymbolData ?? []).find(
      (d) => d.derivedTextData && last(d.guidPath) === target,
    )?.derivedTextData;
  }
  if (!textNode || !derived?.glyphs?.length) throw new Error(`${entry.name}: no glyph outlines`);
  const paint = (textNode.fillPaints ?? []).find((p) => p.visible !== false);
  if (paint?.type !== 'SOLID') throw new Error(`${entry.name}: text paint is not a solid colour`);
  const fill = colorOf(paint.color, paint.colorVar);
  const opacity = fill.startsWith('var(') ? 1 : (paint.opacity ?? 1);
  // Glyph outlines close a contour before opening the next one, so they start with a
  // close command: an SVG path must start with a move, and end closed.
  const outline = (g) =>
    `${blobToPath(blobs[g.commandsBlob], {
      m00: g.fontSize,
      m01: 0,
      m02: g.position.x,
      m10: 0,
      m11: -g.fontSize,
      m12: g.position.y,
    }).replace(/^Z/, '')}Z`;
  const s = derived.glyphs.map((g) => ({
    d: outline(g),
    ...(opacity < 1 ? { o: round2(opacity) } : {}),
    f: fill,
  }));
  return {
    name: entry.name,
    figma: `${textNode.name} (${entry.instance ?? entry.text})`,
    box: [round2(derived.layoutSize.x), round2(derived.layoutSize.y)],
    layers: [{ s }],
    gradients: [],
    images: [],
  };
}

mkdirSync(outDir, { recursive: true });
for (const [file, entries] of Object.entries(FILES)) {
  const arts = [];
  const registries = [];
  for (const entry of entries) {
    if (entry.set) {
      const members = [];
      const set = doc.nodes.find(
        (n) => n.name === entry.set && doc.kids(n).some((k) => k.type === 'SYMBOL' && k.name.includes('=')),
      );
      if (!set) throw new Error(`Component set "${entry.set}" not found`);
      for (const variant of doc.kids(set).filter((k) => k.type === 'SYMBOL')) {
        const value = variant.name.split('=').pop().trim();
        // `content`: the variant is only a frame around one layer, which is the artwork.
        const source = entry.content ? doc.kids(variant).find((k) => k.visible !== false) : variant;
        const art = build(source, `${entry.prefix}${entry.rename?.[value] ?? pascal(value)}`, entry);
        art.figma = variant.name;
        arts.push(art);
        members.push([entry.keys?.[value] ?? kebab(value), art.name]);
      }
      members.sort((a, b) => a[0].localeCompare(b[0]));
      if (entry.registry) registries.push({ name: entry.registry, set: entry.set, members });
    } else if (entry.text || entry.instance) {
      arts.push(buildText(entry));
    } else if (entry.node) {
      const node = doc.nodes.find((n) => n.guid && gid(n.guid) === entry.node);
      if (!node) throw new Error(`Node ${entry.node} not found`);
      const art = build(node, entry.name, entry);
      art.figma = `${art.figma} (${entry.node})`;
      arts.push(art);
    } else {
      const node = doc.nodes.find((n) => n.type === 'SYMBOL' && n.name === entry.component);
      if (!node) throw new Error(`Component "${entry.component}" not found`);
      arts.push(build(node, entry.name, entry));
    }
  }
  arts.sort((a, b) => a.name.localeCompare(b.name));
  const body = arts
    .map(
      (a) =>
        `/** Figma: ${a.figma} */\nexport const ${a.name}Art = /*#__PURE__*/ createArt('${a.name}Art', ${JSON.stringify(a.box)}, ${JSON.stringify(a.layers)}${a.gradients.length || a.images.length ? `, ${JSON.stringify(a.gradients)}` : ''}${a.images.length ? `, ${JSON.stringify(a.images)}` : ''});`,
    )
    .join('\n\n');
  const registry = registries
    .map(
      (r) =>
        `\n/** Figma: ${r.set}, by variant. Importing it pulls in every member. */\nexport const ${r.name} = {\n${r.members.map(([key, name]) => `  ${/^[a-z][a-z0-9]*$/i.test(key) ? key : `'${key}'`}: ${name}Art,`).join('\n')}\n} as const;\n`,
    )
    .join('');
  writeFileSync(
    join(outDir, `${file}.tsx`),
    `// GENERATED by tools/figma/build-assets.mjs — do not edit.\nimport { createArt } from '../createArt';\n\n${body}\n${registry}`,
  );
  console.log(`assets: ${file} — ${arts.map((a) => a.name).join(', ')}`);
}
