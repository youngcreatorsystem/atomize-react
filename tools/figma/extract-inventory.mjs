#!/usr/bin/env node
/**
 * Turns the decoded Figma document into three inventories:
 *   variables.json  – collections, modes, variables (raw + resolved per mode)
 *   styles.json     – text / effect / fill / grid styles
 *   components.json – pages → component sets & components, variants, props, deps
 *
 * Usage: node extract-inventory.mjs <nodes.ndjson> <out-dir>
 */
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadDocument, gid, cssColor, round, cleanName } from './lib.mjs';

const [, , input, outDir] = process.argv;
if (!input || !outDir) {
  console.error('Usage: node extract-inventory.mjs <nodes.ndjson> <out-dir>');
  process.exit(1);
}
const doc = loadDocument(input);
const { nodes, byId, kids, walk, parent } = doc;
mkdirSync(outDir, { recursive: true });

/* ───────────────────────────── variables ───────────────────────────── */

const sets = nodes.filter((n) => n.type === 'VARIABLE_SET');
const setById = new Map(sets.map((s) => [gid(s.guid), s]));
const variables = nodes.filter((n) => n.type === 'VARIABLE');
const varById = new Map(variables.map((v) => [gid(v.guid), v]));
const varSet = (v) => setById.get(gid(v.variableSetID?.guid));
const varRef = (v) => `${cleanName(varSet(v)?.name)}/${v.name}`;

function literal(value) {
  if (value.colorValue) return cssColor(value.colorValue);
  if (value.floatValue !== undefined) return round(value.floatValue, 4);
  if (value.textValue !== undefined) return value.textValue;
  if (value.boolValue !== undefined) return value.boolValue;
  return { unknown: Object.keys(value) };
}

/** Resolves a variable for a mode; aliased collections fall back to their first mode. */
function resolve(v, modeId, seen = new Set()) {
  const key = gid(v.guid);
  if (seen.has(key)) return null;
  seen.add(key);
  const entries = v.variableDataValues?.entries ?? [];
  const entry = entries.find((e) => gid(e.modeID) === modeId) ?? entries[0];
  if (!entry) return null;
  const { value } = entry.variableData;
  if (value.alias) {
    const target = varById.get(gid(value.alias.guid));
    if (!target) return null;
    const targetDefaultMode = gid(varSet(target)?.variableSetModes?.[0]?.id);
    return resolve(target, targetDefaultMode, seen);
  }
  return literal(value);
}

const collections = sets.map((s) => {
  const modes = (s.variableSetModes ?? []).map((m) => ({
    id: gid(m.id),
    name: cleanName(m.name),
    rawName: m.name,
  }));
  const vars = variables
    .filter((v) => gid(v.variableSetID?.guid) === gid(s.guid))
    .sort((a, b) => (a.sortPosition < b.sortPosition ? -1 : 1))
    .map((v) => {
      const values = {};
      for (const m of modes) {
        const entry = (v.variableDataValues?.entries ?? []).find((e) => gid(e.modeID) === m.id);
        if (!entry) continue;
        const { value } = entry.variableData;
        const target = value.alias ? varById.get(gid(value.alias.guid)) : null;
        values[m.name] = {
          ...(target ? { alias: varRef(target) } : {}),
          value: resolve(v, m.id),
        };
      }
      return {
        id: gid(v.guid),
        name: v.name,
        type: v.variableResolvedType,
        scopes: v.variableScopes ?? [],
        description: v.description || undefined,
        values,
      };
    });
  return {
    id: gid(s.guid),
    name: cleanName(s.name),
    rawName: s.name,
    modes: modes.map((m) => m.name),
    variables: vars,
  };
});

writeFileSync(join(outDir, 'variables.json'), JSON.stringify({ collections }, null, 1));

/* ─────────────────────────────── styles ────────────────────────────── */

const aliasName = (data) => {
  const g = data?.value?.alias?.guid;
  const v = g && varById.get(gid(g));
  return v ? varRef(v) : undefined;
};

function boundVars(n) {
  const out = {};
  for (const e of n.variableConsumptionMap?.entries ?? []) {
    const d = e.variableData;
    let name = aliasName(d);
    if (!name) {
      // Nested shapes (font style as float, etc.)
      const nested = JSON.stringify(d).match(/"alias":\{"guid":\{"sessionID":(\d+),"localID":(\d+)\}\}/);
      if (nested) {
        const v = varById.get(`${nested[1]}:${nested[2]}`);
        if (v) name = varRef(v);
      }
    }
    if (name) out[e.variableField] = name;
  }
  return out;
}

