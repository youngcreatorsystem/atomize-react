import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { propsDocs } from './plugins/props-docs';

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  plugins: [react(), propsDocs({ root: at('../../packages/ui'), include: 'src/components' })],
  resolve: {
    // The explorer runs against the library *source*, so edits hot-reload.
    alias: [
      { find: /^@ui$/, replacement: at('../../packages/ui/src/index.ts') },
      { find: /^@ui\//, replacement: `${at('../../packages/ui/src')}/` },
      { find: /^@youngcreatorsystem\/atomize-react$/, replacement: at('../../packages/ui/src/index.ts') },
    ],
  },
  css: {
    modules: { generateScopedName: 'az-[name]_[local]_[hash:base64:5]' },
  },
  server: { port: 6006, strictPort: false },
  build: {
    target: 'es2022',
    // axe-core is ~660 kB on its own; it is loaded on demand by the accessibility panel.
    chunkSizeWarningLimit: 700,
    rolldownOptions: {
      input: { index: at('./index.html'), preview: at('./preview.html') },
    },
  },
});
