#!/usr/bin/env node
/**
 * Writes the reference an AI coding agent reads to use the kit, from the same
 * sources as the explorer: the story files (what a component is for) and the
 * TSDoc of the props (how it is driven).
 *
 *   packages/ui/llms.txt                 where to start: setup, rules, index
 *   packages/ui/docs/components/<X>.md   one page per component
 *   packages/ui/docs/icons.md            the icon names
 *   packages/ui/docs/tokens.md           the custom properties to style with
 *
 * All of it ships in the package, so it is in `node_modules` of every project
 * that installs the kit and always matches the installed version.
 *
 *   node tools/build-llms.mjs           write
 *   node tools/build-llms.mjs --check   fail if what is committed is stale
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { parsePropsDocs } from '../apps/explorer/plugins/props-docs.ts';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ui = join(root, 'packages/ui');
const check = process.argv.includes('--check');

const pkg = JSON.parse(readFileSync(join(ui, 'package.json'), 'utf8'));
const NAME = pkg.name;
const REPO = 'https://github.com/youngcreatorsystem/atomize-react';
const EXPLORER = 'https://atomize-react-explorer.vercel.app';
const INSTALL = 'github:youngcreatorsystem/atomize-react#dist';

const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const oneLine = (s = '') => s.replace(/\s+/g, ' ').trim();
const cell = (s = '') => oneLine(s).replace(/\|/g, '\\|');

// ── Story files, read without running them ─────────────────────────────
const text = (node) => {
  if (!node) return undefined;
  if (ts.isStringLiteralLike(node)) return node.text;
  if (ts.isParenthesizedExpression(node)) return text(node.expression);
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.PlusToken) {
    const left = text(node.left);
    const right = text(node.right);
    return left === undefined || right === undefined ? undefined : left + right;
  }
  return undefined;
};
const property = (object, name) =>
  object.properties.find((p) => ts.isPropertyAssignment(p) && p.name.getText() === name)?.initializer;

function readStories(file) {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  let meta;
  const visit = (node) => {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(source) === 'defineStories' &&
      node.arguments[0] &&
      ts.isObjectLiteralExpression(node.arguments[0])
    )
      meta = node.arguments[0];
    else ts.forEachChild(node, visit);
  };
  visit(source);
  if (!meta) throw new Error(`${file}: no defineStories({...}) call.`);
  const usage = property(meta, 'usage');
  const stories = property(meta, 'stories');
  return {
    title: text(property(meta, 'title')),
    level: text(property(meta, 'level')),
    description: text(property(meta, 'description')),
    usage: usage && ts.isArrayLiteralExpression(usage) ? usage.elements.map(text).filter(Boolean) : [],
    stories:
      stories && ts.isArrayLiteralExpression(stories)
        ? stories.elements
            .filter(ts.isObjectLiteralExpression)
            .map((s) => ({ name: text(property(s, 'name')), description: text(property(s, 'description')) }))
            .filter((s) => s.name)
        : [],
  };
}

/** What a folder's index.ts exports, values apart from types. */
function readExports(file) {
  const source = ts.createSourceFile(file, readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true);
  const values = [];
  const types = [];
  for (const statement of source.statements) {
    if (!ts.isExportDeclaration(statement) || !statement.exportClause) continue;
    if (!ts.isNamedExports(statement.exportClause)) continue;
    for (const element of statement.exportClause.elements)
      (statement.isTypeOnly || element.isTypeOnly ? types : values).push(element.name.text);
  }
  return { values: values.sort(), types: types.sort() };
}

// ── Collect ────────────────────────────────────────────────────────────
const propsDocs = parsePropsDocs({ root: ui, include: 'src/components' });
const componentsDir = join(ui, 'src/components');
const components = [];
for (const folder of readdirSync(componentsDir).sort()) {
  const dir = join(componentsDir, folder);
  const storyFile = readdirSync(dir).find((f) => f.endsWith('.stories.tsx') && f.startsWith(folder));
  if (!storyFile) throw new Error(`${folder}: no ${folder}.stories.tsx to document it from.`);
  const meta = readStories(join(dir, storyFile));
  const exported = readExports(join(dir, 'index.ts'));
  // Every documented component of the folder that the package exports, the one the folder is named after first.
  const parts = Object.values(propsDocs)
    .filter((doc) => doc.file.startsWith(`src/components/${folder}/`))
    .filter((doc) => /^[A-Z]/.test(doc.displayName))
    .filter((doc) => exported.values.includes(doc.displayName.split('.')[0]))
    .sort(
      (a, b) =>
        Number(b.displayName === folder) - Number(a.displayName === folder) ||
        a.displayName.localeCompare(b.displayName),
    );
  components.push({ folder, ...meta, exported, parts });
}

