# PlanFeature

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-planfeature)

One feature of a pricing plan: a check or a dash, the name and optional secondary text, description, trailing text and tag.

## When and how

- Stack the rows inside a PriceCard, which turns them into a list. Elsewhere wrap each row in a list item, so the number of features is announced.
- List the same features in the same order in every plan, and mark the missing ones as not-available instead of leaving them out: plans are compared line by line.
- The check and the dash are named "Included" and "Not included" for assistive technology. Pass stateLabel to translate them.
- Keep the name to a few words. Put limits and quantities in the trailing text, explanations in the description.

## Import

```tsx
import { PlanFeature } from '@youngcreatorsystem/atomize-react';
```

Also exported: `planFeatureStates`.

Types: `PlanFeatureProps`, `PlanFeatureState`.

## Props

### PlanFeature

One feature of a pricing plan: a check or a dash, the name of the feature and optional secondary text, description, trailing text and tag. Stack them inside a `PriceCard`, which turns them into a list.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | Name of the feature (Figma "Primary_text"). |
| `description` | `ReactNode` |  | A line of small text under the name: what the feature means, a limit, a note. |
| `secondaryText` | `ReactNode` |  | Quieter text on the same line, after the name. Figma writes it with a leading bullet ("• Secondary"): the bullet is part of the text you pass. |
| `state` | `"available" \| "not-available"` | `available` | Whether the plan includes the feature (Figma "State"). `available` shows a check, `not-available` a dash and quieter text. |
| `stateLabel` | `string` |  | What the check or the dash means, for assistive technology: it becomes the accessible name of the icon, read before the feature. Defaults to "Included" and "Not included"; pass your own to translate it, or an empty string when the surrounding text already says it. |
| `tag` | `ReactNode` |  | Label of the tag at the end of the row, e.g. "New". Rendered as a `secondary` `Tag`, size `sm`, greyed out when the feature is not available. |
| `trailText` | `ReactNode` |  | Text at the end of the row, e.g. a quantity ("Unlimited", "5 seats") (Figma "Trail_text"). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-planfeature--playground): Every prop, editable from the Controls panel.
- [In a list](https://atomize-react-explorer.vercel.app/?path=molecules-planfeature--in-a-list): A plan compared line by line: each row sits in a list item.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/PlanFeature/PlanFeature.stories.tsx
