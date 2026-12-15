# Status

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-status)

A small coloured dot that shows the state of what it sits next to or on top of: available, away, busy, offline.

## When and how

- Use it for the live state of a person, a service or an item. For a state that needs words, use a Tag.
- Colour alone is not enough: write the status next to the dot, or pass label so assistive tech announces it. Without label the dot is hidden from the accessibility tree.
- Turn outline on when the dot overlaps something, such as the corner of an avatar: the ring takes the colour of the page and detaches it.
- The dot is 4px. Components that embed it at another size (Avatar draws it at 8px) set the --az-status-size custom property on a wrapper.

## Import

```tsx
import { Status } from '@youngcreatorsystem/atomize-react';
```

Also exported: `statusVariants`.

Types: `StatusProps`, `StatusVariant`.

## Props

### Status

A small coloured dot that shows the state of what it sits next to or on top of: available, away, busy, offline.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Accessible name, e.g. `"Online"`. The dot speaks through colour alone: without a label it is decorative and hidden from assistive tech, so the status must then be written next to it. |
| `outline` | `boolean` | `false` | Draws a ring in the colour of the page around the dot, to detach it from what it overlaps: an avatar, a thumbnail, an icon. |
| `variant` | `"success" \| "warning" \| "danger" \| "disabled"` | `success` | Meaning of the dot, carried by its colour (Figma "Type"). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-status--playground): Every prop, editable from the Controls panel.
- [Outline](https://atomize-react-explorer.vercel.app/?path=atoms-status--outline): A 2px ring in the page colour, drawn outside the dot so its size does not change.
- [With text](https://atomize-react-explorer.vercel.app/?path=atoms-status--with-text): The usual pairing: the dot is decorative and the word next to it carries the meaning for everyone.
- [Resized by a parent](https://atomize-react-explorer.vercel.app/?path=atoms-status--resized-by-a-parent): Figma resizes the instance where it embeds it. A wrapper sets --az-status-size; here 8px, as on Avatar.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Status/Status.stories.tsx