function paint(p) {
  if (!p || p.visible === false) return null;
  if (p.type === 'SOLID') {
    return { type: 'solid', color: cssColor(p.color, p.opacity ?? 1), var: aliasName(p.colorVar) };
  }
  if (p.type?.startsWith('GRADIENT')) {
    return {
      type: p.type.toLowerCase(),
      opacity: round(p.opacity ?? 1),
      transform:
        p.transform && Object.fromEntries(Object.entries(p.transform).map(([k, v]) => [k, round(v, 4)])),
      stops: (p.stopsVar ?? p.stops ?? []).map((s) => ({
        position: round(s.position, 4),
        color: cssColor(s.color),
        var: aliasName(s.colorVar),
      })),
    };
  }
  if (p.type === 'IMAGE') return { type: 'image', scaleMode: p.imageScaleMode };
  return { type: p.type };
}

function effect(e) {
  if (e.visible === false) return null;
  return {
    type: e.type,
    x: round(e.offset?.x ?? 0),
    y: round(e.offset?.y ?? 0),
    blur: round(e.radius ?? 0),
    spread: round(e.spread ?? 0),
    color: cssColor(e.color),
    var: aliasName(e.colorVar),
    vars:
      e.radiusVar || e.spreadVar || e.xVar || e.yVar
        ? {
            radius: aliasName(e.radiusVar),
            spread: aliasName(e.spreadVar),
            x: aliasName(e.xVar),
            y: aliasName(e.yVar),
          }
        : undefined,
  };
}

const styleNodes = nodes.filter((n) => n.styleType);
const styleById = new Map(styleNodes.map((n) => [gid(n.guid), n]));
const styles = { text: [], effect: [], fill: [], grid: [] };
for (const n of styleNodes.sort((a, b) => (a.sortPosition < b.sortPosition ? -1 : 1))) {
  if (n.styleType === 'TEXT') {
    styles.text.push({
      id: gid(n.guid),
      name: n.name,
      fontFamily: n.fontName?.family,
      fontStyle: n.fontName?.style,
      fontWeight: n.derivedTextData?.fontMetaData?.[0]?.fontWeight,
      fontSize: round(n.fontSize),
      lineHeight: n.lineHeight && { value: round(n.lineHeight.value), units: n.lineHeight.units },
      letterSpacing: n.letterSpacing && { value: round(n.letterSpacing.value), units: n.letterSpacing.units },
      textCase: n.textCase,
      textDecoration: n.textDecoration,
      paragraphSpacing: n.paragraphSpacing,
      vars: boundVars(n),
    });
  } else if (n.styleType === 'EFFECT') {
    styles.effect.push({
      id: gid(n.guid),
      name: n.name,
      effects: (n.effects ?? []).map(effect).filter(Boolean),
    });
  } else if (n.styleType === 'FILL') {
    styles.fill.push({
      id: gid(n.guid),
      name: n.name,
      paints: (n.fillPaints ?? []).map(paint).filter(Boolean),
    });
  } else if (n.styleType === 'GRID') {
    styles.grid.push({
      id: gid(n.guid),
      name: n.name,
      grids: (n.layoutGrids ?? []).map((g) => ({
        pattern: g.pattern,
        type: g.type,
        axis: g.axis,
        count: g.numSections,
        sectionSize: g.sectionSize,
        gutter: g.gutterSize,
        offset: g.offset,
      })),
    });
  }
}
writeFileSync(join(outDir, 'styles.json'), JSON.stringify(styles, null, 1));

/* ───────────────────────────── components ──────────────────────────── */

const isSet = (n) => !!n.isStateGroup;
const masterName = (sym) => {
  const p = parent(sym);
  return p && isSet(p) ? p.name : sym.name;
};

function describeProps(owner) {
  const defs = owner.componentPropDefs ?? [];
  const props = [];
  for (const d of defs) {
    if (!d.name || !d.type) continue;
    if (d.type === 'VARIANT') continue;
    let def;
    if (d.type === 'BOOL') def = d.initialValue?.boolValue;
    else if (d.type === 'TEXT') def = d.initialValue?.textValue?.characters;
    else if (d.type === 'INSTANCE_SWAP') {
      const target = byId.get(gid(d.initialValue?.guidValue));
      def = target ? masterName(target) : gid(d.initialValue?.guidValue);
    }
    props.push({ name: cleanName(d.name), rawName: d.name, type: d.type, default: def });
  }
  return props;
}

