---
'@youngcreatorsystem/atomize-react': minor
---

Ready to be used from other projects.

- React Server Components: every component module carries `'use client'`, so the kit works in the Next.js App Router. `themeAttributes`, `defaultTheme`, the token values and the icons carry no directive and stay usable in a Server Component.
- A reference for AI coding agents ships in the package: `llms.txt` (setup, rules, index) and `docs/` (one page per component with its props, the icon names, the tokens), generated from the stories and the TSDoc.
- The built package is also on the `dist` branch of the repository, tagged `v<version>`: `pnpm add github:youngcreatorsystem/atomize-react#dist` installs it with no registry and no token.
