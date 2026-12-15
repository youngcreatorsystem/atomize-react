# ButtonGroup

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-buttongroup)

A row of related buttons, joined into one bar or set apart, in five sizes. The group sizes its buttons and draws them tertiary unless they say otherwise.

## When and how

- Use it for a handful of actions that belong together: a view switch, a split action, the steps of a short flow. Pass Button or IconButton elements as direct children; the group gives them its size, so leave size off the buttons.
- Combined joins the buttons into one bar, spaced-out keeps them whole. Figma draws both with tertiary buttons, which is what a button without a variant becomes; set variant on a button to give it another emphasis.
- The group does not manage selection. For a set of options where one is active use Switcher or Tabs; here, expose a pressed button yourself with aria-pressed.
- Name the group with aria-label or aria-labelledby when its purpose is not clear from the buttons alone; it then becomes a group for assistive technology. Every button stays a separate tab stop.

## Import

```tsx
import { ButtonGroup } from '@youngcreatorsystem/atomize-react';
```

Also exported: `buttonGroupSizes`, `buttonGroupVariants`.

Types: `ButtonGroupProps`, `ButtonGroupSize`, `ButtonGroupVariant`.

## Props

### ButtonGroup

A row of related buttons, joined into one bar or set apart, in five sizes. The group sizes its buttons and draws them tertiary unless they say otherwise.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The buttons. Pass `Button` or `IconButton` elements as direct children. A button without a `variant` of its own is drawn `tertiary`, as in Figma. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Size of every button in the group. It replaces the `size` of the buttons themselves. |
| `variant` | `"combined" \| "spaced-out"` | `combined` | How the buttons sit together (Figma "Type"). `combined` joins them into one bar: square inner corners and a single hairline between neighbours. `spaced-out` keeps them whole, with a gap that follows the size. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-buttongroup--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-buttongroup--sizes): xs 24px, sm 32px, md 40px, lg 48px, xl 56px: the sizes of Button. The group size replaces the size of each button.
- [Compositions](https://atomize-react-explorer.vercel.app/?path=molecules-buttongroup--compositions): The buttons keep their own props: icons, disabled, another variant. A combined group of a label and an icon button makes a split action.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/ButtonGroup/ButtonGroup.stories.tsx
