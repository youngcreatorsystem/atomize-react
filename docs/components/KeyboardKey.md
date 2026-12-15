# KeyboardKey

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-keyboardkey)

One key of the mobile on-screen keyboard: letter keys, wide label keys, number pad keys, emoji cells and the emoji switch glyph. It is the building block of the keyboard shown in device mock-ups.

## When and how

- Use it to draw a keyboard inside a mobile mock-up, a tutorial or an illustration of text entry. Pick the variant that matches the kind of key; the content is the label.
- It is a picture of a key, not a control: Figma draws no pressed, hover or focus state, so the key is a plain element that cannot be focused. Do not build a working input method out of it.
- The keys keep the look of the system keyboard on purpose: their sizes, corners and typeface (SF Compact, with the system typeface as fallback) are fixed and do not follow the radius or typeface themes. Only the colours follow the theme.
- secondaryText is the caption of a numeric-abc key; the other variants ignore it. The symbols, key-emoji and key-emoji-solid keys draw their own glyphs when they have no content.

## Import

```tsx
import { KeyboardKey } from '@youngcreatorsystem/atomize-react';
```

Also exported: `keyboardKeyVariants`.

Types: `KeyboardKeyProps`, `KeyboardKeyVariant`.

## Props

### KeyboardKey

One key of the mobile on-screen keyboard, as drawn in device mock-ups. It is a static picture of a key: Figma draws no pressed, hover or focus state, so it is not a control.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | What the key shows: a letter, a short label, a digit, an emoji. The `symbols`, `key-emoji` and `key-emoji-solid` variants draw the glyphs of the kit by default ("+ * #" and the emoji face); pass other glyphs to replace them. |
| `secondaryText` | `ReactNode` |  | Small spaced-out caption under the digit of a `numeric-abc` key, e.g. `"DEF"` (Figma "secondary_text"). Only that variant has room for it: the other variants ignore it. |
| `variant` | `"default" \| "emoji" \| "small" \| "small-blue" \| "numeric-abc" \| "symbols" \| "key-emoji" \| "key-emoji-solid"` | `default` | Which key of the on-screen keyboard to draw (Figma "Type"). `default` is a letter key; `small` and `small-blue` are the wide keys with a short label ("123", "return"), the blue one for the main action; `numeric-abc` is a key of the number pad, a digit over its letters; `symbols` is the flat key of the number pad that holds a row of glyphs; `emoji` is one cell of the emoji grid; `key-emoji` and `key-emoji-solid` are the 28px glyph that switches to the emoji keyboard, at rest and selected. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-keyboardkey--playground): Every prop, editable from the Controls panel.
- [All variants](https://atomize-react-explorer.vercel.app/?path=atoms-keyboardkey--all-variants): The eight keys side by side, as on the Figma sheet.
- [Secondary text](https://atomize-react-explorer.vercel.app/?path=atoms-keyboardkey--secondary-text): A number pad key with and without its letters. Without them the digit is centred on its own.
- [Letter row](https://atomize-react-explorer.vercel.app/?path=atoms-keyboardkey--letter-row): Letter keys in a row, and the two wide keys.
- [Number pad](https://atomize-react-explorer.vercel.app/?path=atoms-keyboardkey--number-pad): numeric-abc keys laid out as a number pad, with the symbols key on the last row.
- [Emoji grid](https://atomize-react-explorer.vercel.app/?path=atoms-keyboardkey--emoji-grid): Emoji cells next to each other, with the switch glyph in its two states.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/KeyboardKey/KeyboardKey.stories.tsx
