# Tabs

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-tabs)

Switches between panels of related content with a row of tabs. Five sizes; a tab takes a label, secondary text, icons and an image.

## When and how

- Use tabs to split one page into sections of the same kind that are looked at one at a time. To switch a mode or a filter of the same content use Switcher; to move between pages use links.
- Compose Tabs.List with one Tabs.Tab per section and one Tabs.Panel with the same value. Name the list with aria-label or aria-labelledby.
- The list is one tab stop: the arrow keys move between tabs, Home and End jump to the ends, and Tab moves into the panel. With activationMode="manual" a tab is shown only on Enter or Space; use it when rendering a panel is expensive.
- Keep labels short. When the row does not fit, the tabs wrap onto a new line.

## Import

```tsx
import { Tabs, TabsList, TabsPanel, TabsTab } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tabsActivationModes`, `tabsSizes`.

Types: `TabsActivationMode`, `TabsListProps`, `TabsPanelProps`, `TabsProps`, `TabsSize`, `TabsTabProps`.

## Props

### Tabs

Switches between panels of related content with a row of tabs. The arrow keys move between tabs, Home and End jump to the first and the last, and Tab moves into the selected panel.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activationMode` | `"manual" \| "automatic"` |  | `automatic` selects a tab as soon as the arrow keys focus it; `manual` waits for Enter or Space. Use `manual` when showing a panel is expensive. |
| `children` | `ReactNode` |  | A `Tabs.List` and one `Tabs.Panel` per tab. |
| `defaultValue` | `string` |  | Value of the tab selected at first, when uncontrolled. |
| `dir` | `"ltr" \| "rtl"` |  | Reading direction, for arrow-key navigation. Inherited from the document by default. |
| `onValueChange` | `((value: string) => void)` |  | Called with the value of the tab the user selects. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Height, spacing, icon size and type scale of the tab list. |
| `value` | `string` |  | Value of the selected tab, when controlled. Use with `onValueChange`. |

### TabsList

The row of tabs. Name it with `aria-label` or `aria-labelledby`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The `Tabs.Tab` elements. |
| `loop` | `boolean` |  | Whether arrow-key navigation wraps from the last tab to the first. |

### TabsPanel

The content of one tab. Only the panel of the selected tab is rendered.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | Links the panel to the `Tabs.Tab` with the same value. |
| `children` | `ReactNode` |  | Content shown while the tab is selected. |
| `forceMount` | `boolean` | `false` | Keeps the panel in the DOM while its tab is not selected (it stays hidden), e.g. to preserve the state of a form inside it. |

### TabsTab

One tab of a `Tabs.List`. Selecting it shows the panel with the same value.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | Links the tab to the `Tabs.Panel` with the same value. |
| `children` | `ReactNode` |  | Primary label. |
| `imageSrc` | `string` |  | URL of a round image shown before the label (avatar, token logo…). |
| `leftIcon` | `ReactNode` |  | Icon before the label. Sized by the tabs; pass an `Icon*` component. |
| `rightIcon` | `ReactNode` |  | Icon after the label. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the label, e.g. a count. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-tabs--playground): Every prop, editable from the Controls panel.
- [Tab content](https://atomize-react-explorer.vercel.app/?path=molecules-tabs--tab-content): A left icon, secondary text, an image and a right icon. Icons and images follow the size.
- [Icon only](https://atomize-react-explorer.vercel.app/?path=molecules-tabs--icon-only): Tabs without text are named with aria-label.
- [Disabled tab](https://atomize-react-explorer.vercel.app/?path=molecules-tabs--disabled-tab): A disabled tab cannot be selected and is skipped by the arrow keys.
- [Manual activation](https://atomize-react-explorer.vercel.app/?path=molecules-tabs--manual-activation): The arrow keys only move focus; Enter or Space shows the panel.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=molecules-tabs--controlled): value and onValueChange keep the selected tab in the parent.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Tabs/Tabs.stories.tsx
