#!/usr/bin/env node
/**
 * Prints an implementation spec for a component set (or component): every
 * variant's layer tree with layout, paints, effects and text — expressed with
 * the variable / style names bound in Figma, so components can be coded with
 * tokens only. The first variant is printed in full, the others as diffs.
 *
 * Usage: node spec.mjs "<Set name>" [--filter "Size=md"] [--full] [--depth N]
 *        node spec.mjs <node id, e.g. 22100:32137> [--depth N]   any frame, such as a template
 */
import { loadDocument, gid, cssColor, round, cleanName } from './lib.mjs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const name = args[0];
const opt = (flag) => {
  const i = args.indexOf(flag);
  return i === -1 ? undefined : (args[i + 1] ?? true);
};
const filter = opt('--filter');
const full = args.includes('--full');
/** --brief: only root + text/vector paint lines, one per variant (colour matrices). */
const brief = args.includes('--brief');
const maxDepth = Number(opt('--depth') ?? 12);
if (!name) {
  console.error('Usage: node spec.mjs "<Set name>" [--filter "Size=md"] [--full] [--depth N]');
  process.exit(1);
}

const doc = loadDocument(join(here, '../../.figma/decoded/nodes.ndjson'));
const { nodes, byId, kids, parent } = doc;

const sets = new Map(nodes.filter((n) => n.type === 'VARIABLE_SET').map((s) => [gid(s.guid), s]));
const vars = new Map(nodes.filter((n) => n.type === 'VARIABLE').map((v) => [gid(v.guid), v]));
const styles = new Map(nodes.filter((n) => n.styleType).map((s) => [gid(s.guid), s]));
const varName = (g) => {
  const v = vars.get(gid(g));
  if (!v) return null;
  const set = cleanName(sets.get(gid(v.variableSetID?.guid))?.name ?? '');
  // Collection prefix is dropped for the unambiguous ones to keep lines short.
  return ['Theme', 'Spacing + Sizing', 'Radius'].includes(set) ? v.name : `${set}:${v.name}`;
};
const alias = (d) => (d?.value?.alias ? varName(d.value.alias.guid) : null);
const styleName = (ref) => styles.get(gid(ref?.guid))?.name ?? null;
const masterOf = (sym) => {
  const p = parent(sym);
  return p?.isStateGroup ? `${p.name}{${cleanVariant(sym.name)}}` : sym.name;
};
const cleanVariant = (n) =>
  n
    .split(', ')
    .map((p) => p.split('=').map(cleanName).join('='))
    .join(',');

function paintStr(p) {
  if (!p || p.visible === false) return null;
  if (p.type === 'SOLID') return alias(p.colorVar) ?? cssColor(p.color, p.opacity ?? 1);
  if (p.type?.startsWith('GRADIENT')) {
    const stops = (p.stopsVar ?? p.stops ?? []).map(
      (s) => `${alias(s.colorVar) ?? cssColor(s.color)}@${round(s.position, 2)}`,
    );
    return `${p.type.replace('GRADIENT_', '').toLowerCase()}-gradient(${stops.join(' → ')})`;
  }
  if (p.type === 'IMAGE') return 'image';
  return p.type;
}
const paints = (list) => (list ?? []).map(paintStr).filter(Boolean).join(' + ') || null;

function effectStr(e) {
  if (e.visible === false) return null;
  const c = alias(e.colorVar) ?? cssColor(e.color);
  const kind =
    { DROP_SHADOW: 'drop', INNER_SHADOW: 'inner', BACKGROUND_BLUR: 'bg-blur', FOREGROUND_BLUR: 'blur' }[
      e.type
    ] ?? e.type;
  if (kind.includes('blur')) return `${kind}(${round(e.radius)})`;
  return `${kind}(${round(e.offset?.x ?? 0)} ${round(e.offset?.y ?? 0)} ${round(e.radius ?? 0)} ${round(e.spread ?? 0)} ${c})`;
}

