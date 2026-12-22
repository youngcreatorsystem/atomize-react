# Chip

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-chip)

A compact toggle for filters and multiple choices: pressing it switches it on or off. Three sizes, with optional icons, image, avatar, secondary text and a remove button.

## When and how

- Use chips for filters and for picking several options from a short set. For a static label use Tag; for a single action use Button.
- A chip is a toggle button: it announces pressed or not pressed. Keep its own state with defaultSelected, or drive it with selected and onSelectedChange.
- onRemove adds a remove button next to the toggle, reachable with Tab and named after the chip ("Remove Design"). Translate it with removeLabel.
- dragging only paints the lifted look. Reordering is up to your drag-and-drop code: set the prop while the chip is being moved.
- A chip with only an icon needs an accessible name: pass aria-label.

## Import

```tsx
import { Chip } from '@youngcreatorsystem/atomize-react';
```

Also exported: `chipSizes`.

Types: `ChipProps`, `ChipSize`.

## Props

### Chip

A compact toggle for filters and multiple choices: pressing it switches it on or off. Four sizes (`lg` is the answer pill of a form), with optional icons, image, avatar, secondary text and a remove button.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `avatar` | `ReactNode` |  | Avatar shown at the start (Figma "Chip_special"). The chip becomes a pill and sizes the avatar; pass an `Avatar` or an `<img>`. Takes the place of `leftIcon` and `imageSrc`. |
| `children` | `ReactNode` |  | Primary label. |
| `defaultSelected` | `boolean` | `false` | Whether the chip starts on, when it keeps its own state. |
| `dragging` | `boolean` | `false` | Paints the chip as lifted (Figma "drag" state). Visual only: set it from your drag-and-drop code while the chip is being moved. |
| `imageSrc` | `string` |  | URL of a small round image shown before the label (logo, flag…). |
| `leftIcon` | `ReactNode` |  | Icon before the label. Sized by the chip; pass an `Icon*` component. |
| `onRemove` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` |  | Adds a remove button after the label and is called when it is activated. The chip then renders a wrapper holding two sibling buttons: `className` and `style` go to the wrapper, the ref and every other attribute to the toggle button. |
| `onSelectedChange` | `((selected: boolean) => void)` |  | Called with the next state when the user toggles the chip. |
| `removeLabel` | `string` | `Remove` | Accessible name of the remove button; the chip's own name is appended to it. |
| `rightIcon` | `ReactNode` |  | Icon after the label. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the label, e.g. a count. |
| `selected` | `boolean` |  | Whether the chip is on (Figma "Type" selected). Makes it controlled; pair it with `onSelectedChange`. |
| `size` | `"xs" \| "sm" \| "md" \| "lg"` | `md` | Height, paddings, radius and type scale. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-chip--playground): Every prop, editable from the Controls panel.
- [Unselected](https://atomize-react-explorer.vercel.app/?path=atoms-chip--unselected): The resting chip: a neutral surface. Press any of them to switch it on.
- [Selected](https://atomize-react-explorer.vercel.app/?path=atoms-chip--selected): Switched on: tinted with the brand colour and exposed as a pressed toggle button.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-chip--sizes): xs 24px, sm 32px, md 40px. Paddings, radius, icon size and type scale follow.
- [With avatar](https://atomize-react-explorer.vercel.app/?path=atoms-chip--with-avatar): Figma "Chip_special": a pill with an avatar at the start. The chip sizes whatever fills the slot.
- [Answer pills](https://atomize-react-explorer.vercel.app/?path=atoms-chip--answer-pills): The size of a choice in a form: 44px, text at reading size. The selected pill takes the accent of the project, black by default: switch Accent in the toolbar.
- [Filter group](https://atomize-react-explorer.vercel.app/?path=atoms-chip--filter-group): Controlled chips: the parent keeps the list of active filters.
- [Removable](https://atomize-react-explorer.vercel.app/?path=atoms-chip--removable): onRemove adds a second button after the label. Tab reaches the toggle first, then the remove button.
- [Dragging](https://atomize-react-explorer.vercel.app/?path=atoms-chip--dragging): The Figma "drag" state as a visual: the hover fill plus a lift. No drag-and-drop behaviour is built in.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=atoms-chip--disabled): Selected or not, a disabled chip looks the same and cannot be pressed or removed.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Chip/Chip.stories.tsx
