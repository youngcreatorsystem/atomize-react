#!/usr/bin/env node
/**
 * Publishes the explorer to Vercel as a prebuilt static site.
 *   pnpm deploy:explorer            → production
 *   pnpm deploy:explorer --preview  → a preview URL
 *
 * The site is built here, not on Vercel: the build needs nothing but this
 * repository, and what was reviewed locally is exactly what goes online.
 * Requires the Vercel CLI, logged in, and `apps/explorer` linked to the project
 * (`vercel link --cwd apps/explorer`, once per machine).
 */
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const app = join(root, 'apps/explorer');
const output = join(app, '.vercel/output');
const preview = process.argv.includes('--preview');
const run = (command, args, cwd) => execFileSync(command, args, { cwd, stdio: 'inherit' });

if (!existsSync(join(app, '.vercel/project.json'))) {
  console.error(
    'apps/explorer is not linked to a Vercel project: run `vercel link --cwd apps/explorer` first.',
  );
  process.exit(1);
}

run('pnpm', ['build:explorer'], root);
rmSync(output, { recursive: true, force: true });
mkdirSync(output, { recursive: true });
cpSync(join(app, 'dist'), join(output, 'static'), { recursive: true });
// Build Output API v3: static files only; hashed assets never change, HTML is always revalidated.
writeFileSync(
  join(output, 'config.json'),
  JSON.stringify(
    {
      version: 3,
      routes: [
        {
          src: '/assets/(.*)',
          headers: { 'cache-control': 'public, max-age=31536000, immutable' },
          continue: true,
        },
        { handle: 'filesystem' },
      ],
    },
    null,
    2,
  ),
);
run('vercel', ['deploy', '--prebuilt', ...(preview ? [] : ['--prod'])], app);