/** Variable bindings on numeric fields (padding, gap, radius, size…). */
function bindings(n) {
  const out = {};
  for (const e of n.variableConsumptionMap?.entries ?? []) {
    const a = alias(e.variableData);
    if (a) out[e.variableField] = a;
  }
  return out;
}

function propsOf(n, ctx) {
  const b = bindings(n);
  const bound = (field, value) => (b[field] ? `${b[field]}(${round(value)})` : round(value));
  const p = {};
  if (n.visible === false) p.hidden = true;
  if (n.size) p.size = `${round(n.size.x, 1)}×${round(n.size.y, 1)}`;
  if (n.opacity !== undefined && n.opacity !== 1) p.opacity = round(n.opacity);
  if (n.stackMode && n.stackMode !== 'NONE') {
    p.layout =
      n.stackMode === 'HORIZONTAL'
        ? 'row'
        : n.stackMode === 'VERTICAL'
          ? 'column'
          : n.stackMode.toLowerCase();
    const top = n.stackVerticalPadding ?? 0;
    const left = n.stackHorizontalPadding ?? 0;
    // The file stores each side on its own: a side that is not there is 0, not a copy of the opposite one.
    const right = n.stackPaddingRight ?? 0;
    const bottom = n.stackPaddingBottom ?? 0;
    if (top || left || right || bottom) {
      p.pad = [
        bound('STACK_PADDING_TOP', top),
        bound('STACK_PADDING_RIGHT', right),
        bound('STACK_PADDING_BOTTOM', bottom),
        bound('STACK_PADDING_LEFT', left),
      ].join(' ');
    }
    if (n.stackSpacing) p.gap = bound('STACK_SPACING', n.stackSpacing);
    if (n.stackPrimaryAlignItems) p.justify = n.stackPrimaryAlignItems.toLowerCase();
    if (n.stackCounterAlignItems) p.align = n.stackCounterAlignItems.toLowerCase();
    p.sizing = `${(n.stackPrimarySizing ?? 'AUTO') === 'FIXED' ? 'fixed' : 'hug'}/${(n.stackCounterSizing ?? 'FIXED') === 'FIXED' ? 'fixed' : 'hug'}`;
    if (n.stackWrap === 'WRAP') p.wrap = true;
  }
  if (n.stackChildPrimaryGrow) p.grow = n.stackChildPrimaryGrow;
  if (n.stackChildAlignSelf) p.self = n.stackChildAlignSelf.toLowerCase();
  if (n.stackPositioning === 'ABSOLUTE')
    p.absolute = `${round(n.transform?.m02, 1)},${round(n.transform?.m12, 1)}`;
  if (b.WIDTH) p.w = b.WIDTH;
  if (b.HEIGHT) p.h = b.HEIGHT;
  if (n.minSize || n.maxSize) p.minmax = JSON.stringify({ min: n.minSize?.value, max: n.maxSize?.value });
  const radii = [
    n.rectangleTopLeftCornerRadius,
    n.rectangleTopRightCornerRadius,
    n.rectangleBottomRightCornerRadius,
    n.rectangleBottomLeftCornerRadius,
  ];
  const rb = b.RECTANGLE_TOP_LEFT_CORNER_RADIUS ?? b.CORNER_RADIUS;
  if (n.rectangleCornerRadiiIndependent && radii.some((r) => r)) {
    const allSame = radii.every((r) => r === radii[0]);
    p.radius = allSame
      ? rb
        ? `${rb}(${round(radii[0])})`
        : round(radii[0])
      : `${radii.map((r) => round(r ?? 0)).join('/')}${rb ? ` [${rb}]` : ''}`;
  } else if (n.cornerRadius) p.radius = rb ? `${rb}(${round(n.cornerRadius)})` : round(n.cornerRadius);
  // A node that references a style may omit the paints/effects themselves: the
  // style is the source of truth, so resolve through it when local data is absent.
  const styleNode = (ref) => styles.get(gid(ref?.guid));
  const fillStyle = styleName(n.styleIdForFill);
  const fill = paints(n.fillPaints) ?? (fillStyle ? paints(styleNode(n.styleIdForFill).fillPaints) : null);
  if (fill) p.fill = fillStyle ? `style:${fillStyle}` : fill;
  const strokeStyle = styleName(n.styleIdForStrokeFill);
  const stroke =
    paints(n.strokePaints) ?? (strokeStyle ? paints(styleNode(n.styleIdForStrokeFill).fillPaints) : null);
  if (stroke && n.type !== 'TEXT') {
    const weights = [n.borderTopWeight, n.borderRightWeight, n.borderBottomWeight, n.borderLeftWeight];
    const w = n.borderStrokeWeightsIndependent
      ? weights.map((x) => round(x ?? 0)).join('/')
      : round(n.strokeWeight);
    p.stroke = `${strokeStyle ? `style:${strokeStyle}` : stroke} ${w}px ${String(n.strokeAlign ?? '').toLowerCase()}${n.dashPattern?.length ? ` dash(${n.dashPattern.join(',')})` : ''}`;
  }
  const effectStyle = styleName(n.styleIdForEffect);
  const fx = (n.effects ?? (effectStyle ? styleNode(n.styleIdForEffect).effects : []) ?? [])
    .map(effectStr)
    .filter(Boolean);
  if (fx.length || effectStyle) p.effect = effectStyle ? `style:${effectStyle}` : fx.join('; ');
  if (n.type === 'TEXT') {
    const ts = styleName(n.styleIdForText);
    p.text = JSON.stringify((n.textData?.characters ?? '').slice(0, 40));
    p.font = ts
      ? `style:${ts}`
      : `${n.fontName?.family} ${n.fontName?.style} ${round(n.fontSize)}/${round(n.lineHeight?.value)}`;
    if (n.textAlignHorizontal && n.textAlignHorizontal !== 'LEFT')
      p.textAlign = n.textAlignHorizontal.toLowerCase();
    if (n.textTruncation === 'ENDING') p.truncate = n.maxLines ?? 1;
    if (n.textCase && n.textCase !== 'ORIGINAL') p.case = n.textCase.toLowerCase();
    if (n.textDecoration && n.textDecoration !== 'NONE') p.decoration = n.textDecoration.toLowerCase();
    if (n.textAutoResize) p.autoResize = n.textAutoResize.toLowerCase();
  }
  if (n.frameMaskDisabled === false && n.type === 'FRAME' && kids(n).length) p.clip = true;
  if (n.mask) p.mask = true;
  if (n.blendMode && !['PASS_THROUGH', 'NORMAL'].includes(n.blendMode)) p.blend = n.blendMode.toLowerCase();
  // Which component properties drive this layer.
  const refs = (n.componentPropRefs ?? [])
    .map((r) => {
      const def = ctx.propDefs.get(gid(r.defID));
      return def ? `${r.componentPropNodeField.toLowerCase()}←${cleanName(def.name)}` : null;
    })
    .filter(Boolean);
  if (refs.length) p.prop = refs.join(',');
  return p;
}

