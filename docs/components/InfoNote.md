# InfoNote

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-infonote)

A short, tinted remark placed next to the content it comments on. Five tones and three sizes, with an optional icon.

## When and how

- Use it for a one or two line aside that belongs to a specific part of the page: a field group, a table, a step. It has no title, no actions and cannot be closed; for those use Alert.
- The tone is carried by colour alone. Write the message so that it makes sense without the colour, and keep the icon consistent with the tone.
- It fills the width of its container and wraps its text. It is not a live region: content that appears after an action and must be announced belongs in an Alert or a Toast, or needs role="status".

## Import

```tsx
import { InfoNote } from '@youngcreatorsystem/atomize-react';
```

Also exported: `infoNoteSizes`, `infoNoteTones`.

Types: `InfoNoteProps`, `InfoNoteSize`, `InfoNoteTone`.

## Props

### InfoNote

A short, tinted remark placed next to the content it comments on. Five tones and three sizes, with an optional icon; it is static and has no actions.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The message. It wraps onto as many lines as it needs. |
| `icon` | `ReactNode` |  | Icon before the text. Sized and coloured by the note; pass an `Icon*` component. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Paddings, radius, icon size and type scale. |
| `tone` | `"default" \| "info" \| "success" \| "warning" \| "danger"` | `default` | Meaning of the note, carried by the colour of its surface, text and icon (Figma "State"). Colour is the only signal: let the text say what it means. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-infonote--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-infonote--sizes): sm 32px with Caption 2 and a 16px icon, md 44px with Para and a 20px icon, lg 48px with Body 2 and a 24px icon.
- [Without icon](https://atomize-react-explorer.vercel.app/?path=molecules-infonote--without-icon): The icon is a slot: leave it empty and the text starts at the padding.
- [Long text and content](https://atomize-react-explorer.vercel.app/?path=molecules-infonote--long-text-and-content): The text wraps and the icon stays centred on it. Other icons and inline links are passed as content.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/InfoNote/InfoNote.stories.tsx
