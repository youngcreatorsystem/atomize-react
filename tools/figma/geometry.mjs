import { readFileSync } from 'node:fs';
import { gid } from './lib.mjs';

/** Loads the geometry blobs written by decode-fig.mjs (one base64 blob per line). */
export function loadBlobs(path) {
  return readFileSync(path, 'utf8')
    .split('\n')
    .map((l) => Buffer.from(l, 'base64'));
}

const IDENTITY = { m00: 1, m01: 0, m02: 0, m10: 0, m11: 1, m12: 0 };
export const multiply = (a, b) => ({
  m00: a.m00 * b.m00 + a.m01 * b.m10,
  m01: a.m00 * b.m01 + a.m01 * b.m11,
  m02: a.m00 * b.m02 + a.m01 * b.m12 + a.m02,
  m10: a.m10 * b.m00 + a.m11 * b.m10,
  m11: a.m10 * b.m01 + a.m11 * b.m11,
  m12: a.m10 * b.m02 + a.m11 * b.m12 + a.m12,
});
const apply = (t, x, y) => [t.m00 * x + t.m01 * y + t.m02, t.m10 * x + t.m11 * y + t.m12];
const n = (v) => {
  const r = Math.round(v * 1000) / 1000;
  return Object.is(r, -0) ? '0' : String(r);
};

/**
 * Figma path blob → SVG path data. The blob is a stream of
 * [uint8 command][float32le coords…]: 0 close, 1 move, 2 line, 3 quad, 4 cubic.
 */
export function blobToPath(buf, t = IDENTITY) {
  const out = [];
  let o = 0;
  const pt = () => {
    const p = apply(t, buf.readFloatLE(o), buf.readFloatLE(o + 4));
    o += 8;
    return `${n(p[0])} ${n(p[1])}`;
  };
  while (o < buf.length) {
    const cmd = buf.readUInt8(o++);
    if (cmd === 0) out.push('Z');
    else if (cmd === 1) out.push(`M${pt()}`);
    else if (cmd === 2) out.push(`L${pt()}`);
    else if (cmd === 3) out.push(`Q${pt()} ${pt()}`);
    else if (cmd === 4) out.push(`C${pt()} ${pt()} ${pt()}`);
    else throw new Error(`Unknown path command ${cmd} at ${o - 1}`);
  }
  return out.join('');
}

/** Inside an instance Figma addresses a node by its `overrideKey` when it has one. */
const keyOf = (node) => gid(node.overrideKey ?? node.guid);

/**
 * What an instance changes in its master, by node path: the values Figma
 * derived for the instance's size (geometry, transforms), then the explicit overrides.
 */
function overridesOf(instance) {
  const map = new Map();
  for (const list of [instance.derivedSymbolData, instance.symbolData?.symbolOverrides]) {
    for (const { guidPath, ...props } of list ?? []) {
      const key = (guidPath?.guids ?? []).map(gid).join('/');
      map.set(key, { ...map.get(key), ...props });
    }
  }
  return map;
}

/** A master's node as the enclosing instances show it. */
function resolve(node, scopes) {
  let resolved = node;
  for (let i = scopes.length - 1; i >= 0; i--) {
    const props = scopes[i].map.get([...scopes[i].prefix, keyOf(node)].join('/'));
    if (props) resolved = { ...resolved, ...props };
  }
  return resolved;
}

const visiblePaints = (list) => (list ?? []).filter((p) => p.visible !== false && (p.opacity ?? 1) > 0);

/**
 * Collects the painted geometry of a node subtree as flat SVG-ready shapes,
 * in paint order, with transforms baked into the path data.
 * `paintOf(paint, node)` decides how a Figma paint is serialised.
 * `rootTransform` moves the artwork (e.g. to crop padding); `skipRoot` leaves out the root's own paints.
 */