function overridesOf(inst, ctx) {
  const out = [];
  for (const o of inst.symbolData?.symbolOverrides ?? []) {
    const path = (o.guidPath?.guids ?? []).map((g) => byId.get(gid(g))?.name ?? gid(g)).join(' > ');
    const bits = [];
    if (o.visible !== undefined) bits.push(`visible=${o.visible}`);
    if (o.fillPaints) bits.push(`fill=${paints(o.fillPaints)}`);
    if (o.strokePaints) bits.push(`stroke=${paints(o.strokePaints)}`);
    if (o.textData?.characters !== undefined)
      bits.push(`text=${JSON.stringify(o.textData.characters.slice(0, 30))}`);
    if (o.overriddenSymbolID) {
      const s = byId.get(gid(o.overriddenSymbolID));
      bits.push(`swap=${s ? masterOf(s) : gid(o.overriddenSymbolID)}`);
    }
    if (o.styleIdForText) bits.push(`font=style:${styleName(o.styleIdForText)}`);
    if (o.opacity !== undefined) bits.push(`opacity=${round(o.opacity)}`);
    if (o.size) bits.push(`size=${round(o.size.x, 1)}×${round(o.size.y, 1)}`);
    for (const a of o.componentPropAssignments ?? []) {
      const v =
        a.value?.boolValue ??
        a.value?.textValue?.characters ??
        (a.value?.guidValue ? masterOf(byId.get(gid(a.value.guidValue)) ?? { name: '?' }) : undefined);
      const def = ctx.allPropDefs.get(gid(a.defID));
      bits.push(`${cleanName(def?.name ?? gid(a.defID))}=${v}`);
    }
    const vb = (o.variableConsumptionMap?.entries ?? [])
      .map((e) => `${e.variableField.toLowerCase()}=${alias(e.variableData)}`)
      .filter((s) => !s.endsWith('null'));
    bits.push(...vb);
    if (bits.length) out.push(`${path || '(self)'}: ${bits.join(' ')}`);
  }
  for (const a of inst.componentPropAssignments ?? []) {
    const def = ctx.allPropDefs.get(gid(a.defID));
    const v =
      a.value?.boolValue ??
      a.value?.textValue?.characters ??
      (a.value?.guidValue ? masterOf(byId.get(gid(a.value.guidValue)) ?? { name: '?' }) : undefined);
    out.push(`(self): ${cleanName(def?.name ?? gid(a.defID))}=${v}`);
  }
  return out;
}

