#!/usr/bin/env node
/**
 * Publishes the built package to the `dist` branch of this repository and tags
 * it `v<version>`, so a project can install the kit straight from GitHub, with
 * no registry and no token:
 *
 *   pnpm add github:youngcreatorsystem/atomize-react#dist
 *
 * The branch holds exactly what `pnpm pack` puts in the tarball that goes to
 * the registry, minus the scripts and development dependencies. One commit per
 * version; a version that already has its tag is left alone, so the script can
 * run again after a failure.
 *
 *   node tools/release/publish-dist.mjs            build, commit, tag, push
 *   node tools/release/publish-dist.mjs --dry-run  everything but the push
 */
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');
const pkgDir = join(root, 'packages/ui');
const branch = 'dist';
const dryRun = process.argv.includes('--dry-run');

const run = (command, args, cwd = root) =>
  execFileSync(command, args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }).trim();
const git = (args, cwd = root) => run('git', args, cwd);

const { name, version } = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'));
const tag = `v${version}`;

if (git(['ls-remote', '--tags', 'origin', `refs/tags/${tag}`])) {
  console.log(`${tag} is already on origin: nothing to publish.`);
  process.exit(0);
}

const work = mkdtempSync(join(tmpdir(), 'atomize-dist-'));
const packed = join(work, 'packed');
const tree = join(work, 'tree');
try {
  // The same files the registry gets.
  run('pnpm', ['build'], pkgDir);
  run('pnpm', ['pack', '--pack-destination', work], pkgDir);
  const tarball = readdirSync(work).find((file) => file.endsWith('.tgz'));
  if (!tarball) throw new Error('pnpm pack produced no tarball.');
  run('mkdir', ['-p', packed]);
  run('tar', ['-xzf', join(work, tarball), '-C', packed]);
  const contents = join(packed, 'package');

  // Installed from git, a package with scripts or development dependencies
  // would be taken for one that still has to be built.
  const manifestPath = join(contents, 'package.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  delete manifest.scripts;
  delete manifest.devDependencies;
  writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

  // A worktree shares this repository's remote and credentials.
  const exists = git(['ls-remote', '--heads', 'origin', `refs/heads/${branch}`]);
  git(['worktree', 'add', '--detach', tree]);
  if (exists) {
    git(['fetch', 'origin', `+refs/heads/${branch}:refs/remotes/origin/${branch}`]);
    git(['checkout', '-B', branch, `origin/${branch}`], tree);
  } else {
    git(['checkout', '--orphan', branch], tree);
  }
  git(['rm', '-rf', '--quiet', '--ignore-unmatch', '.'], tree);
  for (const entry of readdirSync(tree)) if (entry !== '.git') rmSync(join(tree, entry), { recursive: true });
  cpSync(contents, tree, { recursive: true });
  // `dist` is ignored on the source branches; here it is the content.
  git(['add', '--all', '--force'], tree);
  git(['commit', '--quiet', '-m', `${name}@${version}`], tree);
  git(['tag', '-a', tag, '-m', `${name}@${version}`], tree);
  console.log(`${branch}: ${git(['log', '--oneline', '-1'], tree)}, tagged ${tag}`);

  if (dryRun) {
    console.log('Dry run: not pushed.');
    git(['tag', '-d', tag]);
  } else {
    git(['push', 'origin', `${branch}:refs/heads/${branch}`, `refs/tags/${tag}`], tree);
    console.log(`Pushed ${branch} and ${tag}.`);
  }
} finally {
  try {
    git(['worktree', 'remove', '--force', tree]);
  } catch {
    // Never created: nothing to remove.
  }
  if (dryRun) {
    try {
      git(['branch', '-D', branch]);
    } catch {
      // No local branch was made.
    }
  }
  rmSync(work, { recursive: true, force: true });
}
