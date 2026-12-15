---
name: atomize-ui-kit
description: Il nostro UI kit, Atomize (libreria React @youngcreatorsystem/atomize-react). DA USARE ogni volta che l'utente dice "usa il nostro UI kit", "usa Atomize", "con i nostri componenti", "con il nostro design system", o chiede di costruire o modificare interfaccia (dashboard, pagine, form, tabelle, grafici, navigazione, modali) in un progetto React/Next.js del team, anche se non nomina il kit. Installa o aggiorna la libreria all'ultima versione, poi costruisce la UI solo con i suoi componenti e i suoi token. Use for "use our UI kit", "use Atomize", any UI work in the team's React projects.
---

# Atomize UI kit

Atomize is the team's UI kit: a React + TypeScript component library, `@youngcreatorsystem/atomize-react`, built from the Atomize PRO 3.0 design system. Projects use it as a dependency. They never copy its components and never restyle them locally.

- Source, releases, issues: https://github.com/youngcreatorsystem/atomize-react
- Every component live, with controls: https://atomize-react-explorer.vercel.app

## 1. Make sure the project has the newest kit

Look at the project's `package.json`.

- The kit is not there: install it with the project's package manager.

  ```bash
  pnpm add github:youngcreatorsystem/atomize-react#dist
  ```

- The kit is there: update it before doing anything else. The kit changes often, and the newest release is the one to build with.

  ```bash
  pnpm update @youngcreatorsystem/atomize-react
  ```

`npm`, `yarn` and `bun` take the same spec. It installs from GitHub with no registry and no token. If the update changes the lockfile, say so in your summary and commit it with the work.

## 2. Read the reference that came with it

```
node_modules/@youngcreatorsystem/atomize-react/llms.txt
```

That file is the truth for the installed version: setup (styles, fonts, `ThemeProvider`, Next.js notes), the rules, and the index of components. Each component has a page under `node_modules/@youngcreatorsystem/atomize-react/docs/components/`. Read the page of every component you are about to use: props, defaults and when to use it. Do not work from memory of an older version.

No `node_modules` yet (planning only)? The same files are at https://raw.githubusercontent.com/youngcreatorsystem/atomize-react/main/packages/ui/llms.txt

## 3. Build with the kit, as it is

- A component exists for it: use it. Do not hand-write a button, field, table, menu, modal, tabs, pagination, sidebar or chart, and do not add another UI library, Tailwind or an icon set to replace or restyle the kit.
- Your own CSS is for layout only (page grid, sections, spacing between components), and it uses the kit's tokens: `var(--az-space-*)`, `var(--az-surface-*)`, `var(--az-text-*)`, `var(--az-radius-*)`, `var(--az-type-*)`. No literal colours, font sizes or radii.
- Do not reach into a component with selectors or copy its source into the project.
- The project's own instructions (`CLAUDE.md`, a design direction, a brand kit) decide content, hierarchy and tone. The kit decides how the pieces look and behave.

## 4. When the kit is not enough

A component is missing, or one cannot do what the design needs: do not patch it in the project. Tell the user what is missing, build the screen with the closest component the kit has, and record the gap where the project keeps such notes (for example a `KIT-CHANGES.md`) or as an issue on the kit's repository. Changes to the kit are made in the kit, released, and reach every project with the next update.
