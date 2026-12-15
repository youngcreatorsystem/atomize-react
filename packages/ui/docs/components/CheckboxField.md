# CheckboxField

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-checkboxfield)

A Checkbox with its label and an optional description, in two sizes, with the box before or after the text.

## When and how

- Use it wherever a checkbox needs a visible label, which is almost always. The bare Checkbox is for cells and rows that are already named by something else.
- The whole row is a native <label>: pressing the label or the description toggles the box. The label is the accessible name; the description is read after it, as a description.
- direction="right" puts the box at the end of the row. The row hugs its content: give it a width (className or style) when the boxes of a list should line up on the far edge.
- Every prop of Checkbox works here (checked / defaultChecked / onCheckedChange, indeterminate, name, value, required, disabled) and goes to the <input>, with the ref. className and style go to the row.
- Figma draws the field in sm and md only; the lg Checkbox has no label of its own.

## Import

```tsx
import { CheckboxField } from '@youngcreatorsystem/atomize-react';
```

Also exported: `checkboxFieldDirections`, `checkboxFieldSizes`.

Types: `CheckboxFieldDirection`, `CheckboxFieldProps`, `CheckboxFieldSize`.

## Props

### CheckboxField

A `Checkbox` with its label and an optional description. The whole row is a native `<label>`: pressing the text toggles the box. The `ref` and every other prop (`checked`, `onCheckedChange`, `indeterminate`, `name`, `value`, `required`, `disabled`, `aria-*`…) go to the `Checkbox`; `className` and `style` go to the row.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `ReactNode` |  | The name of the option, shown next to the box. It is the checkbox's accessible name. |
| `checked` | `boolean` |  | Controlled state. Pair it with `onCheckedChange`. |
| `className` | `string` |  | Classes for the row (the `<label>` around box and text). Every other attribute goes to the `<input>`. |
| `defaultChecked` | `boolean` |  | Initial state when uncontrolled. A form reset goes back to it. |
| `description` | `ReactNode` |  | Quieter text under the label. Read after the checkbox as its description, not as part of its name. |
| `direction` | `"left" \| "right"` | `left` | Side the box sits on: `left` puts it before the text, `right` after it, at the end of the row. It follows the writing direction in RTL. |
| `disabled` | `boolean` | `false` | Prevents interaction and leaves the value out of the submitted form. |
| `indeterminate` | `boolean` |  | Shows the mixed state (a dash), for a parent whose children are only partly checked. It is exposed as `aria-checked="mixed"` and wins over `checked` visually; the value submitted with a form is still `checked`. The prop is the source of truth: switch it off yourself in `onCheckedChange`. |
| `onCheckedChange` | `((checked: boolean) => void)` |  | Called with the new state when the user toggles the checkbox. |
| `size` | `"sm" \| "md"` | `md` | Size of the box, of the texts and of the gap between them. |
| `style` | `CSSProperties` |  | Inline styles for the row. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-checkboxfield--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-checkboxfield--sizes): sm: Checkbox sm (20px frame), Para label, Caption 2 description, 8px gap. md: Checkbox md (24px frame), Body 2 label, Para description, 12px gap.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=molecules-checkboxfield--disabled): The box is disabled and the label and description are dimmed with it.
- [Long text](https://atomize-react-explorer.vercel.app/?path=molecules-checkboxfield--long-text): The texts wrap; the box stays on the first line.
- [Full width](https://atomize-react-explorer.vercel.app/?path=molecules-checkboxfield--full-width): With a width and direction="right" the boxes of a list line up on the far edge.
- [Select all](https://atomize-react-explorer.vercel.app/?path=molecules-checkboxfield--select-all): A parent field is indeterminate while only some of its children are checked.
- [In a form](https://atomize-react-explorer.vercel.app/?path=molecules-checkboxfield--in-a-form): Native participation: name and value are submitted, required is validated, reset works.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/CheckboxField/CheckboxField.stories.tsx
