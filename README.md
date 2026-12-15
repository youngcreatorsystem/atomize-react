# atomize-react

React + TypeScript component library built from the **Atomize PRO 3.0** Figma kit, with its own component explorer.

- **Library** — [`@youngcreatorsystem/atomize-react`](packages/ui): accessible components, design tokens as CSS custom properties, five theme axes.
- **Explorer** — [`apps/explorer`](apps/explorer): every token and component in isolation, organised by Atomic Design, with live controls, theme and viewport switching, accessibility checks, generated docs and one-click feedback.

Figma is the source of truth. Where the kit does not specify something, the choice made is recorded in [Da chiarire](tools/figma/open-questions.md) instead of being invented silently.

## Use the library

The package is published to GitHub Packages. Point the scope at that registry once per project, in `.npmrc`:

```ini
@youngcreatorsystem:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

`GITHUB_TOKEN` is a personal access token with the `read:packages` scope.

```bash
pnpm add @youngcreatorsystem/atomize-react
```

```tsx
import '@youngcreatorsystem/atomize-react/styles.css';
import { Button, ThemeProvider } from '@youngcreatorsystem/atomize-react';
import { IconArrowRight } from '@youngcreatorsystem/atomize-react/icons';

export function App() {
  return (
    <ThemeProvider theme="dark">
      <Button rightIcon={<IconArrowRight />}>Continue</Button>
    </ThemeProvider>
  );
}
```

React 18 or 19 is required. Components are ES modules, tree-shakeable one by one; only the stylesheet has side effects.

### Theming

Everything a component paints comes from a token, and the tokens change with five independent axes taken from the Figma variable collections:

| Axis       | Values                                           | Figma collection  |
| ---------- | ------------------------------------------------ | ----------------- |
| `theme`    | `light`, `dark`, `bright-light`, `glass`         | Theme             |
| `brand`    | `atomize`, `project-y`, `project-x`              | Primitives + Font |
| `accent`   | `primary`, `secondary`, `tertiary`, `quaternary` | Color Type        |
| `radius`   | `regular`, `round`, `pointed`, `flat`            | Radius            |
| `typeface` | `1`, `2`                                         | Typography        |

`ThemeProvider` sets them for its subtree and can be nested (a dark card inside a light page). For server rendering, put the attributes on `<html>` yourself:

```tsx
import { themeAttributes } from '@youngcreatorsystem/atomize-react';

<html lang="en" {...themeAttributes({ theme: 'dark' })} />;
```

The tokens are also available on their own: `@youngcreatorsystem/atomize-react/tokens.css` (custom properties, prefix `--az-`) and `/tokens.json`.

### Fonts

The library names the kit's fonts in its tokens but does not ship them: load them in your app. The default brand uses Radio Canada Big (display) and Open Sauce Two (body); typeface `2` uses Lastik and JetBrains Mono. Without them the tokens fall back to system fonts. The fonts of brands `project-x` and `project-y` are trial or commercial fonts in the kit: check their licence before using those brands.

## Work on it

Requirements: Node 22 or newer, pnpm 12.

```bash
pnpm install
```

```bash
pnpm dev
```

`pnpm dev` starts the explorer on http://localhost:6006 with hot reload for the library.

| Command               | What it does                                                   |
| --------------------- | -------------------------------------------------------------- |
| `pnpm test`           | Vitest + Testing Library + axe on every component              |
| `pnpm lint`           | ESLint (with jsx-a11y) and the tokens-only stylesheet check    |
| `pnpm typecheck`      | TypeScript, strict, in every package                           |
| `pnpm format`         | Prettier                                                       |
| `pnpm build`          | Builds the library (Vite library mode) into `packages/ui/dist` |
| `pnpm build:explorer` | Builds the explorer as a static site                           |
| `pnpm changeset`      | Records a change for the next release                          |

### Layout

```text
apps/explorer        the component explorer (Vite app)
packages/ui          the published library
packages/story       the story format shared by library and explorer
tokens/figma         Figma variables and styles, as extracted from the kit
tools/figma          the pipeline from the Figma file to tokens, icons, artwork and specs
docs                 the inventory of the kit and its mapping to React
```

`packages/ui/src/templates` holds the kit's example screens, composed from the library's components. They are examples for the explorer: nothing in that folder is built into the package or exported from it. Their photographs are generated from the Figma file by `tools/figma/build-template-images.mjs`.

Tokens, icons and artwork are **generated** from the Figma file and committed; do not edit anything under a `generated` folder. The Figma file itself is licensed and is not in the repository: regenerating needs a local copy under `.figma/` (see [CONTRIBUTING](CONTRIBUTING.md#figma-is-the-source-of-truth)).

### The explorer

Online at <https://atomize-react-explorer.vercel.app>, behind the team's Vercel login (`pnpm deploy:explorer` publishes it; see [CONTRIBUTING](CONTRIBUTING.md#publishing-the-explorer)).

- **Navigation** by Atomic Design level: Tokens, Atoms, Molecules, Organisms, Templates.
- **Canvas** — one story at a time in an isolated frame, with **Controls** for every prop.
- **Toolbar** — the five theme axes, the kit's viewports, forced `hover` / `focus` / `active` states.
- **Accessibility** — axe on the rendered story plus measured text contrast.
- **Docs** — description, usage, props table read from the TypeScript types, every story on one page.
- **Code** — the JSX for the current control values, ready to copy.
- **Feedback** — opens a pre-filled GitHub issue with the component, story, theme, viewport and control values.

Everything is in the URL, so any view can be linked.

### Contributing and releases

[CONTRIBUTING.md](CONTRIBUTING.md) is the authoring guide: component anatomy, style and accessibility rules, the Definition of Done, and how a release is cut (Changesets, then the manual **Release** workflow, which publishes to GitHub Packages).

## Licence

The code in this repository is proprietary to Young Creator System. Atomize PRO 3.0 is a commercial kit by its authors; the logos, brand marks and stickers generated from it are subject to its licence.