const templatesDir = join(ui, 'src/templates');
const templates = readdirSync(templatesDir)
  .filter((folder) => existsSync(join(templatesDir, folder, `${folder}.stories.tsx`)))
  .sort()
  .map((folder) => ({ folder, ...readStories(join(templatesDir, folder, `${folder}.stories.tsx`)) }));

const iconNames = [
  ...readFileSync(join(ui, 'src/icons/generated/icons.tsx'), 'utf8').matchAll(/^export const (Icon\w+)/gm),
].map((m) => m[1]);

const tokens = JSON.parse(readFileSync(join(ui, 'src/tokens/generated/tokens.json'), 'utf8'));

// ── Write ──────────────────────────────────────────────────────────────
const files = new Map();

const propsTable = (props) =>
  props.length === 0
    ? 'No props of its own.\n'
    : [
        '| Prop | Type | Default | Description |',
        '| --- | --- | --- | --- |',
        ...props.map(
          (p) =>
            `| \`${p.name}\`${p.required ? ' (required)' : ''} | \`${cell(p.type)}\` | ${
              p.defaultValue === undefined ? '' : `\`${cell(p.defaultValue)}\``
            } | ${cell(p.description)} |`,
        ),
        '',
      ].join('\n');

for (const c of components) {
  const lines = [
    `# ${c.title}`,
    '',
    `${c.level[0].toUpperCase()}${c.level.slice(1, -1)} · [live examples and controls](${EXPLORER}/?path=${c.level}-${slug(c.title)})`,
    '',
    oneLine(c.description),
    '',
  ];
  if (c.usage.length) lines.push('## When and how', '', ...c.usage.map((u) => `- ${oneLine(u)}`), '');
  lines.push(
    '## Import',
    '',
    '```tsx',
    `import { ${c.exported.values.filter((v) => /^[A-Z]/.test(v)).join(', ')} } from '${NAME}';`,
    '```',
    '',
  );
  const constants = c.exported.values.filter((v) => !/^[A-Z]/.test(v));
  if (constants.length) lines.push(`Also exported: ${constants.map((v) => `\`${v}\``).join(', ')}.`, '');
  if (c.exported.types.length)
    lines.push(`Types: ${c.exported.types.map((v) => `\`${v}\``).join(', ')}.`, '');
  lines.push('## Props', '');
  for (const part of c.parts) {
    lines.push(`### ${part.displayName}`, '');
    if (part.description) lines.push(oneLine(part.description), '');
    lines.push(propsTable(part.props));
  }
  lines.push(
    'Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.',
    '',
  );
  if (c.stories.length)
    lines.push(
      '## Examples in the explorer',
      '',
      ...c.stories.map(
        (s) =>
          `- [${s.name}](${EXPLORER}/?path=${c.level}-${slug(c.title)}--${slug(s.name)})${
            s.description ? `: ${oneLine(s.description)}` : ''
          }`,
      ),
      '',
      `Their source: ${REPO}/blob/main/packages/ui/src/components/${c.folder}/${c.folder}.stories.tsx`,
      '',
    );
  files.set(`docs/components/${c.folder}.md`, lines.join('\n'));
}

files.set(
  'docs/icons.md',
  [
    '# Icons',
    '',
    `${iconNames.length} icons, one component each. They take \`size\` (a number of pixels or any CSS length; inside a component they size themselves) and the attributes of an \`<svg>\`, and draw in \`currentColor\`. Decorative by default, hidden from assistive technology: give \`label\` to one that stands alone.`,
    '',
    '```tsx',
    `import { IconArrowRight } from '${NAME}/icons';`,
    '```',
    '',
    iconNames.map((n) => `\`${n}\``).join(' '),
    '',
  ].join('\n'),
);

