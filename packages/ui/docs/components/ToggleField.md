# ToggleField

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-togglefield)

A Toggle with its label and an optional description, in two sizes, with the switch before or after the text.

## When and how

- Use it for a setting that takes effect as soon as it is flipped and needs a visible label. The label says what the switch controls, not its state.
- The whole row is a native <label>: pressing the label or the description flips the switch. The label is the accessible name; the description is read after it, as a description.
- direction="right" puts the switch at the end of the row, as in a list of settings. The row hugs its content: give it a width (className or style) when the switches should line up on the far edge.
- Every prop of Toggle works here (checked / defaultChecked / onCheckedChange, name, value, required, disabled) and goes to the <input>, with the ref. className and style go to the row.
- Figma draws the field in sm and md only; the lg and mobile Toggle have no label of their own.

## Import

```tsx
import { ToggleField } from '@youngcreatorsystem/atomize-react';
```

Also exported: `toggleFieldDirections`, `toggleFieldSizes`.

Types: `ToggleFieldDirection`, `ToggleFieldProps`, `ToggleFieldSize`.

## Props

### ToggleField

A `Toggle` with its label and an optional description. The whole row is a native `<label>`: pressing the text flips the switch. The `ref` and every other prop (`checked`, `onCheckedChange`, `name`, `value`, `required`, `disabled`, `aria-*`…) go to the `Toggle`; `className` and `style` go to the row.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `ReactNode` |  | The name of the setting, shown next to the switch. It is the switch's accessible name. |
| `checked` | `boolean` |  | Controlled state: `true` is on. Pair it with `onCheckedChange`. |
| `className` | `string` |  | Classes for the row (the `<label>` around switch and text). Every other attribute goes to the `<input>`. |
| `defaultChecked` | `boolean` |  | Initial state when uncontrolled. A form reset goes back to it. |
| `description` | `ReactNode` |  | Quieter text under the label. Read after the switch as its description, not as part of its name. |
| `direction` | `"left" \| "right"` | `left` | Side the switch sits on: `left` puts it before the text, `right` after it, at the end of the row. It follows the writing direction in RTL. |
| `disabled` | `boolean` | `false` | Prevents interaction and leaves the value out of the submitted form. |
| `onCheckedChange` | `((checked: boolean) => void)` |  | Called with the new state when the user flips the switch. |
| `size` | `"sm" \| "md"` | `md` | Size of the switch, of the texts and of the gap between them. |
| `style` | `CSSProperties` |  | Inline styles for the row. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-togglefield--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-togglefield--sizes): sm: 40×28px switch, Para label, Caption 2 description, 8px gap. md: 48×28px switch, Body 2 label, Para description, 12px gap.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=molecules-togglefield--disabled): The switch is disabled and the label and description are dimmed with it.
- [Settings list](https://atomize-react-explorer.vercel.app/?path=molecules-togglefield--settings-list): With a width and direction="right" the switches of a list line up on the far edge.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=molecules-togglefield--controlled): checked and onCheckedChange keep the state outside the component.
- [In a form](https://atomize-react-explorer.vercel.app/?path=molecules-togglefield--in-a-form): Native participation: name and value are submitted when on, and reset works.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/ToggleField/ToggleField.stories.tsx
