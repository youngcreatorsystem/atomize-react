# RadioField

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-radiofield)

A Radio with its label and an optional description, in two sizes, with the circle before or after the text. Use it inside a RadioGroup.

## When and how

- Use it for one choice among a few options that should all stay visible, each with a visible label. Put the options in a RadioGroup: it owns the value, the name and the keyboard behaviour, and needs a name of its own (aria-label or aria-labelledby).
- The whole row is a native <label>: pressing the label or the description selects the option. The label is the accessible name; the description is read after it, as a description.
- Inside a RadioGroup the field follows the size of the group and is disabled, texts included, when the group is. RadioGroup draws no layout: arrange the fields yourself.
- direction="right" puts the circle at the end of the row. The row hugs its content: give it a width (className or style) when the circles of a list should line up on the far edge.
- Every prop of Radio works here (value, disabled, and checked / defaultChecked outside a group) and goes to the <input>, with the ref. className and style go to the row.

## Import

```tsx
import { RadioField } from '@youngcreatorsystem/atomize-react';
```

Also exported: `radioFieldDirections`, `radioFieldSizes`.

Types: `RadioFieldDirection`, `RadioFieldProps`, `RadioFieldSize`.

## Props

### RadioField

A `Radio` with its label and an optional description. The whole row is a native `<label>`: pressing the text selects the option. Put the options in a `RadioGroup`, which owns the value, the `name` and the keyboard behaviour. The `ref` and every other prop (`value`, `disabled`, `aria-*`…) go to the `Radio`; `className` and `style` go to the row.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `ReactNode` |  | The name of the option, shown next to the circle. It is the radio's accessible name. |
| `checked` | `boolean` |  | Controlled state of a radio used on its own. A `RadioGroup` sets it for you. |
| `className` | `string` |  | Classes for the row (the `<label>` around circle and text). Every other attribute goes to the `<input>`. |
| `defaultChecked` | `boolean` |  | Initial state of a radio used on its own. A `RadioGroup` sets it for you. |
| `description` | `ReactNode` |  | Quieter text under the label. Read after the radio as its description, not as part of its name. |
| `direction` | `"left" \| "right"` | `left` | Side the circle sits on: `left` puts it before the text, `right` after it, at the end of the row. It follows the writing direction in RTL. |
| `disabled` | `boolean` | `false` | Prevents interaction. A disabled `RadioGroup` disables every radio in it. |
| `size` | `"sm" \| "md"` |  | Size of the circle, of the texts and of the gap between them. Inside a `RadioGroup` it defaults to the group's size. |
| `style` | `CSSProperties` |  | Inline styles for the row. |
| `value` | `string` |  | What the radio stands for. Inside a `RadioGroup` it is required: the radio is selected while the group's value equals it. In a form it is the value submitted under the group's `name`. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-radiofield--playground): Every prop of a single field, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-radiofield--sizes): sm: Radio sm (20px frame), Para label, Caption 2 description, 8px gap. md: Radio md (24px frame), Body 2 label, Para description, 12px gap.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=molecules-radiofield--disabled): A disabled group disables every field and dims its texts; a single option can be disabled on its own.
- [Full width](https://atomize-react-explorer.vercel.app/?path=molecules-radiofield--full-width): With a width and direction="right" the circles of a list line up on the far edge.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=molecules-radiofield--controlled): value and onValueChange on the RadioGroup keep the choice outside the component.
- [In a form](https://atomize-react-explorer.vercel.app/?path=molecules-radiofield--in-a-form): Native participation: the selected value is submitted under the name of the group.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/RadioField/RadioField.stories.tsx