{
  const lines = [
    '# Design tokens',
    '',
    `Every colour, space, radius, text style and effect of the kit is a CSS custom property, defined by \`${NAME}/styles.css\` (or \`tokens.css\` alone) and re-evaluated wherever a \`data-az-*\` theme attribute is set. Style your own layout with these, never with literal values: that is what keeps a page correct in every theme.`,
    '',
    'Use the semantic properties below. The primitives they point at (`--az-color-*`, `--az-accent-*`, `--az-font-*`) are there for the tokens themselves.',
    '',
  ];
  const semantic = (name) => !/^--az-(color|accent|font|typeface)-/.test(name);
  for (const collection of tokens.collections) {
    const names = collection.tokens.map((t) => t.cssVar).filter(semantic);
    if (!names.length) continue;
    lines.push(`## ${collection.name}`, '');
    if (collection.axis) lines.push(`Changes with the \`${collection.axis}\` axis.`, '');
    lines.push(names.map((n) => `\`${n}\``).join(' '), '');
  }
  lines.push(
    '## Text styles',
    '',
    'One property per style, a complete `font` shorthand, with its letter spacing next to it:',
    '',
    '```css',
    '.title {',
    '  font: var(--az-type-h4-medium);',
    '  letter-spacing: var(--az-type-h4-medium-tracking);',
    '}',
    '```',
    '',
    tokens.textStyles.map((t) => `\`${t.cssVar}\``).join(' '),
    '',
    '## Effects and gradients',
    '',
    [
      ...tokens.effects.flatMap((e) => [e.cssVar, e.backdropVar].filter(Boolean)),
      ...tokens.gradients.map((g) => g.cssVar),
    ]
      .map((n) => `\`${n}\``)
      .join(' '),
    '',
    '## Breakpoints',
    '',
    ...Object.entries(tokens.breakpoints).map(([name, value]) => `- ${name}: ${JSON.stringify(value)}`),
    '',
  );
  files.set('docs/tokens.md', lines.join('\n'));
}

{
  const byLevel = (level) => components.filter((c) => c.level === level);
  const index = (level) =>
    byLevel(level).map((c) => `- [${c.title}](docs/components/${c.folder}.md): ${oneLine(c.description)}`);
  const axes = Object.entries(tokens.axes)
    .map(
      ([axis, values]) =>
        `- \`${axis}\`: ${(Array.isArray(values) ? values : Object.keys(values)).map((v) => `\`${v}\``).join(', ')}`,
    )
    .join('\n');
  files.set(
    'llms.txt',
    `# Atomize UI kit for React

