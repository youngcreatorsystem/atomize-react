# Indicator

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-indicator)

One step of a position indicator: a dot for each item of a carousel, an onboarding flow or a set of pages, with the current one drawn as a pill.

## When and how

- Line up one indicator per item and set state on the current one. Use the same active look, active or active-2, across a product.
- The indicator only shows position: it is not a control. To let people jump to an item, put it inside a button that has its own accessible name.
- On its own the indicator is decorative. Either name the whole row (for example "Slide 2 of 4") or pass label to each indicator: a labelled active indicator is exposed with aria-current.

## Import

```tsx
import { Indicator } from '@youngcreatorsystem/atomize-react';
```

Also exported: `indicatorStates`.

Types: `IndicatorProps`, `IndicatorState`.

## Props

### Indicator

One step of a position indicator: a dot for each item of a carousel, an onboarding flow or a set of pages, with the current one drawn as a pill.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` |  | Accessible name, e.g. `"Slide 2"`. With it the indicator is exposed as an image, marked as current when active; without it the indicator is decorative and hidden from assistive tech. |
| `state` | `"active" \| "active-2" \| "inactive"` | `inactive` | Whether the indicator marks the current item. `inactive` is a faint dot; `active` stretches it into a hollow pill and `active-2` into a solid one, two alternative looks for the current item. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-indicator--playground): Every prop, editable from the Controls panel.
- [States](https://atomize-react-explorer.vercel.app/?path=atoms-indicator--states): The three states side by side. All are 16px tall; only the width changes.
- [In a row](https://atomize-react-explorer.vercel.app/?path=atoms-indicator--in-a-row): How it is meant to be used: one per item, the current one active. Each indicator is labelled here, so the active one is announced as current.
- [Position](https://atomize-react-explorer.vercel.app/?path=atoms-indicator--position): The active indicator moves along the row as the current item changes.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Indicator/Indicator.stories.tsx
