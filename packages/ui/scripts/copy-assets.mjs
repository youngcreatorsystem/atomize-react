// Ships the standalone token stylesheet and token metadata next to the bundle.
import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
copyFileSync(at('src/tokens/generated/tokens.css'), at('dist/tokens.css'));
copyFileSync(at('src/tokens/generated/tokens.json'), at('dist/tokens.json'));
