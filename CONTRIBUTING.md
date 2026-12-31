# Contributing

How components are built in this repository. `Button` (`packages/ui/src/components/Button`) is the reference implementation: when this guide and your instinct disagree, open `Button` and do what it does.

## Setup

```bash
corepack enable
pnpm install
pnpm dev            # the explorer, http://localhost:6006
```

| Command                                                                                 | What it does                                                  |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| `pnpm test`                                                                             | Vitest, Testing Library and axe on the library                |
| `pnpm --filter @youngcreatorsystem/atomize-react exec vitest run src/components/Button` | Tests of one component                                        |
| `pnpm typecheck`                                                                        | TypeScript, every workspace                                   |
| `pnpm lint`                                                                             | ESLint, then the tokens-only check on stylesheets             |
| `pnpm format`                                                                           | Prettier                                                      |
| `pnpm build` / `pnpm build:explorer`                                                    | Library bundle / static explorer                              |
| `pnpm figma:spec "<Set>" --brief`                                                       | What Figma specifies for a component (needs the local `.fig`) |
| `pnpm figma:token "<Figma name>"`                                                       | The CSS variable for a Figma variable or style                |
| `pnpm tokens:build` / `pnpm icons:build`                                                | Regenerate tokens / icons from the Figma data                 |

## Layout

```
packages/ui        the published package, @youngcreatorsystem/atomize-react
  src/components   one folder per component
  src/icons        generated icon components
  src/tokens       generated CSS variables and their metadata
  src/theme        ThemeProvider
packages/story     the story format (private)
apps/explorer      the internal explorer (private): stories, controls, themes, a11y, docs
tools/figma        offline Figma pipeline: decode, inventory, spec, token and icon generators
tokens/figma       Figma variables and styles as JSON, the committed source of the tokens
docs               inventory and open questions
```

## Figma is the source of truth

1. Read the spec before writing anything:

   ```bash
   pnpm figma:spec "Tag" --brief                                   # every variant on one line
   pnpm figma:spec "Tag" --filter "Size=md,State=default"          # one variant, full tree
   ```

   `--brief` first, then the full tree for one variant per size. Filters are exact `Axis=value` pairs; keep them tight, the full output of a whole set is enormous.

2. Translate names with `pnpm figma:token`. `Surface/primary_med_em` is `--az-surface-primary-med-em`, the text style `Body 1/medium` is `font: var(--az-type-body-1-medium)` plus `letter-spacing: var(--az-type-body-1-medium-tracking)`, the effect `Focus/primary` is `box-shadow: var(--az-effect-focus-primary)`.

