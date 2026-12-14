/**
 * Turns Figma paints into CSS/SVG values for the icon and asset generators.
 * Colours bound to a Figma variable become `var(--az-…)`, so generated artwork
 * follows the theme; unbound colours stay literal.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { cssColor, gid } from './lib.mjs';

export const round2 = (n) => Math.round(n * 100) / 100;

export function createPainter(root) {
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

  const solidKey = (paint) =>
    [paint.color.r, paint.color.g, paint.color.b].map((v) => Math.round(v * 255)).join(',');

  /** Gradient stops as [offset, colour]. */
  const stopsOf = (paint) =>
    (paint.stopsVar?.length ? paint.stopsVar : paint.stops).map((stop) => [
      round2(stop.position),
      colorOf(stop.color, stop.colorVar),
    ]);

  /**
   * Matrix [a, b, c, d, e, f] from Figma's gradient space (the ramp runs along x
   * from 0 to 1; radial gradients are the circle of radius 0.5 around 0.5, 0.5)
   * to artwork coordinates.
   */
  function gradientMatrix(paint, shape) {
    const { m00, m01, m02, m10, m11, m12 } = paint.transform;
    const det = m00 * m11 - m01 * m10;
    // Inverse of the paint transform: gradient space → the node's unit square.
    const inv = {
      a: m11 / det,
      c: -m01 / det,
      e: (m01 * m12 - m11 * m02) / det,
      b: -m10 / det,
      d: m00 / det,
      f: (m10 * m02 - m00 * m12) / det,
    };
    const { x: w, y: h } = shape.node.size;
    const t = shape.transform;
    // node transform · scale(size) · inverse
    const sa = inv.a * w,
      sb = inv.b * h,
      sc = inv.c * w,
      sd = inv.d * h,
      se = inv.e * w,
      sf = inv.f * h;
    return [
      t.m00 * sa + t.m01 * sb,
      t.m10 * sa + t.m11 * sb,
      t.m00 * sc + t.m01 * sd,
      t.m10 * sc + t.m11 * sd,
      t.m00 * se + t.m01 * sf + t.m02,
      t.m10 * se + t.m11 * sf + t.m12,
    ].map((v) => Math.round(v * 1000) / 1000);
  }

  /** End points [x1, y1, x2, y2] of a linear gradient, in artwork coordinates. */
  function gradientPoints(paint, shape) {
    const [a, b, c, d, e, f] = gradientMatrix(paint, shape);
    const at = (x, y) => [round2(a * x + c * y + e), round2(b * x + d * y + f)];
    return [...at(0, 0.5), ...at(1, 0.5)];
  }

  return { colorOf, gradientMatrix, gradientPoints, round2, solidKey, stopsOf };
}
