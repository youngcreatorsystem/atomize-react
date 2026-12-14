import { readFileSync } from 'node:fs';

/** Loads the decoded node list and builds lookup indexes. */
export function loadDocument(ndjsonPath) {
  const nodes = readFileSync(ndjsonPath, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map((l) => JSON.parse(l));
  const byId = new Map(nodes.map((n) => [gid(n.guid), n]));
  const children = new Map();
  for (const n of nodes) {
    const p = gid(n.parentIndex?.guid);
    if (!p) continue;
    if (!children.has(p)) children.set(p, []);
    children.get(p).push(n);
  }
  for (const list of children.values()) {
    list.sort((a, b) =>
      a.parentIndex.position < b.parentIndex.position
        ? -1
        : a.parentIndex.position > b.parentIndex.position
          ? 1
          : 0,
    );
  }
  const kids = (n) => children.get(gid(n.guid)) ?? [];
  const walk = (n, fn, depth = 0) => {
    fn(n, depth);
    for (const k of kids(n)) walk(k, fn, depth + 1);
  };
  const parent = (n) => byId.get(gid(n.parentIndex?.guid));
  const pageOf = (n) => {
    let cur = n;
    while (cur && cur.type !== 'CANVAS') cur = parent(cur);
    return cur;
  };
  return { nodes, byId, kids, walk, parent, pageOf };
}

export const gid = (g) => (g ? `${g.sessionID}:${g.localID}` : null);

const to255 = (v) => Math.round(v * 255);
const hex2 = (v) => to255(v).toString(16).padStart(2, '0');

/** Figma RGBA (0..1 floats) → CSS colour. Opaque colours become #rrggbb. */
export function cssColor(c, opacity = 1) {
  if (!c) return null;
  const a = Math.round((c.a ?? 1) * opacity * 1000) / 1000;
  if (a >= 1) return `#${hex2(c.r)}${hex2(c.g)}${hex2(c.b)}`;
  return `rgba(${to255(c.r)}, ${to255(c.g)}, ${to255(c.b)}, ${a})`;
}

export const round = (v, d = 3) => (typeof v === 'number' ? Math.round(v * 10 ** d) / 10 ** d : v);

/** Strips emoji / arrows / decoration Figma authors put in layer names. */
export function cleanName(name) {
  return String(name ?? '')
    .replace(/[\p{Extended_Pictographic}️‍]/gu, '')
    .replace(/[↪→⸻✦]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
