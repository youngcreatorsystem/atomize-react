# IconButtonGroup

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-iconbuttongroup)

A bar of icon buttons joined edge to edge, in five sizes: the toolbar-like cluster for a few related icon actions.

## When and how

- Use it for two to six closely related icon actions: alignment, zoom, undo and redo. Pass IconButton elements as direct children, each with its aria-label; the group gives them its size, so leave size off the buttons.
- The buttons are always joined: square inner corners, one hairline between neighbours. Figma draws them tertiary, which is what a button without a variant becomes. For separate buttons with a gap use ButtonGroup with variant="spaced-out".
- Name the group with aria-label or aria-labelledby ("Text alignment"); it then becomes a group for assistive technology. Every button stays a separate tab stop, and a pressed one is exposed with aria-pressed on the button.

## Import

```tsx
import { IconButtonGroup } from '@youngcreatorsystem/atomize-react';
```

Also exported: `iconButtonGroupSizes`.

Types: `IconButtonGroupProps`, `IconButtonGroupSize`.

## Props

### IconButtonGroup

A bar of icon buttons joined edge to edge, in five sizes: the toolbar-like cluster for a few related icon actions. Figma draws it only in the combined layout of `ButtonGroup`, which it is built on.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The buttons. Pass `IconButton` elements as direct children, each with its `aria-label`. A button without a `variant` of its own is drawn `tertiary`, as in Figma. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` |  | Side of every button in the group. It replaces the `size` of the buttons themselves. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-iconbuttongroup--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-iconbuttongroup--sizes): xs 24px, sm 32px, md 40px, lg 48px, xl 56px: the sizes of IconButton.
- [Compositions](https://atomize-react-explorer.vercel.app/?path=molecules-iconbuttongroup--compositions): Two to five buttons, a pressed and a disabled button, and a button that keeps its own variant.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/IconButtonGroup/IconButtonGroup.stories.tsx