/** Flattens a variant into ordered [path, line] entries. */
function flatten(root, ctx) {
  const rows = [];
  const visit = (n, path, depth) => {
    const p = propsOf(n, ctx);
    let label =
      n.type === 'INSTANCE'
        ? 'instance'
        : n.type.toLowerCase().replace('rounded_rectangle', 'rect').replace('boolean_operation', 'bool');
    if (n.type === 'INSTANCE') {
      const sym = byId.get(gid(n.symbolData?.symbolID));
      p.of = sym ? masterOf(sym) : '?';
      const ov = overridesOf(n, ctx);
      if (ov.length) p.overrides = `[${ov.join(' | ')}]`;
    }
    rows.push([path, depth, label, p]);
    if (n.type === 'INSTANCE' || depth >= maxDepth) return;
    const seen = new Map();
    for (const k of kids(n)) {
      if (
        ['VECTOR', 'BOOLEAN_OPERATION'].includes(k.type) &&
        depth > 0 &&
        kids(n).every((x) => ['VECTOR', 'BOOLEAN_OPERATION', 'ELLIPSE'].includes(x.type)) &&
        kids(n).length > 3
      ) {
        // Illustration internals: summarise instead of listing every path.
        if (!seen.has('__art')) {
          seen.set('__art', 1);
          rows.push([`${path}/…`, depth + 1, 'artwork', { layers: kids(n).length }]);
        }
        continue;
      }
      const c = (seen.get(k.name) ?? 0) + 1;
      seen.set(k.name, c);
      visit(k, `${path}/${cleanName(k.name) || k.type}${c > 1 ? `#${c}` : ''}`, depth + 1);
    }
  };
  visit(root, '', 0);
  return rows;
}

const fmt = (p) =>
  Object.entries(p)
    .map(([k, v]) => (v === true ? k : `${k}=${v}`))
    .join(' · ');

// A name finds a component set or a component; `<session>:<local>` finds any node (e.g. a template frame).
const target = /^\d+:\d+$/.test(name)
  ? byId.get(name)
  : (nodes.find((n) => n.isStateGroup && n.name === name) ??
    nodes.find((n) => n.type === 'SYMBOL' && n.name === name));
if (!target) {
  console.error(`No component set or component named "${name}"`);
  process.exit(1);
}

const allPropDefs = new Map();
for (const n of nodes) for (const d of n.componentPropDefs ?? []) if (d.name) allPropDefs.set(gid(d.id), d);

const isSet = !!target.isStateGroup;
const variants = isSet ? kids(target).filter((k) => k.type === 'SYMBOL') : [target];
// Variant-level prop defs point at the set-level definition through parentPropDefId.
const propDefs = new Map();
for (const d of target.componentPropDefs ?? []) if (d.name) propDefs.set(gid(d.id), d);
for (const v of variants)
  for (const d of v.componentPropDefs ?? []) {
    const base = d.parentPropDefId ? allPropDefs.get(gid(d.parentPropDefId)) : d.name ? d : null;
    if (base) propDefs.set(gid(d.id), base);
  }
const ctx = { propDefs, allPropDefs };

console.log(`# ${name} — ${isSet ? `${variants.length} variants` : 'component'}`);
if (isSet) {
  for (const a of target.stateGroupPropertyValueOrders ?? [])
    console.log(`axis ${cleanName(a.property)}: ${a.values.map(cleanName).join(' | ')}`);
  const set = propsOf(target, ctx);
  console.log(
    `props: ${[...new Set([...propDefs.values()].filter((d) => d.type && d.type !== 'VARIANT').map((d) => `${cleanName(d.name)}:${d.type.toLowerCase()}`))].join(', ') || '—'}`,
  );
  void set;
}

// Filters match whole `axis=value` pairs, so `Type=primary` does not catch `primary_light`.
const selected = variants.filter(
  (v) =>
    !filter ||
    String(filter)
      .split(',')
      .every((f) => cleanVariant(v.name).split(',').includes(f.trim())),
);
let base = null;
for (const v of selected) {
  const rows = flatten(v, ctx);
  const title = isSet ? cleanVariant(v.name) : v.name;
  if (brief) {
    const pick = (p) =>
      ['fill', 'stroke', 'effect', 'opacity']
        .filter((k) => p[k])
        .map((k) => `${k}=${p[k]}`)
        .join(' ');
    const parts = rows
      .filter(
        ([, depth, label, p]) =>
          depth === 0 ||
          label === 'text' ||
          (label === 'instance' && /fill=/.test(p.overrides ?? '')) ||
          (depth > 0 && (p.fill || p.stroke) && label !== 'instance'),
      )
      .map(([path, depth, label, p]) => {
        if (label === 'instance')
          return `${path.split('/').pop()}{${(p.overrides.match(/fill=[^ |\]]+/) ?? [''])[0]}}`;
        return `${depth === 0 ? 'root' : path.split('/').pop()}{${pick(p)}}`;
      });
    console.log(`${title} :: ${[...new Set(parts)].join(' ')}`);
    continue;
  }
  if (!base || full) {
    console.log(`\n## ${title}${base ? '' : '  (base, full tree)'}`);
    for (const [path, depth, label, p] of rows)
      console.log(`${'  '.repeat(depth)}${path.split('/').pop() || '(root)'} <${label}> ${fmt(p)}`);
    if (!base) base = new Map(rows.map(([path, , label, p]) => [path, { label, p }]));
    continue;
  }
  const diffs = [];
  const seen = new Set();
  for (const [path, , label, p] of rows) {
    seen.add(path);
    const b = base.get(path);
    if (!b) {
      diffs.push(`  + ${path} <${label}> ${fmt(p)}`);
      continue;
    }
    const changed = {};
    for (const k of new Set([...Object.keys(p), ...Object.keys(b.p)]))
      if (String(p[k]) !== String(b.p[k])) changed[k] = p[k] ?? '∅';
    if (Object.keys(changed).length) diffs.push(`  ~ ${path || '(root)'}: ${fmt(changed)}`);
  }
  for (const path of base.keys()) if (!seen.has(path)) diffs.push(`  - ${path}`);
  console.log(`\n## ${title}\n${diffs.join('\n') || '  (identical to base)'}`);
}
