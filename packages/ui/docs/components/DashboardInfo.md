# DashboardInfo

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-dashboardinfo)

A figure of a dashboard at a glance: what it measures, its value and how much it moved, on a raised card.

## When and how

- Use one card per figure and line several up in a grid: the card fills its column.
- Pass the value and the change already formatted: the card does not know the currency or the locale.
- Figma draws only a positive change, in green with an up arrow. Until a negative one is designed, say the direction in the text or in the label of the icon, never with the colour alone.
- The icons are decorative and the card is not interactive: to open a detail view, put a link next to it or around your own content.

## Import

```tsx
import { DashboardInfo } from '@youngcreatorsystem/atomize-react';
```

Types: `DashboardInfoProps`.

## Props

### DashboardInfo

A figure of a dashboard at a glance: what it measures, its value and how much it moved, on a raised card.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `ReactNode` |  | What the figure measures, e.g. "All Revenue:". |
| `value` (required) | `ReactNode` |  | The figure itself, already formatted, e.g. "$1820.27" (Figma "Primary_text"). |
| `change` | `ReactNode` |  | How much the figure moved, already formatted, e.g. "24%". Painted in the success colour, the only one Figma draws. |
| `changeIcon` | `ReactNode` | `<IconUp />` | Icon before `change`; pass an `Icon*` component. Defaults to the up arrow Figma draws; `null` removes it. It is decorative: give it a `label` (`<IconUp label="Up" />`) when the text alone does not say the direction. |
| `icon` | `ReactNode` | `<IconArrowRightUp />` | Icon in the round badge of the top corner; pass an `Icon*` component. Defaults to the arrow Figma draws; `null` removes the badge. It is decorative: the card is not interactive. |
| `labelIcon` | `ReactNode` | `<IconInfo />` | Small icon before the label; pass an `Icon*` component, sized and coloured by the card. Defaults to the info icon Figma draws; `null` removes it. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-dashboardinfo--playground): Every prop, editable from the Controls panel.
- [Default](https://atomize-react-explorer.vercel.app/?path=molecules-dashboardinfo--default): The card as Figma draws it: info icon, value, positive change and the arrow badge.
- [Slots](https://atomize-react-explorer.vercel.app/?path=molecules-dashboardinfo--slots): The change and the three icons are optional; each icon can be replaced.
- [In a grid](https://atomize-react-explorer.vercel.app/?path=molecules-dashboardinfo--in-a-grid): Cards fill their column and wrap long values instead of overflowing.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/DashboardInfo/DashboardInfo.stories.tsx
