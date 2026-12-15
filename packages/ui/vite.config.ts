/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const src = (p: string) => fileURLToPath(new URL(`./src/${p}`, import.meta.url));
const clientModule = /\/src\/(components\/|theme\/(ThemeProvider|usePortalTheme)\.)/;

export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      // Stable, readable class names: az-Button_root_x1y2z
      generateScopedName: 'az-[name]_[local]_[hash:base64:5]',
    },
  },
  build: {
    target: 'es2022',
    sourcemap: true,
    cssCodeSplit: false,
    lib: {
      entry: { index: src('index.ts'), 'icons/index': src('icons/index.ts') },
      formats: ['es'],
      cssFileName: 'styles',
    },
    rolldownOptions: {
      external: [/^react($|\/)/, /^react-dom($|\/)/, /^radix-ui($|\/)/, /^@radix-ui\//, 'clsx', 'uqr'],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
        entryFileNames: '[name].js',
        // Components use state, effects and context: under React Server
        // Components (the Next.js App Router) each of their modules has to say
        // so. Tokens, theme attributes and icons carry no directive and stay
        // usable on the server.
        banner: (chunk) => (clientModule.test(chunk.facadeModuleId ?? '') ? "'use client';" : ''),
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: { modules: { classNameStrategy: 'non-scoped' } },
    include: ['src/**/*.test.{ts,tsx}'],
  },
});