> \`${NAME}\` is the team's UI kit: the Atomize PRO 3.0 design system as typed React components, design tokens and icons. When a project says "use our UI kit" or "use Atomize", this is it. Build the interface out of these components instead of writing new ones or pulling in another UI library.

This file and the pages it links ship inside the package, so the copy in \`node_modules/${NAME}/\` always matches the installed version. Paths below are relative to that folder.

## Install and keep up to date

The kit installs straight from GitHub. No registry, no token.

\`\`\`bash
pnpm add ${INSTALL}                # first time (npm install / yarn add / bun add take the same spec)
pnpm update ${NAME}   # moves the project to the newest release
\`\`\`

Before building with the kit in a project that already has it, run the update command: the kit changes often and the newest release is the one to use. The lockfile pins the exact commit, so builds stay reproducible between updates. \`#dist\` follows every release; \`#v0.2.0\` or \`#semver:^0.2.0\` pins one. What changed is in \`CHANGELOG.md\`.

Peer dependencies: \`react\` and \`react-dom\`, 18 or 19.

## Set up, once per app

\`\`\`tsx
// The root of the app: app/layout.tsx in Next.js, main.tsx in Vite.
import '@fontsource/radio-canada-big/400.css';
import '@fontsource/radio-canada-big/500.css';
import '@fontsource/radio-canada-big/600.css';
import '@fontsource/radio-canada-big/700.css';
import '@fontsource/open-sauce-two/400.css';
import '@fontsource/open-sauce-two/500.css';
import '@fontsource/open-sauce-two/600.css';
import '@fontsource/open-sauce-two/700.css';
import '${NAME}/styles.css';
import { ThemeProvider } from '${NAME}';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme="dark">{children}</ThemeProvider>
      </body>
    </html>
  );
}
\`\`\`

- \`styles.css\` carries the tokens and every component's styles. Import it once, before your own CSS.
- The fonts are the app's to load; without them the tokens fall back to system fonts. \`pnpm add @fontsource/radio-canada-big @fontsource/open-sauce-two\` covers the default typeface (headings in Radio Canada Big, text in Open Sauce Two). Typeface \`2\` pairs Lastik, which is licensed separately, with JetBrains Mono (\`@fontsource/jetbrains-mono\`). The family names must stay as they are: a loader that renames them (\`next/font\`) will not match the tokens.
- \`ThemeProvider\` renders an element with the theme attributes; \`asChild\` puts them on your own element. To theme \`<html>\` itself, spread \`themeAttributes({ theme: 'dark' })\` on it: it is a plain function and also runs in a Server Component.
- React Server Components (Next.js App Router): components are marked \`'use client'\` and can be rendered from a Server Component like any client component. Their props must then be serialisable: event handlers and render functions need a file of yours with \`'use client'\`. Icons, \`themeAttributes\` and the token values are not client-only. In a Server Component use the named parts of a compound component (\`TabsList\`, \`ModalHeader\`, \`TableRow\`), not the dotted ones (\`Tabs.List\`): a Server Component cannot read a property of a client component, and the element comes out undefined. In a \`'use client'\` file both work.
- No Tailwind, no CSS-in-JS and no other UI library is needed, and none should be added to restyle the kit.

## Theme

Five independent axes, as \`ThemeProvider\` props or \`data-az-*\` attributes. Nest a \`ThemeProvider\` to theme part of a page differently.

${axes}

\`data-az-scale="mobile"\` on an element pins the mobile type scale for its subtree.

## Rules

1. Look for the component first. The index below is complete: if something is there, use it; do not rebuild a button, input, table, modal, menu or chart by hand.
2. Read the component's page before using it: props, defaults and the guidance under "When and how" are there. The TypeScript types say the same.
3. Use the kit as it is. Do not override a component's internals with your own CSS selectors, and do not copy its source into the project. If a component cannot do what the design needs, say so and propose the change to the kit (${REPO}/issues) instead of patching it locally.
4. Your own layout CSS (grids, page sections, spacing between components) uses the tokens in [docs/tokens.md](docs/tokens.md): \`var(--az-space-*)\`, \`var(--az-surface-*)\`, \`var(--az-text-*)\`, \`var(--az-radius-*)\`, \`var(--az-type-*)\`. No literal colours, font sizes or radii.
5. Compose: bigger pieces are made of smaller ones (\`Table\` of \`TableCell\`, \`Sidebar\` of \`Sidebar.Item\`, \`Modal\` of \`Button\`).
6. Keep it accessible: an icon-only control needs \`aria-label\`, a field needs its label (the \`*Field\` components pair them for you), overlays manage focus themselves.
7. Icons come from \`${NAME}/icons\` ([docs/icons.md](docs/icons.md)). Do not add another icon set.

## Components

### Atoms

${index('atoms').join('\n')}

### Molecules

${index('molecules').join('\n')}

### Organisms

${index('organisms').join('\n')}

## Whole screens to learn from

Example screens built only with the kit. They are not in the package: read their source for how components are composed into a page.

${templates
  .map(
    (t) =>
      `- [${t.title}](${REPO}/tree/main/packages/ui/src/templates/${t.folder}) ([live](${EXPLORER}/?path=templates-${slug(t.title)})): ${oneLine(t.description)}`,
  )
  .join('\n')}

## More

- [docs/tokens.md](docs/tokens.md): the custom properties to style with
- [docs/icons.md](docs/icons.md): the ${iconNames.length} icon names
- [README.md](README.md): entry points, theming, overlays
- Explorer, every component live with controls: ${EXPLORER}
- Source and issues: ${REPO}
`,
  );
}

// ── Compare or write ───────────────────────────────────────────────────
if (check) {
  const stale = [...files].filter(
    ([path, content]) => !existsSync(join(ui, path)) || readFileSync(join(ui, path), 'utf8') !== content,
  );
  const extra = readdirSync(join(ui, 'docs/components')).filter((f) => !files.has(`docs/components/${f}`));
  if (stale.length || extra.length) {
    console.error(
      `The agent reference is stale (${[...stale.map(([p]) => p), ...extra].slice(0, 8).join(', ')}…). Run \`pnpm docs:llms\` and commit.`,
    );
    process.exit(1);
  }
  console.log(`llms: ${files.size} file(s) up to date.`);
} else {
  rmSync(join(ui, 'docs/components'), { recursive: true, force: true });
  for (const [path, content] of files) {
    mkdirSync(dirname(join(ui, path)), { recursive: true });
    writeFileSync(join(ui, path), content);
  }
  console.log(`llms: wrote ${files.size} file(s) for ${components.length} components.`);
}
