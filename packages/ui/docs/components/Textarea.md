# Textarea

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-textarea)

A multi-line text field: the bare box, without label and hint. Five sizes and two surfaces, with the states of Input.

## When and how

- Use it for free text that can run over a line: messages, notes, descriptions. For a single line use Input.
- Textarea is the box alone. It always needs a name: an InputLabel tied with htmlFor and id, or aria-label when there is no visible label.
- It starts at the minimum height of its size and grows with the text in browsers that support field-sizing; elsewhere it keeps its height and scrolls. There is no resize handle, as in Figma.
- Every native attribute (name, rows, maxLength, required, readOnly…) and the ref go to the <textarea>; className goes to the box.

## Import

```tsx
import { Textarea } from '@youngcreatorsystem/atomize-react';
```

Also exported: `textareaSizes`, `textareaSurfaces`.

Types: `TextareaProps`, `TextareaSize`, `TextareaSurface`.

## Props

### Textarea

A multi-line text field: the bare box, without label and hint. Five sizes and two surfaces, with the states of `Input`. It starts at the minimum height of its size and grows with the text where the browser supports `field-sizing`. The ref and every native attribute go to the `<textarea>`; `className` goes to the box.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `invalid` | `boolean` | `false` | Marks the value as invalid: sets `aria-invalid` and paints the danger state. Say what is wrong in a `HintLabel` linked with `aria-describedby`. |
| `onValueChange` | `((value: string) => void)` |  | Called with the new value on every change. `onChange` still receives the native event. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Minimum height, paddings, radius and type scale. |
| `surface` | `"default" \| "dark"` | `default` | The surface the field sits on. `dark` is the fill Figma draws for a field placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-textarea--playground): Every prop, editable from the Controls panel.
- [Default](https://atomize-react-explorer.vercel.app/?path=atoms-textarea--default): Figma Type=textarea: empty, with a placeholder, and filled.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-textarea--sizes): Minimum heights: xs 56px, sm 72px, md 96px, lg 104px, xl 128px. Paddings, radius and type scale follow.
- [States](https://atomize-react-explorer.vercel.app/?path=atoms-textarea--states): Empty, filled, invalid, disabled and read-only. Hover and focus come from the browser: force them from the State menu.
- [Dark surface](https://atomize-react-explorer.vercel.app/?path=atoms-textarea--dark-surface): surface="dark" is the fill for a field that sits on a darker surface (Figma "*_dark" states).
- [With label and hint](https://atomize-react-explorer.vercel.app/?path=atoms-textarea--with-label-and-hint): The field named by an InputLabel (htmlFor and id) and described by a HintLabel (aria-describedby).

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Textarea/Textarea.stories.tsx
