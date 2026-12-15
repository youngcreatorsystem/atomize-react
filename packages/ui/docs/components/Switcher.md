# Switcher

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-switcher)

A segmented control: a track of mutually exclusive options, one of which is always selected. Two tracks, five sizes and five looks for the selected item.

## When and how

- Use it to switch between a few views or modes of the same content: a period, a layout, a filter with two to five values. For navigation between pages or panels use Tabs.
- It is a radio group: one tab stop, arrow keys move the selection, and inside a form it submits name and the selected value. Give it a name with aria-label or aria-labelledby.
- Always start with a selected item (value or defaultValue): Figma never draws a switcher with nothing selected, and an item cannot be deselected by clicking it again.
- An item with only an icon needs an accessible name: pass aria-label to it.

## Import

```tsx
import { Switcher, SwitcherItem } from '@youngcreatorsystem/atomize-react';
```

Also exported: `switcherActiveVariants`, `switcherSizes`, `switcherVariants`.

Types: `SwitcherActiveVariant`, `SwitcherItemProps`, `SwitcherProps`, `SwitcherSize`, `SwitcherVariant`.

## Props

### Switcher

A segmented control: a track of mutually exclusive options, one of which is always selected. It is a radio group, so it takes one tab stop, the arrow keys move the selection, and inside a form it submits `name` and the selected `value`. Give it a name with `aria-label` or `aria-labelledby`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeVariant` | `"active" \| "active-primary" \| "active-primary-light" \| "active-secondary" \| "active-neutral"` |  | Look of the selected item (Figma `Switcher_item` "Type"). Defaults to the one Figma pairs with the track: `active` on `default`, `active-primary-light` on `secondary`. |
| `children` | `ReactNode` |  | The options: `Switcher.Item` elements. |
| `defaultValue` | `string` |  | Value of the item selected at first, when uncontrolled. |
| `dir` | `"ltr" \| "rtl"` |  | Reading direction, for arrow-key navigation. Inherited from the document by default. |
| `disabled` | `boolean` |  | Disables every item. |
| `form` | `string` |  | Id of the form the switcher belongs to, when it is rendered outside of it. |
| `loop` | `boolean` |  | Whether arrow-key navigation wraps from the last item to the first. |
| `name` | `string` |  | Name the selected value is submitted under, inside a form. |
| `onValueChange` | `((value: string) => void)` |  | Called with the value of the item the user selects. |
| `required` | `boolean` |  | Blocks form submission until an item is selected. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Height, paddings, radius and type scale of the track and of its items. |
| `value` | `string` |  | Value of the selected item, when controlled. Use with `onValueChange`. |
| `variant` | `"default" \| "secondary"` | `default` | Look of the track (Figma "Type"): translucent `default`, or raised `secondary`. |

### SwitcherItem

One option of a `Switcher`. Selected with a click, Space or the arrow keys.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | Value selected when the item is chosen, and submitted with the form. |
| `children` | `ReactNode` |  | Primary label. |
| `imageSrc` | `string` |  | URL of a round image shown before the label (avatar, token logo…). |
| `leftIcon` | `ReactNode` |  | Icon before the label. Sized by the switcher; pass an `Icon*` component. |
| `rightIcon` | `ReactNode` |  | Icon after the label. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the label, e.g. a count. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-switcher--playground): Every prop, editable from the Controls panel.
- [Active variants](https://atomize-react-explorer.vercel.app/?path=molecules-switcher--active-variants): The five looks Figma draws for the selected item, on both tracks. Unselected items always look the same.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-switcher--sizes): Items are 24, 32, 36, 44 and 52px tall; the track adds 4px of padding at xs and sm, 6px from md up.
- [Icon only](https://atomize-react-explorer.vercel.app/?path=molecules-switcher--icon-only): Items without text are named with aria-label.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=molecules-switcher--controlled): value and onValueChange keep the selection in the parent.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Switcher/Switcher.stories.tsx
