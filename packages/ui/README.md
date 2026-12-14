# @youngcreatorsystem/atomize-react

React + TypeScript components built from the Atomize PRO 3.0 design kit: accessible, themeable through design tokens, tree-shakeable.

## Install

The package lives on GitHub Packages. In your project's `.npmrc`:

```ini
@youngcreatorsystem:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=${GITHUB_TOKEN}
```

```bash
pnpm add @youngcreatorsystem/atomize-react
```

Peer dependencies: `react` and `react-dom` 18 or 19.

## Use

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

## Entry points

| Import                                          | Contents                                          |
| ----------------------------------------------- | ------------------------------------------------- |
| `@youngcreatorsystem/atomize-react`             | Components, `ThemeProvider`, theme helpers        |
| `@youngcreatorsystem/atomize-react/icons`       | The icon set, one component per icon              |
| `@youngcreatorsystem/atomize-react/styles.css`  | Tokens and component styles (import it once)      |
| `@youngcreatorsystem/atomize-react/tokens.css`  | The design tokens alone, as CSS custom properties |
| `@youngcreatorsystem/atomize-react/tokens.json` | The same tokens as data                           |

## Theming

Five independent axes, set with `ThemeProvider` props or `themeAttributes()` on an element you own: `theme` (`light`, `dark`, `bright-light`, `glass`), `brand`, `accent`, `radius`, `typeface`. Providers nest. Load the kit's fonts in your app; the tokens fall back to system fonts without them.

Documentation, live examples and the changelog are in the [repository](https://github.com/youngcreatorsystem/atomize-react).
