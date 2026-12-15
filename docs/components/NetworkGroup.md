# NetworkGroup

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-networkgroup)

The networks something is available on: a row of overlapping marks closed by a "+N" button when there are more, or four marks packed into the space of an icon.

## When and how

- Use it to show at a glance where a token, a pool or an app is available. Pass Network elements as children; the group sizes them, so leave size off the networks.
- Each network overlaps the one before it. Keep the row short with max: the networks left out are counted by the "+N" button. When you only have the first few, pass total and the button counts up to it.
- The "+N" button is a real button. Give it something to do through moreProps (onClick to open the full list) and an aria-label that says what the number counts, such as "5 more networks".
- The icon size stands where an icon would, at 24px. It draws the first four networks and has no button, so use it only when the exact list is available elsewhere.
- Name the group with aria-label or aria-labelledby when the context does not say what these marks are; it then becomes a group for assistive technology. Give each Network a label, unless the names are written next to the group.

## Import

```tsx
import { NetworkGroup } from '@youngcreatorsystem/atomize-react';
```

Also exported: `networkGroupSizes`.

Types: `NetworkGroupProps`, `NetworkGroupSize`.

## Props

### NetworkGroup

The networks something is available on: a row of overlapping marks closed by a "+N" button when there are more, or four marks packed into the space of an icon.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The networks, in order: each one overlaps the one before it. Pass `Network` elements; the group sizes them. |
| `max` | `number` |  | The most networks to draw. The ones left out are counted by the "+N" button. Without it every network is drawn. The `icon` size never draws more than four, and has no button. |
| `moreProps` | `Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">` |  | Attributes for the "+N" button: `onClick` to reveal the rest, an `aria-label` that says what the number counts, `aria-expanded`… |
| `size` | `"icon" \| "xxs" \| "xs"` | `xs` | `xxs` and `xs` are rows of overlapping 16px and 24px networks. `icon` packs the first four networks into a 24px square, to stand where an icon would. |
| `total` | `number` |  | How many networks the group stands for, when that is more than the ones passed. The "+N" button counts up to it. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-networkgroup--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-networkgroup--sizes): The three sizes side by side, each as Figma draws it.
- [Overflow](https://atomize-react-explorer.vercel.app/?path=molecules-networkgroup--overflow): max caps the networks drawn and the button counts the rest; total counts networks that were never passed. Without a surplus there is no button.
- [As an icon](https://atomize-react-explorer.vercel.app/?path=molecules-networkgroup--as-an-icon): The icon size takes up to four networks. With fewer the grid fills from the top start corner; a fifth is not drawn.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/NetworkGroup/NetworkGroup.stories.tsx
