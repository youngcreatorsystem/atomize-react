# TextareaField

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield)

A multi-line text field: a Textarea with its label above and a hint or an error below, wired together.

## When and how

- Use it for free text that can run over a line: messages, notes, descriptions. For a single line use TextField.
- It is the Textarea atom plus the wiring it needs: the label is tied to the control, the hint and the error are its description, and the ids are generated for you. Without a visible label, leave label out and pass aria-label.
- Validation is yours: pass error with what is wrong and how to fix it. It takes the place of the hint, paints the danger state, sets aria-invalid and is announced when it appears.
- Every prop of Textarea works here (size, surface, rows, value / defaultValue / onValueChange and the native attributes) and goes to the <textarea>, with the ref. className and style go to the field, which fills the width of its container.
- Figma draws Input_field around the single-line cell only; this is the same frame around the textarea cell, with the md label and hint.

## Import

```tsx
import { TextareaField } from '@youngcreatorsystem/atomize-react';
```

Also exported: `textareaFieldSizes`, `textareaFieldSurfaces`.

Types: `TextareaFieldProps`, `TextareaFieldSize`, `TextareaFieldSurface`.

## Props

### TextareaField

A multi-line text field: a `Textarea` with its label above and a hint or an error below, wired together. The label is tied to the textarea, the hint and the error are its description, and an `error` makes it invalid. The `ref` and every other prop (`value`, `onValueChange`, `size`, `surface`, `rows`, `name`, `required`, `disabled`, `aria-*`…) go to the `Textarea`; `className` and `style` go to the field.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `className` | `string` |  | Classes for the field (the column of label, textarea and hint). Every other attribute goes to the `<textarea>`. |
| `error` | `ReactNode` |  | What is wrong with the value. It takes the place of the hint, paints the field in the danger state, marks it invalid and is announced by screen readers when it appears. |
| `hint` | `ReactNode` |  | Helper text under the field. It is read with the field, as its description. |
| `hintIcon` | `ReactNode` |  | Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. |
| `hintSize` | `"sm" \| "md" \| "lg"` |  | Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma always draws `md`. |
| `hintSupportText` | `ReactNode` |  | Quieter text after the hint or the error, e.g. a character count. |
| `invalid` | `boolean` | `false` | Marks the value as invalid: sets `aria-invalid` and paints the danger state. Say what is wrong in a `HintLabel` linked with `aria-describedby`. |
| `label` | `ReactNode` |  | The name of the field, shown above it in a native `<label>` tied to the control. Without one, name the control with `aria-label`. |
| `labelIcon` | `ReactNode` |  | Icon after the label text. Sized by the label; pass an `Icon*` component. |
| `labelSize` | `"sm" \| "md" \| "lg"` |  | Type scale of the label: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md` next to a control of any size; the large code field uses `lg`. |
| `labelSupportText` | `ReactNode` |  | Quieter text after the label, e.g. "(optional)" or a unit. Part of the accessible name. |
| `onValueChange` | `((value: string) => void)` |  | Called with the new value on every change. `onChange` still receives the native event. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` |  | Minimum height, paddings, radius and type scale. |
| `style` | `CSSProperties` |  | Inline styles for the field. |
| `surface` | `"default" \| "dark"` |  | The surface the field sits on. `dark` is the fill Figma draws for a field placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield--playground): Every prop, editable from the Controls panel.
- [Default](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield--default): Label, empty textarea with a placeholder, hint. Hover and focus come from the browser: force them from the State menu.
- [Filled](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield--filled): The value takes the stronger text colour, and the box grows with the text.
- [Dark surface](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield--dark-surface): surface="dark" keeps the contrast of a field placed on a darker surface.
- [Danger](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield--danger): error takes the place of the hint, the textarea shows the danger ring and is marked invalid.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield--disabled): The textarea is disabled, and label and hint are dimmed with it.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield--sizes): The five sizes of Textarea. Label and hint stay md, as Figma draws them, unless labelSize and hintSize say otherwise.
- [Character count](https://atomize-react-explorer.vercel.app/?path=molecules-textareafield--character-count): hintSupportText holds a counter; the error replaces the hint, and the counter stays, once the text is too long.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/TextareaField/TextareaField.stories.tsx
