# Radio

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-radio)

One option of a set where only one can be selected, in two sizes, and the RadioGroup that ties the options together. The bare control, without a label of its own.

## When and how

- Use radios for one choice among a few options that should all stay visible. For options that are independent of each other use Checkbox; for a single on/off setting use Toggle.
- Put the options in a RadioGroup: it owns the value (value / defaultValue / onValueChange) and the name, and is one tab stop where the arrow keys move the selection. Name the group with aria-label or aria-labelledby.
- Each radio needs a name of its own too: wrap it in a <label>, point a <label htmlFor> at its id, or pass aria-label / aria-labelledby. RadioField adds the label and description for you.
- RadioGroup only groups; Figma draws no layout for a set of radios, so arrange the children yourself. Give the group a name whenever it sits in a form: without one a generated name is submitted.
- It is a native <input type="radio">: value, required and form reset work as in plain HTML. The ref and native attributes go to the input, className to the circle.

## Import

```tsx
import { Radio, RadioGroup } from '@youngcreatorsystem/atomize-react';
```

Also exported: `radioSizes`.

Types: `RadioGroupProps`, `RadioProps`, `RadioSize`.

## Props

### Radio

One option of a set where only one can be selected. Put the options in a `RadioGroup`, which owns the value, the `name` and the keyboard behaviour. It has no label of its own: name it with a `<label>`, `aria-label` or `aria-labelledby`. The `ref` and every native attribute (`id`, `aria-*`…) go to the `<input type="radio">`; `className` and `style` go to the element that draws the circle.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` |  | Controlled state of a radio used on its own. A `RadioGroup` sets it for you. |
| `className` | `string` |  | Classes for the visible circle. Every other attribute goes to the `<input>`. |
| `defaultChecked` | `boolean` |  | Initial state of a radio used on its own. A `RadioGroup` sets it for you. |
| `disabled` | `boolean` |  | Prevents interaction. A disabled `RadioGroup` disables every radio in it. |
| `size` | `"sm" \| "md"` |  | Diameter of the circle. Inside a `RadioGroup` it defaults to the group's size. |
| `value` | `string` |  | What the radio stands for. Inside a `RadioGroup` it is required: the radio is selected while the group's value equals it. In a form it is the value submitted under the group's `name`. |

### RadioGroup

Groups `Radio` controls into one choice: it owns the value and the `name`, and is a single tab stop where the arrow keys move the selection. Name the group with `aria-label` or `aria-labelledby`. It only groups: Figma draws no layout for a set of radios, so arrange the children yourself (or through `className`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The `Radio` controls, with their labels and any layout around them. |
| `defaultValue` | `string` |  | Value selected at first when uncontrolled. A form reset goes back to it. |
| `disabled` | `boolean` | `false` | Disables every radio in the group. |
| `name` | `string` |  | Name the selected value is submitted under. It is also what ties the radios together, so one is generated when you leave it out; set it whenever the group sits in a form. |
| `onValueChange` | `((value: string) => void)` |  | Called with the `value` of the radio the user selects. |
| `required` | `boolean` | `false` | A radio must be selected before the form can be submitted. |
| `size` | `"sm" \| "md"` |  | Size of the radios in the group, unless one sets its own. |
| `value` | `string \| null` |  | Controlled value: the `value` of the selected `Radio`, or `null` for none. Pair it with `onValueChange`. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-radio--playground): Every prop of a single radio, editable from the Controls panel.
- [Inactive](https://atomize-react-explorer.vercel.app/?path=atoms-radio--inactive): The resting state. Hovering tints the outline with the brand colour.
- [Active](https://atomize-react-explorer.vercel.app/?path=atoms-radio--active): The selected option: filled with the brand colour, with a dot.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-radio--sizes): sm 18px circle in a 20px frame, md 20px in 24px. The target is never under 24px.
- [Group](https://atomize-react-explorer.vercel.app/?path=atoms-radio--group): RadioGroup makes the radios one choice and one tab stop: Tab reaches the selected radio, the arrow keys move the selection.
- [Group sizes](https://atomize-react-explorer.vercel.app/?path=atoms-radio--group-sizes): The size of the group applies to every radio in it.
- [Disabled group](https://atomize-react-explorer.vercel.app/?path=atoms-radio--disabled-group): A disabled group disables every radio; a single radio can be disabled on its own.
- [Controlled group](https://atomize-react-explorer.vercel.app/?path=atoms-radio--controlled-group): value and onValueChange keep the selection in the parent; null clears it.
- [In a form](https://atomize-react-explorer.vercel.app/?path=atoms-radio--in-a-form): Required validation, the value submitted under the group name, and reset, handled by the browser.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Radio/Radio.stories.tsx
