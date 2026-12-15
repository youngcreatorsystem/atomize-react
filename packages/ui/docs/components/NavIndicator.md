# NavIndicator

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-navindicator)

A row of dots that shows where you are in a short sequence — the slides of a carousel, the steps of an onboarding — with the current one drawn as a pill.

## When and how

- Put it under or over the content it tracks, set count to the number of items and current to the position of the one on screen, starting from zero.
- Figma draws it with two, three or four dots, so those are the counts it takes. The current item is always drawn as the hollow pill.
- It only shows position: it is not a control and cannot be focused. Give people real buttons, or swipe, to move between items.
- On its own the row is decorative. Pass label (for example "Slide 2 of 4") to expose it as an image with that name, unless the position is already announced by something else.

## Import

```tsx
import { NavIndicator } from '@youngcreatorsystem/atomize-react';
```

Also exported: `navIndicatorCounts`.

Types: `NavIndicatorCount`, `NavIndicatorProps`.

## Props

### NavIndicator

A row of dots that shows where you are in a short sequence — the slides of a carousel, the steps of an onboarding — with the current one drawn as a pill. It only shows position: it is not a control.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` | `3 \| 2 \| 4` | `4` | How many items the indicator stands for: one dot each. Figma draws two dots and lets the third and the fourth be switched on ("Dot_3", "Dot_4"), so the row has two, three or four. |
| `current` | `number` | `0` | Zero-based position of the current item: its dot is drawn as the active pill. Values outside the row are brought back to its first or last dot. |
| `label` | `string` |  | Accessible name, e.g. `"Slide 2 of 4"`. With it the row is exposed as one image; without it the row is decorative and hidden from assistive tech, so the position must then be available some other way. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-navindicator--playground): Every prop, editable from the Controls panel.
- [Counts](https://atomize-react-explorer.vercel.app/?path=atoms-navindicator--counts): Two, three and four dots. The row hugs its dots, 6px apart.
- [Position](https://atomize-react-explorer.vercel.app/?path=atoms-navindicator--position): The pill moves along the row as the current item changes.
- [Labelled](https://atomize-react-explorer.vercel.app/?path=atoms-navindicator--labelled): With a label the row is one image with that name; the dots inside stay hidden from assistive tech.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/NavIndicator/NavIndicator.stories.tsx
