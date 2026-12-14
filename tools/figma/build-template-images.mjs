#!/usr/bin/env node
/**
 * Generates the photographs the example screens (Figma: "Example Screens")
 * place directly on the canvas, for the templates that rebuild those screens.
 *   tools/figma/template-images.json      which picture goes to which template:
 *     { "node": "<id>" }                               the image fill of a layer
 *     { "image": "<hash>", "in": "<id>", "size": [w, h] }  a fill overridden inside
 *       the instance "in" (an avatar, say), which is no layer of its own; "size"
 *       is the size Figma draws it at
 *   → packages/ui/src/templates/<Template>/images/<name>.webp
 *   → packages/ui/src/templates/<Template>/images.ts   (name → URL)
 *
 * Templates are examples for the explorer, not part of the published package,
 * so the images are plain files that the bundler serves, not data URIs.
 * The crop of a layer is applied; Figma's image adjustments (exposure,
 * temperature, vibrance…) are not: there is no public definition of them.
 *
 * Requires the local decode (.figma/decoded), the images unzipped from the .fig
 * (.figma/extracted/images) and `cwebp` (brew install webp). The output is committed.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadDocument } from './lib.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const doc = loadDocument(join(root, '.figma/decoded/nodes.ndjson'));
const imagesDir = join(root, '.figma/extracted/images');
const manifest = JSON.parse(readFileSync(join(here, 'template-images.json'), 'utf8'));

/** Images are stored at this multiple of the size Figma draws them at, never upscaled. */
const SCALE = 2;

const idOf = (node) => `${node.guid.sessionID}:${node.guid.localID}`;
const byId = new Map(doc.nodes.map((node) => [idOf(node), node]));
const hashOf = (paint) => (typeof paint.image.hash === 'string' ? paint.image.hash : paint.image.hash.hex);

function pngSize(file) {
  const header = readFileSync(file).subarray(0, 24);
  // PNG: width and height follow the IHDR tag. Anything else is left to cwebp, unresized.
  if (header.toString('latin1', 12, 16) !== 'IHDR') return undefined;
  return [header.readUInt32BE(16), header.readUInt32BE(20)];
}

let total = 0;
for (const [template, images] of Object.entries(manifest)) {
  const templateDir = join(root, 'packages/ui/src/templates', template);
  if (!existsSync(templateDir)) throw new Error(`Template folder not found: ${template}`);
  const outDir = join(templateDir, 'images');
  rmSync(outDir, { recursive: true, force: true });
  mkdirSync(outDir, { recursive: true });

  const lines = [];
  for (const [name, entry] of Object.entries(images)) {
    const { alt } = entry;
    const id = entry.node ?? entry.in;
    const node = byId.get(id);
    if (!node) throw new Error(`${template}.${name}: node ${id} not found`);
    let paint;
    let drawn;
    if (entry.node) {
      paint = (node.fillPaints ?? []).find((p) => p.type === 'IMAGE' && p.visible !== false);
      drawn = [node.size.x, node.size.y];
    } else {
      const overridden = (node.symbolData?.symbolOverrides ?? []).flatMap((o) => o.fillPaints ?? []);
      paint = overridden.find((p) => p.type === 'IMAGE' && p.visible !== false && hashOf(p) === entry.image);
      drawn = entry.size;
    }
    if (!paint) throw new Error(`${template}.${name}: node ${id} has no such image fill`);
    const source = join(imagesDir, hashOf(paint));
    if (!existsSync(source))
      throw new Error(`Image ${hashOf(paint)} not found: unzip the .fig images into .figma/extracted/images`);

    // What the layer shows of the picture. "Crop" (STRETCH) stores the visible
    // part in the paint's transform, as fractions of the picture; "fill" centres
    // and covers, which the browser does again with object-fit.
    const size = pngSize(source);
    let shown = size;
    let crop = [];
    if (size && paint.imageScaleMode === 'STRETCH' && paint.transform) {
      const { m00, m02, m11, m12 } = paint.transform;
      const box = [m02 * size[0], m12 * size[1], m00 * size[0], m11 * size[1]].map(Math.round);
      const inside = box[0] >= 0 && box[1] >= 0 && box[0] + box[2] <= size[0] && box[1] + box[3] <= size[1];
      if (!inside) throw new Error(`${template}.${name}: the crop of ${id} leaves the picture`);
      if (box[2] < size[0] || box[3] < size[1]) {
        crop = ['-crop', ...box.map(String)];
        shown = [box[2], box[3]];
      }
    }
    // Keep enough pixels for the longer side of the layer, never upscale.
    const want = [drawn[0] * SCALE, drawn[1] * SCALE];
    const ratio = shown ? Math.max(want[0] / shown[0], want[1] / shown[1]) : 1;
    const resize = shown && ratio < 1 ? ['-resize', String(Math.ceil(shown[0] * ratio)), '0'] : [];
    // `heroPhoto` → hero-photo.webp
    const file = name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    const out = join(outDir, `${file}.webp`);
    execFileSync('cwebp', [
      ...['-quiet', '-q', '82', '-alpha_q', '100', '-m', '6'],
      ...crop,
      ...resize,
      source,
      '-o',
      out,
    ]);
    total += statSync(out).size;
    lines.push(
      `/** Figma: ${entry.node ? '' : 'a fill inside '}${node.name} (${id}), drawn ${Math.round(drawn[0])}×${Math.round(drawn[1])}.${alt ? ` ${alt}` : ''} */`,
      `export { default as ${name} } from './images/${file}.webp';`,
    );
  }
  writeFileSync(
    join(templateDir, 'images.ts'),
    `// GENERATED by tools/figma/build-template-images.mjs — do not edit.\n\n${lines.join('\n')}\n`,
  );
  console.log(`template images: ${template} — ${Object.keys(images).length}`);
}
console.log(`template images: ${Math.round(total / 1024)} kB of WebP in all`);
