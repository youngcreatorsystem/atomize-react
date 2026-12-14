import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { propsDocs } from './plugins/props-docs';

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url));

/**
 * The stories live outside the explorer's root, where Vite does not notice new
 * files: watch that folder and reload when a story file appears or goes away.
 */
function watchStories(dir: string): Plugin {
  return {
    name: 'atomize:watch-stories',
    configureServer(server) {
      server.watcher.add(dir);
      const refresh = (file: string) => {
        if (!file.endsWith('.stories.tsx')) return;
        const registry = server.moduleGraph.getModulesByFile(at('./src/registry.ts'));
        registry?.forEach((module) => server.moduleGraph.invalidateModule(module));
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh);
      server.watcher.on('unlink', refresh);
    },
  };
}

export default defineConfig({
  plugins: [
    react(),
    propsDocs({ root: at('../../packages/ui'), include: 'src/components' }),
    watchStories(at('../../packages/ui/src')),
  ],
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
