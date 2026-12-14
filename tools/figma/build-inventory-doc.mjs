#!/usr/bin/env node
/** Generates docs/01-inventory.md from the extracted inventories. */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { classification, templates, blocks } from './classification.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '../..');
const read = (f) => JSON.parse(readFileSync(join(root, '.figma/inventory', f), 'utf8'));
const { pages } = read('components.json');
const { collections } = read('variables.json');
const styles = read('styles.json');

const classify = (name) =>
  classification[name] ?? (name.startsWith('Icon / ') ? classification['Icon / *'] : null);
const levelLabel = { atom: 'Atom', molecule: 'Molecule', organism: 'Organism', template: 'Template' };
const esc = (s) => String(s).replace(/\|/g, '\\|');

const rows = [];
const excluded = [];
const unclassified = [];
let iconCount = 0;
for (const page of pages) {
  for (const item of [
    ...page.sets.map((s) => ({ ...s, kind: 'set' })),
    ...page.components.map((c) => ({ ...c, kind: 'component' })),
  ]) {
    if (item.name.startsWith('Icon / ')) {
      iconCount++;
      continue;
    }
    const c = classify(item.name);
    if (!c) {
      unclassified.push(`${item.name} (${page.page})`);
      continue;
    }
    if (c.level === 'excluded') {
      excluded.push(item.name);
      continue;
    }
    const stateAxis = (item.axes ?? []).find((a) => /^state$/i.test(a.name));
    const variantAxes = (item.axes ?? []).filter((a) => a !== stateAxis);
    const deps = (item.deps ?? [])
      .map((d) => d.name)
      .filter((d) => !d.startsWith('Icon / ') && classify(d)?.level !== 'excluded');
    rows.push({
      figma: item.name,
      react: c.react,
      level: c.level,
      block: c.block,
      page: page.page,
      variants: variantAxes.map((a) => `**${a.name}**: ${a.values.join(', ')}`).join('<br>') || '—',
      count: item.variantCount ?? 1,
      states: stateAxis ? stateAxis.values.join(', ') : '—',
      props:
        (item.props ?? [])
          .map((p) => `${p.name}${p.type === 'BOOL' ? '?' : p.type === 'INSTANCE_SWAP' ? '⇄' : ''}`)
          .join(', ') || '—',
      deps: [...new Set(deps)].join(', ') || '—',
      usesIcons: (item.deps ?? []).some((d) => d.name.startsWith('Icon / ')),
    });
  }
}

const order = ['atom', 'molecule', 'organism'];
rows.sort(
  (a, b) =>
    order.indexOf(a.level) - order.indexOf(b.level) ||
    a.block.localeCompare(b.block) ||
    a.figma.localeCompare(b.figma),
);

const out = [];
out.push('# Fase 1 — Inventario del kit Atomize PRO 3.0', '');
out.push(
  '> Generato da `tools/figma/build-inventory-doc.mjs` a partire dalla copia locale del file Figma. Non modificare a mano: rilancia `pnpm figma:inventory`.',
  '',
);
out.push('## 1. Numeri', '');
out.push(
  `- Pagine Figma: ${pages.length} · component set: ${pages.reduce((a, p) => a + p.sets.length, 0)} · componenti singoli: ${pages.reduce((a, p) => a + p.components.length, 0)} (di cui ${iconCount} icone)`,
);
out.push(
  `- Variabili: ${collections.reduce((a, c) => a + c.variables.length, 0)} in ${collections.length} collezioni · stili: ${styles.text.length} testo, ${styles.effect.length} effetto, ${styles.fill.length} fill, ${styles.grid.length} griglia`,
);
out.push(
  `- Componenti React previsti: ${rows.filter((r) => !classification[r.figma]?.mergedInto).length} (+ Icon) · template: 12`,
  '',
);

out.push('## 2. Componenti', '');
for (const level of order) {
  out.push(`### ${levelLabel[level]}s`, '');
  out.push(
    '| Figma | React | Blocco | Varianti | Stati | Proprietà (`?` bool, `⇄` swap) | Dipende da |',
    '|---|---|---|---|---|---|---|',
  );
  for (const r of rows.filter((x) => x.level === level)) {
    out.push(
      `| \`${esc(r.figma)}\` (${r.count}) | ${esc(r.react)} | ${r.block} | ${esc(r.variants)} | ${esc(r.states)} | ${esc(r.props)} | ${esc(r.deps)}${r.usesIcons ? (r.deps === '—' ? 'Icon' : ', Icon') : ''} |`,
    );
  }
  out.push('');
}
out.push('### Templates', '', '| Figma | React | Viewport |', '|---|---|---|');
for (const t of templates) out.push(`| ${t.name} | ${t.react} | ${t.viewport} |`);
out.push(
  '',
  `### Icone`,
  '',
  `${iconCount} icone 24×24 (pagina *Icons*), generate come componenti React da vettori Figma ed esposte tramite \`<Icon name="…">\`.`,
  '',
);
out.push(
  '### Esclusi (helper di documentazione interni al file Figma)',
  '',
  [...new Set(excluded)].map((e) => `\`${e}\``).join(', '),
  '',
);
if (unclassified.length) out.push('### ⚠️ Non classificati', '', unclassified.join(', '), '');

