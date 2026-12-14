/**
 * Looks up the CSS variable for a Figma variable or style name.
 *
 *   node tools/figma/token.mjs "Surface/primary_med_em" "Body 1/medium" "Elevation/e3" focus
 *
 * Matching is case-insensitive on the Figma name; a term without "/" matches anywhere.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const tokens = JSON.parse(
  readFileSync(join(here, '../../packages/ui/src/tokens/generated/tokens.json'), 'utf8'),
);

const entries = [
  ...tokens.collections.flatMap((c) =>
    c.tokens.map((t) => ({
      kind: c.name,
      name: t.name,
      vars: [t.cssVar],
      sample: Object.values(t.values)[0]?.value,
    })),
  ),
  ...tokens.textStyles.map((t) => ({
    kind: 'Text style',
    name: t.name,
    vars: [`font: var(${t.cssVar})`, `letter-spacing: var(${t.trackingVar})`],
    sample: `${t.fontSize}/${t.lineHeight} ${t.fontWeight}`,
  })),
  ...tokens.effects.map((e) => ({
    kind: 'Effect style',
    name: e.name,
    vars: [
      e.cssVar && `box-shadow: var(${e.cssVar})`,
      e.backdropVar && `backdrop-filter: var(${e.backdropVar})`,
    ].filter(Boolean),
  })),
  ...tokens.gradients.map((g) => ({
    kind: 'Fill style',
    name: g.name,
    vars: [`background-image: var(${g.cssVar})`],
  })),
];

const terms = process.argv.slice(2);
if (!terms.length) {
  console.error('Usage: node tools/figma/token.mjs "<Figma variable or style name>" […]');
  process.exit(1);
}
for (const term of terms) {
  const needle = term.toLowerCase();
  const exact = entries.filter((e) => e.name.toLowerCase() === needle);
  const found = exact.length ? exact : entries.filter((e) => e.name.toLowerCase().includes(needle));
  if (!found.length) console.log(`${term}: no token — do not invent one, list it under "Da chiarire"`);
  for (const e of found.slice(0, 25))
    console.log(
      `${e.name}  [${e.kind}]  →  ${e.vars.join('; ')}${e.sample !== undefined ? `   (${e.sample})` : ''}`,
    );
  if (found.length > 25) console.log(`… ${found.length - 25} more, narrow the term`);
}