export function collectShapes(
  doc,
  blobs,
  rootNode,
  paintOf,
  { rootTransform = IDENTITY, skipRoot = false } = {},
) {
  const shapes = [];
  const visit = (raw, transform, opacity, isRoot, scopes = []) => {
    const node = resolve(raw, scopes);
    // A mask layer only shapes what its siblings show; it is never painted itself.
    if (node.visible === false || node.mask) return;
    const t = isRoot ? rootTransform : multiply(transform, node.transform ?? IDENTITY);
    const alpha = opacity * (isRoot ? 1 : (node.opacity ?? 1));
    const fills = visiblePaints(node.fillPaints);
    const strokes = visiblePaints(node.strokePaints);
    const push = (geometry, paintList) => {
      for (const g of geometry ?? []) {
        const buf = blobs[g.commandsBlob];
        if (!buf?.length) continue;
        const d = blobToPath(buf, t);
        for (const paint of paintList) {
          shapes.push({
            d,
            fillRule: g.windingRule === 'ODD' ? 'evenodd' : undefined,
            opacity: alpha * (paint.opacity ?? 1),
            // Opacity of the layers alone. A paint bound to a colour variable repeats the
            // variable's alpha in `paint.opacity`: serialising both would apply it twice.
            layerOpacity: alpha,
            paint: paintOf(paint, node),
            rawPaint: paint,
            transform: t,
            node,
          });
        }
      }
    };
    // Frames/symbols only paint their own box when they carry a fill; vectors always do.
    if (!(isRoot && skipRoot)) {
      if (fills.length) push(node.fillGeometry, fills);
      if (strokes.length && (node.strokeWeight ?? 0) > 0) push(node.strokeGeometry, strokes);
    }
    if (node.type === 'INSTANCE') {
      const master = doc.byId.get(gid(node.symbolData?.symbolID));
      if (!master) return;
      // Outer instances win over inner ones, so the new scope goes first.
      const inner = [
        { map: overridesOf(node), prefix: [] },
        ...scopes.map((scope) => ({ map: scope.map, prefix: [...scope.prefix, keyOf(raw)] })),
      ];
      for (const k of doc.kids(master)) visit(k, t, alpha, false, inner);
      return;
    }
    // A boolean operation carries the resulting outline itself: its operands are not painted.
    if (node.type === 'BOOLEAN_OPERATION') return;
    for (const k of doc.kids(node)) visit(k, t, alpha, false, scopes);
  };
  visit(rootNode, IDENTITY, 1, true);
  return shapes;
}

/** Flattens an SVG path (M/L/Q/C/Z, absolute) into closed polygons, one per sub-path. */
function flatten(d) {
  const tokens = d.match(/[MLQCZ]|-?\d*\.?\d+(?:e-?\d+)?/g) ?? [];
  const polygons = [];
  let i = 0;
  const num = () => Number(tokens[i++]);
  let current = null;
  let cur = [0, 0];
  const to = (point) => {
    current?.push(point);
    cur = point;
  };
  while (i < tokens.length) {
    const cmd = tokens[i++];
    if (cmd === 'M') {
      cur = [num(), num()];
      current = [cur];
      polygons.push(current);
    } else if (cmd === 'L') {
      to([num(), num()]);
    } else if (cmd === 'Q') {
      const [p0, p1, p2] = [cur, [num(), num()], [num(), num()]];
      for (let s = 1; s <= 8; s++) {
        const t = s / 8;
        const u = 1 - t;
        to([
          u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
          u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
        ]);
      }
    } else if (cmd === 'C') {
      const [p0, p1, p2, p3] = [cur, [num(), num()], [num(), num()], [num(), num()]];
      for (let s = 1; s <= 12; s++) {
        const t = s / 12;
        const u = 1 - t;
        to([
          u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0],
          u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1],
        ]);
      }
    }
  }
  return polygons;
}

/**
 * Fraction of a `width`×`height` box painted by a set of shapes, by sampling a
 * grid and applying each shape's fill rule. Exact enough to tell an outline
 * glyph from its filled twin, whatever direction the contours were drawn in.
 */
export function coverage(shapes, width, height, resolution = 64) {
  const prepared = shapes.map((shape) => ({
    evenodd: shape.fillRule === 'evenodd',
    polygons: flatten(shape.d),
  }));
  let painted = 0;
  for (let row = 0; row < resolution; row++) {
    const y = ((row + 0.5) / resolution) * height;
    for (let col = 0; col < resolution; col++) {
      const x = ((col + 0.5) / resolution) * width;
      const inside = prepared.some(({ evenodd, polygons }) => {
        let winding = 0;
        let crossings = 0;
        for (const polygon of polygons) {
          for (let k = 0; k < polygon.length; k++) {
            const [x1, y1] = polygon[k];
            const [x2, y2] = polygon[(k + 1) % polygon.length];
            if (y1 <= y === y2 <= y) continue;
            if (x1 + ((y - y1) / (y2 - y1)) * (x2 - x1) <= x) continue;
            crossings++;
            winding += y2 > y1 ? 1 : -1;
          }
        }
        return evenodd ? crossings % 2 === 1 : winding !== 0;
      });
      if (inside) painted++;
    }
  }
  return painted / (resolution * resolution);
}
