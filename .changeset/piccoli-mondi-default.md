---
'@youngcreatorsystem/atomize-react': minor
---

Piccoli Mondi is the default brand. Breaking for the look: a page without `data-az-brand` is now black and white on Suisse Int'l, no longer violet on Open Sauce. `brand="atomize"` brings the old look back.

- Brands written in code (`tokens/brands/*.css`) next to the Figma ones; the build adds them to the `brand` axis.
- `accent` axis: `nero` (default) and the eleven Piccoli Mondi colours, through `--az-accent`, `--az-accent-hover`, `--az-accent-soft` and `--az-text-on-accent`.
- Radius by role: `--az-radius-control-*`, `--az-radius-field-*`, `--az-radius-container-*`. Buttons and chips ask for the control radius.
- Motion tokens (`--az-motion-*`) and motion everywhere: overlays enter and leave, press scale on buttons and chips, error messages drop in, the toggle thumb moves with a spring. Reduced motion turns all of it off.
- Fields: value in full ink at rest, autofill keeps the kit colours, focus is an ink border with a soft halo, errors have a coral border and an alert icon, error with focus has a coral halo, read-only has its own look. Input, FloatingInput, Select and DigitInput agree.
- Chip `size="lg"`: the 44px answer pill of a form. Selected chips take the accent.
- Hints read at text weight (400); the error message stays at 500.