function collectUsage(root) {
  const deps = new Map();
  const vars = new Set();
  const textStyles = new Set();
  const effectStyles = new Set();
  const fillStyles = new Set();
  const interactions = new Set();
  const addStyle = (ref, bucket) => {
    const s = ref && styleById.get(gid(ref.guid));
    if (s) bucket.add(s.name);
  };
  walk(root, (n) => {
    if (n !== root && n.type === 'INSTANCE') {
      const sym = byId.get(gid(n.symbolData?.symbolID));
      if (sym) {
        const name = masterName(sym);
        deps.set(name, (deps.get(name) ?? 0) + 1);
      }
    }
    const blob = JSON.stringify([
      n.fillPaints,
      n.strokePaints,
      n.effects,
      n.variableConsumptionMap,
      n.symbolData?.symbolOverrides,
    ]);
    for (const m of blob.matchAll(/"alias":\{"guid":\{"sessionID":(\d+),"localID":(\d+)\}\}/g)) {
      const v = varById.get(`${m[1]}:${m[2]}`);
      if (v) vars.add(varRef(v));
    }
    addStyle(n.styleIdForText, textStyles);
    addStyle(n.styleIdForEffect, effectStyles);
    addStyle(n.styleIdForFill, fillStyles);
    addStyle(n.styleIdForStrokeFill, fillStyles);
    for (const i of n.prototypeInteractions ?? []) {
      if (i.isDeleted) continue;
      const act = i.actions?.[0];
      interactions.add(`${i.event?.interactionType}${act?.navigationType ? `→${act.navigationType}` : ''}`);
    }
  });
  return {
    deps: [...deps.entries()].sort((a, b) => b[1] - a[1]).map(([name, count]) => ({ name, count })),
    vars: [...vars].sort(),
    textStyles: [...textStyles].sort(),
    effectStyles: [...effectStyles].sort(),
    fillStyles: [...fillStyles].sort(),
    interactions: [...interactions].sort(),
  };
}

const pages = nodes
  .filter((n) => n.type === 'CANVAS' && !n.internalOnly)
  .sort((a, b) => (a.parentIndex.position < b.parentIndex.position ? -1 : 1));

const components = [];
for (const page of pages) {
  const pageName = cleanName(page.name);
  const entry = { page: pageName, pageId: gid(page.guid), sets: [], components: [], frames: [] };
  walk(page, (n) => {
    if (isSet(n)) {
      const variants = kids(n).filter((k) => k.type === 'SYMBOL');
      const axes = (n.stateGroupPropertyValueOrders ?? []).map((a) => ({
        name: cleanName(a.property),
        rawName: a.property,
        values: a.values,
      }));
      // Fall back to parsing variant names if the order table is missing values.
      const parsed = new Map();
      for (const v of variants) {
        for (const part of v.name.split(', ')) {
          const [k, val] = part.split('=');
          if (!val) continue;
          if (!parsed.has(k)) parsed.set(k, new Set());
          parsed.get(k).add(val);
        }
      }
      for (const [k, vals] of parsed) {
        const axis = axes.find((a) => a.rawName === k);
        if (!axis) axes.push({ name: cleanName(k), rawName: k, values: [...vals] });
        else for (const v of vals) if (!axis.values.includes(v)) axis.values.push(v);
      }
      const sizes = variants.map((v) => v.size);
      entry.sets.push({
        id: gid(n.guid),
        name: n.name,
        description: n.symbolDescription || undefined,
        variantCount: variants.length,
        axes,
        props: describeProps(n),
        size: sizes.length
          ? {
              minW: round(Math.min(...sizes.map((s) => s.x)), 0),
              maxW: round(Math.max(...sizes.map((s) => s.x)), 0),
              minH: round(Math.min(...sizes.map((s) => s.y)), 0),
              maxH: round(Math.max(...sizes.map((s) => s.y)), 0),
            }
          : undefined,
        ...collectUsage(n),
      });
    } else if (n.type === 'SYMBOL' && !isSet(parent(n) ?? {})) {
      entry.components.push({
        id: gid(n.guid),
        name: n.name,
        description: n.symbolDescription || undefined,
        props: describeProps(n),
        size: { w: round(n.size?.x, 0), h: round(n.size?.y, 0) },
        ...collectUsage(n),
      });
    }
  });
  for (const top of kids(page)) {
    if (top.type === 'FRAME' && !isSet(top)) {
      entry.frames.push({
        id: gid(top.guid),
        name: top.name,
        size: { w: round(top.size?.x, 0), h: round(top.size?.y, 0) },
      });
    }
  }
  components.push(entry);
}
writeFileSync(join(outDir, 'components.json'), JSON.stringify({ pages: components }, null, 1));

console.log(
  `collections=${collections.length} variables=${variables.length} | text=${styles.text.length} effect=${styles.effect.length} fill=${styles.fill.length} grid=${styles.grid.length} | sets=${components.reduce((a, p) => a + p.sets.length, 0)} components=${components.reduce((a, p) => a + p.components.length, 0)}`,
);
