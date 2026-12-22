# Atomize 2: Piccoli Mondi by default

What changed and why. The choices behind it are in the decision site (`docs/v2/scelte/`, published as an artifact).

## Brands

A brand is either a Figma mode (atomize, project-x, project-y) or a CSS file in `tokens/brands/`. `pnpm tokens:build` appends `tokens/semantic.css` and every brand file after the Figma tokens, and adds their brand and accent values to the typed axes. The default brand and accent are set in `tools/figma/build-tokens.mjs` (`DEFAULTS`).

A brand file sets, on `[data-az-brand='name']`:

- the primitives: `--az-color-gray-*`, `--az-color-brand-*` (the action colour), `--az-color-danger|success|warning|info-*`;
- the fonts and their four weights, `--az-font-*`;
- the type scale, on `[data-az-typeface='1']` only, so the typeface axis keeps working;
- the radii, on `[data-az-radius='regular']` only, so the radius axis keeps working;
- optionally semantic overrides (status text colours, focus effects).

`:root:not([data-az-brand])` gets the default brand, so a page that loads the CSS and nothing else is already Piccoli Mondi.

## Accent

`--az-accent` is the one colour a project highlights with: progress, highlighter, badges, charts, selected pills. Never the primary button, which stays the brand's action colour. `accent="nero"` keeps the project black and white; the other values are the Piccoli Mondi palette. Text on the accent is `--az-text-on-accent`.

## Type (Piccoli Mondi)

Suisse Int'l, four real weights: 400 text, 500 labels, buttons and field values, 600 small headings, 700 strong emphasis. `font-synthesis-weight: none`, so a missing weight never turns into a fake bold. Body 16/24; large sizes grow with the window (`clamp`); tracking in em: headings −2%, displays −3%.

The kit does not ship the font (it is licensed). A project declares it:

```css
@font-face {
  font-family: "Suisse Int'l";
  src: url('/fonts/SuisseIntl-Regular-WebM.woff2') format('woff2');
  font-weight: 400;
  font-display: swap;
}
/* …the same for Medium 500, SemiBold 600, Bold 700 */
```

The explorer serves the four files from `apps/explorer/public/fonts/suisse/`, which git ignores: copy them there from the Suisse pack before building it.

## Motion

| Token                         | Value  | For                            |
| ----------------------------- | ------ | ------------------------------ |
| `--az-motion-duration-fast`   | 160ms  | colour, border, press          |
| `--az-motion-duration-base`   | 260ms  | menus, tooltips, error message |
| `--az-motion-duration-slow`   | 400ms  | dialogs, steps                 |
| `--az-motion-ease-enter`      | spring | what arrives                   |
| `--az-motion-ease-exit`       | firm   | what leaves (shorter)          |
| `--az-motion-ease-standard`   |        | colour changes                 |
| `--az-motion-ease-emphasized` |        | what grows                     |

With `prefers-reduced-motion: reduce` every duration is ~0 and the press scale is 1.

## Fields

Rest: carta fill, value in full ink. Focus: white, ink border, 14% halo. Error: coral border, message with an alert icon (text #D11A36, AA on white). Error while correcting: coral halo. Read only: no fill, quiet border. Autofill: the browser's colours are neutralised. Validation timing is the app's: validate on blur, then live while the person corrects (see TextField › Validation).

## Not released

Nothing here is on the `dist` branch yet. YCS Pulse updates itself every night from `dist`, and A Great Spooner has real traffic: release only after an ok, then move AGS off its overrides in a debug preview first.
