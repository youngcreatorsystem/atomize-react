/**
 * Guards the "tokens only" rule in component stylesheets.
 *
 *  1. every `var(--az-…)` must exist in the generated tokens;
 *  2. no colour literals;
 *  3. no raw lengths, except 0, 1px hairlines and values on a line that explains
 *     itself with a `raw:` comment (e.g. a size Figma hard-codes).
 *
 * Run with `pnpm lint:styles`. Exits non-zero listing every offence.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = join(root, 'packages/ui/src');
const tokensCss = readFileSync(join(src, 'tokens/generated/tokens.css'), 'utf8');
const known = new Set(tokensCss.match(/--az-[a-z0-9-]+(?=\s*:)/g));
// Set by components at runtime rather than by the token sheet.
for (const runtime of [
  '--az-icon-size',
  '--az-mark-size',
  '--az-status-size',
  '--az-avatar-size',
  '--az-scroller-inset-start',
])
  known.add(runtime);
// The stacking order of overlays, defined in styles/index.css.
for (const layer of ['modal', 'popover', 'toast', 'tooltip']) known.add(`--az-layer-${layer}`);

const files = [];
(function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry !== 'generated') walk(full);
    } else if (entry.endsWith('.module.css')) files.push(full);
  }
})(src);

const problems = [];
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  let inComment = false;
  lines.forEach((raw, index) => {
    const allowRaw = /raw:/.test(raw);
    // Strip comments, tracking multi-line ones.
    let line = '';
    for (let i = 0; i < raw.length; i++) {
      if (inComment) {
        if (raw.startsWith('*/', i)) {
          inComment = false;
          i++;
        }
      } else if (raw.startsWith('/*', i)) {
        inComment = true;
        i++;
      } else line += raw[i];
    }
    const at = `${relative(root, file)}:${index + 1}`;
    for (const name of line.match(/--az-[a-z0-9-]+/g) ?? []) {
      if (!known.has(name)) problems.push(`${at}  unknown token ${name}`);
    }
    // The mask of the gradient outline needs an opaque colour; that is not a design value.
    const paint = line.replace(/linear-gradient\(#000 0 0\)/g, '');
    if (/#[0-9a-f]{3,8}\b|\b(?:rgb|hsl|oklch|lab|lch)a?\(/i.test(paint))
      problems.push(`${at}  colour literal: ${line.trim()}`);
    if (!allowRaw && !/^\s*@media|^\s*@container/.test(line)) {
      const value = line.includes(':') ? line.slice(line.indexOf(':') + 1) : '';
      for (const length of value
        .replace(/var\([^)]*\)/g, '')
        .match(/(?<![\w.-])-?\d*\.?\d+(?:px|rem|em)\b/g) ?? []) {
        if (!/^-?(?:0|1)px$/.test(length))
          problems.push(
            `${at}  raw length ${length} (use a token, or explain it with a "raw:" comment): ${line.trim()}`,
          );
      }
    }
  });
}

if (problems.length) {
  console.error(problems.join('\n'));
  console.error(`\n${problems.length} problem(s) in ${files.length} stylesheet(s).`);
  process.exit(1);
}
console.log(`styles: ${files.length} stylesheet(s) use tokens only.`);
