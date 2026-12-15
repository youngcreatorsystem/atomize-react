# Checkbox

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox)

A box that is checked, unchecked or indeterminate, in three sizes. The bare control, without a label of its own.

## When and how

- Use a checkbox for an option that is on or off on its own, or for picking any number of items from a list. For one choice among several use Radio; for a setting that applies at once use Toggle.
- It always needs a name: wrap it in a <label>, point a <label htmlFor> at its id, or pass aria-label / aria-labelledby. CheckboxField adds the label and description for you.
- Indeterminate is for a parent whose children are only partly checked. It is a display state you control: the value submitted with a form is still checked or unchecked.
- It is a native <input type="checkbox">: name, value, required, form reset and react-hook-form style registration work as in plain HTML. The ref and native attributes go to the input, className to the box.

## Import

```tsx
import { Checkbox } from '@youngcreatorsystem/atomize-react';
```

Also exported: `checkboxSizes`.

Types: `CheckboxProps`, `CheckboxSize`.

## Props

### Checkbox

A box that is checked, unchecked or, for a parent of partly checked items, indeterminate. It has no label of its own: name it with a `<label>`, `aria-label` or `aria-labelledby`. The `ref` and every native attribute (`id`, `name`, `value`, `required`, `aria-*`…) go to the `<input type="checkbox">`; `className` and `style` go to the element that draws the box.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` |  | Controlled state. Pair it with `onCheckedChange`. |
| `className` | `string` |  | Classes for the visible box. Every other attribute goes to the `<input>`. |
| `defaultChecked` | `boolean` |  | Initial state when uncontrolled. A form reset goes back to it. |
| `disabled` | `boolean` |  | Prevents interaction and leaves the value out of the submitted form. |
| `indeterminate` | `boolean` | `false` | Shows the mixed state (a dash), for a parent whose children are only partly checked. It is exposed as `aria-checked="mixed"` and wins over `checked` visually; the value submitted with a form is still `checked`. The prop is the source of truth: switch it off yourself in `onCheckedChange`. |
| `onCheckedChange` | `((checked: boolean) => void)` |  | Called with the new state when the user toggles the checkbox. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Side of the box and of the mark inside it. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox--playground): Every prop, editable from the Controls panel.
- [Unchecked](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox--unchecked): The resting state. Hovering tints the outline with the brand colour.
- [Checked](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox--checked): Filled with the brand colour, with a check mark.
- [Indeterminate](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox--indeterminate): A dash on a tinted fill: some, but not all, of the items it stands for are checked.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox--sizes): sm 18px box in a 20px frame, md 20px in 24px, lg 24px in 28px. The target is never under 24px.
- [With a label](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox--with-a-label): A wrapping <label> names the checkbox and makes the text clickable.
- [Select all](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox--select-all): A controlled parent: indeterminate while only some of its children are checked.
- [In a form](https://atomize-react-explorer.vercel.app/?path=atoms-checkbox--in-a-form): Required validation, submitted name and value, and reset, all handled by the browser.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Checkbox/Checkbox.stories.tsx