out.push('## 3. Token', '');
out.push('| Collezione | Modi (→ asse di tema) | Variabili | Gruppi |', '|---|---|---|---|');
for (const c of collections) {
  const groups = {};
  for (const v of c.variables) {
    const g = v.name.includes('/') ? v.name.split('/').slice(0, -1).join('/') : '(root)';
    groups[g] = (groups[g] ?? 0) + 1;
  }
  out.push(
    `| ${c.name} | ${c.modes.join(' · ')} | ${c.variables.length} | ${Object.entries(groups)
      .map(([g, n]) => `${g} (${n})`)
      .join(', ')} |`,
  );
}
out.push('');
const col = (n) => collections.find((c) => c.name.includes(n));
const first = (v) => Object.values(v.values)[0]?.value;
out.push(
  '### Spacing e sizing',
  '',
  col('Spacing')
    .variables.map((v) => `\`${v.name.split('/').pop()}\` ${first(v)}`)
    .join(' · '),
  '',
);
const radius = col('Radius');
out.push(
  '### Radius',
  '',
  `Modi: ${radius.modes.join(' / ')}`,
  '',
  '| Token | ' + radius.modes.join(' | ') + ' |',
  '|---|' + radius.modes.map(() => '---').join('|') + '|',
);
for (const v of radius.variables)
  out.push(
    `| \`${v.name.replace('Radius/', '')}\` | ${radius.modes.map((m) => v.values[m]?.value).join(' | ')} |`,
  );
out.push('');
const art = col('Artboards');
out.push(
  '### Breakpoint (artboard)',
  '',
  art.modes.map((m) => `${m}: ${art.variables[0].values[m].value}px`).join(' · '),
  '',
);
const typo = col('Typography');
out.push(
  '### Tipografia',
  '',
  `Modi: ${typo.modes.join(' / ')}`,
  '',
  '| Scala | size desktop | line-height desktop | size mobile | line-height mobile |',
  '|---|---|---|---|---|',
);
for (const v of typo.variables.filter((x) => x.name.startsWith('Typeface/size/'))) {
  const key = v.name.split('/').pop();
  const lh = typo.variables.find((x) => x.name === `Typeface/line_height/${key}`);
  out.push(
    `| ${key} | ${v.values[typo.modes[0]].value} | ${lh?.values[typo.modes[0]].value ?? '—'} | ${v.values[typo.modes[2]].value} | ${lh?.values[typo.modes[2]].value ?? '—'} |`,
  );
}
out.push('');
const font = col('Font');
out.push(
  'Famiglie per brand:',
  '',
  '| Ruolo | ' + font.modes.join(' | ') + ' |',
  '|---|' + font.modes.map(() => '---').join('|') + '|',
);
for (const v of font.variables.filter((x) => x.type === 'STRING'))
  out.push(`| ${v.name} | ${font.modes.map((m) => v.values[m]?.value).join(' | ')} |`);
out.push(
  '',
  `Stili di testo (${styles.text.length}): ${[...new Set(styles.text.map((t) => t.name.split('/')[0]))].join(', ')} × normal / medium / semibold / bold.`,
  '',
);
out.push('### Elevation, focus ed effetti', '', styles.effect.map((e) => `\`${e.name}\``).join(', '), '');
out.push('### Gradienti e fill', '', styles.fill.map((e) => `\`${e.name}\``).join(', '), '');
out.push('### Colori', '');
const prim = col('Primitives');
const palettes = {};
for (const v of prim.variables) {
  const g = v.name.includes('/') ? v.name.split('/').slice(0, -1).join('/') : '(root)';
  (palettes[g] ??= []).push(v.name.split('/').pop());
}
out.push(
  'Primitive: ' +
    Object.entries(palettes)
      .map(([g, n]) => `**${g}** (${n.length})`)
      .join(', '),
  '',
);
const theme = col('Theme');
const themeGroups = {};
for (const v of theme.variables) {
  const g = v.name.includes('/') ? v.name.split('/').slice(0, -1).join('/') : '(root)';
  themeGroups[g] = (themeGroups[g] ?? 0) + 1;
}
out.push(
  'Semantici (collezione Theme): ' +
    Object.entries(themeGroups)
      .map(([g, n]) => `**${g}** (${n})`)
      .join(', '),
  '',
);

out.push('## 4. Temi (assi indipendenti)', '');
out.push('| Asse | Attributo | Valori | Origine Figma |', '|---|---|---|---|');
out.push(`| Tema | \`data-az-theme\` | ${theme.modes.join(', ')} | collezione Theme |`);
out.push(`| Brand | \`data-az-brand\` | ${prim.modes.join(', ')} | collezioni Primitives + Font |`);
out.push(`| Accento | \`data-az-accent\` | ${col('Color Type').modes.join(', ')} | collezione Color Type |`);
out.push(`| Radius | \`data-az-radius\` | ${radius.modes.join(', ')} | collezione Radius |`);
out.push(
  `| Typeface | \`data-az-typeface\` | 1, 2 (varianti mobile via media query) | collezione Typography |`,
  '',
);

out.push('## 5. Ordine di sviluppo', '');
for (const [k, v] of Object.entries(blocks)) out.push(`${k}. ${v}`);
out.push('');

out.push(readFileSync(join(here, 'open-questions.md'), 'utf8'));

mkdirSync(join(root, 'docs'), { recursive: true });
writeFileSync(join(root, 'docs/01-inventory.md'), out.join('\n'));
console.log(
  `docs/01-inventory.md: ${rows.length} righe componente, ${excluded.length} esclusi, ${unclassified.length} non classificati${unclassified.length ? ': ' + unclassified.join(', ') : ''}`,
);