3. **Never invent.** If Figma does not specify a state, a behaviour or a value, and [atomizedesign.com](https://atomizedesign.com/) does not show it either, implement the most conservative option and add a row to `tools/figma/open-questions.md` ("Da chiarire"). The same goes for anything where Figma and the site disagree.

4. Figma axes that are implementation details of the file (`State`, booleans that mirror a slot being filled, instance swaps) do not become props: a state comes from the browser (`:hover`, `:focus-visible`, `disabled`), a slot is filled by passing content.

## Anatomy of a component

```
Tag/
  Tag.tsx            component and its public types
  Tag.module.css     styles
  Tag.test.tsx       tests
  Tag.stories.tsx    stories for the explorer
  index.ts           re-exports
```

Then export it from `packages/ui/src/index.ts`.

### TypeScript and React

- `forwardRef` with a **named** function, so DevTools and the docs show the name. The ref goes to the root DOM element.
- Props extend the native attributes of the root element (`Omit` what you redefine), take `className`, and spread `...rest` onto the root. `className` is merged with `clsx`, last.
- Variant-like props are string unions with a default. Export the list of values as a `const` array (`buttonVariants`) and derive the type from it; stories and tests iterate over it.
- Every prop has a TSDoc comment: it is the documentation, shown in the explorer's Docs tab and Controls panel. Say what it does, not what it is.
- Use the Figma vocabulary in kebab-case (`primary-light`), not new names.
- Content goes in `children` or in named `ReactNode` slots (`leftIcon`). No `renderX` callbacks unless the content needs state from the component.
- Polymorphism is `asChild` (Radix `Slot`), never an `as` prop. Read the child with `getSlotChild` (`src/utils/lazyChildren.ts`), never with `isValidElement(children)`: children passed by a Server Component can be lazy references.
- Compose smaller components instead of restyling: an `Alert` with an action renders a real `Button`. Do not copy another component's CSS.
- Behaviour that is hard to get right (focus traps, roving focus, popovers, dialogs, menus, tooltips, tabs) comes from Radix primitives (`import { Dialog } from 'radix-ui'`). No other runtime dependency.
- Controlled and uncontrolled: stateful components accept both `value`/`onValueChange` and `defaultValue`, like the Radix primitives they wrap.
- No `useEffect` to derive state, no inline component definitions, conditionals as ternaries (`cond ? <X /> : null`).

### Styles

CSS Modules, one file per component. The rules are enforced by `pnpm lint`:

- **Tokens only.** Every colour, length, radius, font and shadow is a `var(--az-…)`. No colour literals. No raw lengths except `0` and `1px` hairlines; if Figma hard-codes a size that has no token, keep it and explain it on the same line with a `/* raw: … */` comment.
- Variants are classes that set private custom properties (`--_fill`, `--_text`), and the root reads them. One class per axis value (`.md`, `.primary`), never a class per combination.
- States, in this order: hover inside `@media (hover: hover)`, `:active`, `:focus-visible`, disabled. Figma rarely draws a pressed state: reuse hover. Focus uses the Figma `Focus/…` effect: `composes: focusRing from '../../styles/shared.module.css'` and set `--_focus`.
- Gradient strokes (`Outline/primary`, `Outline/secondary`…) are drawn with `composes: gradientOutline` plus `--_outline` and `--_outline-width`.
- Icons take their size from `--az-icon-size`, set by the parent. Do not size icons with a prop from inside a component.
- Logical properties (`padding-inline`, `inset-inline-start`), so layouts mirror in RTL.
- No element selectors reaching outside the component, no global classes, no `!important`.
- Respect `prefers-reduced-motion`: transitions and animations are switched off there.
- Themes need no code: semantic tokens change under `[data-az-theme]`. If something looks wrong in one theme, the fix is the token you picked, never a theme-specific rule.
- Responsive behaviour uses the breakpoints in `tokens/generated/axes.ts`: mobile below 768px, tablet up to 1279px, desktop from 1280px. Prefer intrinsic layouts (wrap, `min()`, container queries) over breakpoints.

### Accessibility

- Start from the right native element; reach for ARIA only where HTML has nothing.
- Everything works with the keyboard alone, in a sensible order, with a visible focus ring.
- Icon-only controls need an accessible name; decorative icons stay hidden (the default for `Icon*`).
- State is exposed, not just painted: `aria-pressed`, `aria-expanded`, `aria-invalid`, `aria-current`, `disabled`.
- Follow the [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/patterns/) pattern for composite widgets; the Radix primitives already do.
- Touch targets under 24px get a larger hit area (a transparent `::after`).

## Tests

`Component.test.tsx`, with Vitest, Testing Library and `user-event`. At least:

- renders with defaults, and the right element/role;
- every value of every variant prop (`it.each(values)`);
- content slots, `className` merge, `...rest` forwarding, ref forwarding;
- interactions with `userEvent`: click, keyboard, disabled does nothing;
- controlled and uncontrolled use, when stateful;
- `await expectNoA11yViolations(container)` for the main states.

Class names are not scoped in tests, so `toHaveClass('primary')` works. Query by role and name, never by class.

## Stories

`Component.stories.tsx` default-exports `defineStories<Props>({…})` from `@atomize/story`:

- `title`, `level` (`atoms` | `molecules` | `organisms` | `templates`), `component`, `description`, `usage` (short paragraphs: when to use it, what to avoid), `figma` (`page` and component set names).
- `args` and `controls` for the Playground. Controls: `select`, `radio`, `boolean`, `text`, `number`, `icon`.
- First story: **Playground**, no `render`, every prop editable.
- Then one story per value of the main variant axis, and stories for sizes, states and compositions. Showcase stories set `controls: false`, and `layout: 'padded'` when they are sheets.
- `Row`, `Stack` and `Labeled` from `@atomize/story` lay sheets out; do not write layout CSS in stories.

## Templates

A template is one of the kit's example screens, in `packages/ui/src/templates/<Name>/`, with `level: 'templates'` in its stories. It is an example for the explorer, never part of the package: do not export it from `src/index.ts`.

- Compose it from the library's components as they are. Where a Figma instance overrides something a component has no prop for, keep the component and record the gap in `tools/figma/open-questions.md`; a template does not restyle a component.
- Layout CSS follows the same rules as a component's: tokens only.
- One story shows the frame as Figma draws it (its size, its theme modes), another the screen on its own, which must hold at every kit viewport.
- Photographs come from the Figma file: add the layer to `tools/figma/template-images.json` and run `node tools/figma/build-template-images.mjs`, which writes the WebP files and `images.ts`. Give every picture that carries meaning an `alt`.
- Parts shared by several templates live in `templates/shared`.
- No changeset: the package does not change.

## Definition of done

- [ ] Every Figma variant and state.
- [ ] Tokens only; `pnpm lint` passes.
- [ ] Correct in the four themes, three brands, four accents, four radii and both typefaces.
- [ ] Responsive at 402, 1024 and 1728px.
- [ ] Semantics, keyboard, visible focus, ARIA; no axe violations in the explorer's Accessibility panel.
- [ ] Typed, documented props; Playground plus one story per variant.
- [ ] Tests pass: render, interactions, a11y.
- [ ] Checked in the explorer against the Figma spec, including forced hover and focus.
- [ ] A changeset (`pnpm changeset`).

## Reviewing in the explorer

`pnpm dev`, open the component, then:

- switch the five theme axes and the viewport from the toolbar;
- force `:hover`, `:focus-visible` and `:active` with the State menu;
- read the Accessibility panel: axe violations, and the contrast measured for text axe cannot judge;
- use **Feedback** to open a GitHub issue pre-filled with the component, story, props, theme, viewport and a link back to the exact view.

## Releasing

Changesets pile up on `main`. Running the **Release** workflow (Actions → Release → Run workflow) versions the package, writes the changelog, publishes to GitHub Packages and tags the release.

The same run then puts the built package on the `dist` branch and tags it `v<version>` (`tools/release/publish-dist.mjs`). That branch is what projects install (`github:youngcreatorsystem/atomize-react#dist`): never commit to it by hand.

The reference for AI coding agents (`packages/ui/llms.txt` and `packages/ui/docs`) is generated from the story files and the TSDoc of the props. After changing a component's props, description or usage, run `pnpm docs:llms` and commit the result; CI fails when it is stale.

### Publishing the explorer

`pnpm deploy:explorer` builds the explorer here and publishes it to the Vercel project as a prebuilt static site: production by default, a preview URL with `--preview`. It needs the Vercel CLI, logged in, and `apps/explorer` linked once (`vercel link --cwd apps/explorer`). The site is public.
