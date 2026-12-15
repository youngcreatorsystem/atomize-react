# @youngcreatorsystem/atomize-react

The Atomize UI kit for React: the Atomize PRO 3.0 design system as typed components, accessible, themeable through design tokens, tree-shakeable.

AI coding agents: start from [`llms.txt`](llms.txt), next to this file. It has the setup, the rules and a page per component.

## Install

```bash
pnpm add github:youngcreatorsystem/atomize-react#dist
```

Straight from GitHub, with no registry and no token; `npm install`, `yarn add` and `bun add` take the same spec. `pnpm update @youngcreatorsystem/atomize-react` moves the project to the newest release. `#v0.2.0` or `#semver:^0.2.0` instead of `#dist` pins one.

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

## Mobile type scale

Below 768px the text styles switch to the kit's mobile scale by media query. To get the same scale on part of a page whatever the window measures (a phone mocked up on a desktop page), set `data-az-scale="mobile"` on the element: `MobileDevice` does it for its screen.

## Overlays

Menus, selects, tooltips, toasts and modals are rendered in a portal at the end of `<body>` and keep the theme of the `ThemeProvider` they were opened from. Their stacking order is set by four custom properties, which you can override on `:root` to fit the z-index scale of your application:

| Property             | Default | Used by          |
| -------------------- | ------- | ---------------- |
| `--az-layer-modal`   | `1000`  | `Modal`          |
| `--az-layer-popover` | `1100`  | `Menu`, `Select` |
| `--az-layer-toast`   | `1200`  | `Toaster`        |
| `--az-layer-tooltip` | `1300`  | `Tooltip`        |

Toasts need one `Toaster` near the root of the application; `useToast()` then shows them from anywhere below it.
