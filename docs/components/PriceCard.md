# PriceCard

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-pricecard)

A pricing plan on a card: name, price and period, an optional icon and "recommended" tag, the list of features and the calls to action.

## When and how

- Put one card per plan side by side and keep the same features in the same order, marking the missing ones as not-available: plans are compared line by line.
- Recommend one plan at most. The tag is the only thing that sets it apart, so it has to mean something.
- Pass the price already formatted, with its currency; the period says what it buys ("/ month", "/ one-time payment").
- The name is a heading: set headingLevel so the cards sit under the heading of their section. The features are announced as a list.
- Use a neutral button for the main action and a secondary one for the alternative: size lg when stacked, md when inline.

## Import

```tsx
import { PriceCard } from '@youngcreatorsystem/atomize-react';
```

Also exported: `priceCardActionsLayouts`, `priceCardHeadingLevels`, `priceCardVariants`.

Types: `PriceCardActionsLayout`, `PriceCardHeadingLevel`, `PriceCardProps`, `PriceCardVariant`.

## Props

### PriceCard

A pricing plan on a card: name, price and period, an optional icon and "recommended" tag, the list of features and the calls to action. Two arrangements, with the actions at the bottom or right under the price.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `ReactNode` |  | Name of the plan, e.g. "Professional". It is the heading of the card and names it. |
| `price` (required) | `ReactNode` |  | The price, already formatted, e.g. "$59". |
| `actionDescription` | `ReactNode` |  | Small centred note above the actions, e.g. a discount code. Figma draws it only in variant `1`. |
| `actions` | `ReactNode` |  | The calls to action: `Button` elements. Figma draws a `neutral` and a `secondary` button: size `lg` when `stacked`, size `md` when `inline`. The card stretches them. |
| `actionsLayout` | `"inline" \| "stacked"` | `stacked` | How the actions are laid out: one under the other (`stacked`) or side by side (`inline`). |
| `children` | `ReactNode` |  | The features of the plan: `PlanFeature` elements. They are rendered as a list, one item per child (fragments are flattened), so the number of features is announced. |
| `description` | `ReactNode` |  | One line under the name: who the plan is for. |
| `emoji` | `ReactNode` |  | Emoji shown in a tinted pill above the name (Figma "Emoji_icon"). It is decorative and hidden from assistive technology. |
| `headingLevel` | `5 \| 6 \| 3 \| 2 \| 1 \| 4` | `3` | Level of the heading that holds `name`, so the card fits the outline of the page. It changes the element (`h1`…`h6`), not the look. |
| `icon` | `ReactNode` |  | Icon shown above the name in a round `tertiary` `FeatureIcon`, size `md` (Figma "Feature_icon"). Pass an `Icon*` component; it is decorative. |
| `period` | `ReactNode` |  | What the price buys, shown next to it, e.g. "/ one-time payment" or "/ month". |
| `recommended` | `ReactNode` |  | Label of the tag in the top corner that singles the plan out, e.g. "Recommended". Rendered as a `primary-light` `Tag`, size `md`, with the verification tick. |
| `subHeader` | `ReactNode` |  | Small line that introduces the features, e.g. "Everything in Starter +" (Figma "Sub_header"). |
| `variant` | `"1" \| "2"` | `1` | Order of the sections (Figma "Type"). `1`: header, features, actions. `2`: header, actions, features. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-pricecard--playground): Every prop, editable from the Controls panel.
- [Header](https://atomize-react-explorer.vercel.app/?path=organisms-pricecard--header): The emoji pill, the icon and the recommended tag are optional. Without an icon the name moves below the tag.
- [Actions](https://atomize-react-explorer.vercel.app/?path=organisms-pricecard--actions): Stacked: full-width lg buttons (Figma "Horizontal_CTAs"). Inline: md buttons sharing the width (Figma "Vertical_CTAs").
- [Pricing table](https://atomize-react-explorer.vercel.app/?path=organisms-pricecard--pricing-table): Three plans in a grid: the same features in the same order, one plan recommended, real feature rows.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/PriceCard/PriceCard.stories.tsx
