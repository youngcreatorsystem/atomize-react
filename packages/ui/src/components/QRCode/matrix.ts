import { encode } from 'uqr';

export type QRCodeErrorCorrection = 'L' | 'M' | 'Q' | 'H';

/** A QR symbol as rows of modules, `true` for dark. No quiet zone. */
export type QRMatrix = readonly (readonly boolean[])[];

/** Encodes a value. Throws a RangeError when the value does not fit in a QR code. */
export function toMatrix(value: string, errorCorrection: QRCodeErrorCorrection): QRMatrix {
  return encode(value, { ecc: errorCorrection, border: 0 }).data;
}

/** The three 7×7 finder patterns sit in the corners, except the bottom end one. */
const FINDER = 7;
export const finderOrigins = (size: number): readonly (readonly [number, number])[] => [
  [0, 0],
  [size - FINDER, 0],
  [0, size - FINDER],
];
const inFinder = (size: number, x: number, y: number) =>
  (x < FINDER && y < FINDER) || (x >= size - FINDER && y < FINDER) || (x < FINDER && y >= size - FINDER);

const n = (value: number) => String(Math.round(value * 1000) / 1000);

/** Figma "Type=square": every dark module is a square; runs on a row are merged. */
export function squarePath(matrix: QRMatrix): string {
  const out: string[] = [];
  matrix.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      if (!row[x]) {
        x++;
        continue;
      }
      let end = x;
      while (row[end + 1]) end++;
      out.push(`M${x} ${y}h${end - x + 1}v1h${-(end - x + 1)}z`);
      x = end + 1;
    }
  });
  return out.join('');
}

/** A rounded square as a closed sub-path. */
function roundedSquare(x: number, y: number, side: number, radius: number): string {
  const straight = side - radius * 2;
  const arc = (dx: number, dy: number) => `a${n(radius)} ${n(radius)} 0 0 1 ${n(dx)} ${n(dy)}`;
  return (
    `M${n(x + radius)} ${n(y)}h${n(straight)}${arc(radius, radius)}v${n(straight)}${arc(-radius, radius)}` +
    `h${n(-straight)}${arc(-radius, -radius)}v${n(-straight)}${arc(radius, -radius)}z`
  );
}

/*
 * Figma "Type=round", measured on the 25-module sample in module units:
 * dots are 3.03px on a 4.414px pitch; the finder is a 7-module rounded square
 * (radius 9.93px) with a 5-module hole (6.18px) and a 3-module centre (3.75px).
 */
const DOT_RADIUS = 0.343;
const FINDER_RADII = [2.25, 1.4, 0.85] as const;

/** Figma "Type=round": dots for the modules, rounded squares for the finder patterns. Fill rule: evenodd. */
export function roundPath(matrix: QRMatrix): string {
  const size = matrix.length;
  const out: string[] = [];
  for (const [x, y] of finderOrigins(size)) {
    out.push(
      roundedSquare(x, y, 7, FINDER_RADII[0]),
      roundedSquare(x + 1, y + 1, 5, FINDER_RADII[1]),
      roundedSquare(x + 2, y + 2, 3, FINDER_RADII[2]),
    );
  }
  const r = n(DOT_RADIUS);
  const d = n(DOT_RADIUS * 2);
  matrix.forEach((row, y) => {
    row.forEach((dark, x) => {
      if (!dark || inFinder(size, x, y)) return;
      out.push(`M${n(x + 0.5 - DOT_RADIUS)} ${y + 0.5}a${r} ${r} 0 1 0 ${d} 0a${r} ${r} 0 1 0 -${d} 0z`);
    });
  });
  return out.join('');
}
