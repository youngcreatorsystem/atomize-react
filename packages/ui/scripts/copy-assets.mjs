// Ships the standalone token stylesheet and token metadata next to the bundle,
// and tidies the declarations.
import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
copyFileSync(at('src/tokens/generated/tokens.css'), at('dist/tokens.css'));
copyFileSync(at('src/tokens/generated/tokens.json'), at('dist/tokens.json'));

// The entry imports the stylesheet for the bundler, and tsc copies that line
// into the declarations, where it points at a file the package does not ship
// (the styles are dist/styles.css) and fails a strict type check. Drop it.
const cssImport = /^import '[^']+\.css';\r?\n/gm;
for (const file of readdirSync(at('dist'), { recursive: true })) {
  if (!String(file).endsWith('.d.ts')) continue;
  const path = at(`dist/${file}`);
  const source = readFileSync(path, 'utf8');
  const tidy = source.replace(cssImport, '');
  if (tidy !== source) writeFileSync(path, tidy);
}
