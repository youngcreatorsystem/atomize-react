# TextField

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-textfield)

A single-line text field: an Input with its label above and a hint or an error below, wired together.

## When and how

- Use it for any single-line text a form asks for. It is the Input atom plus the wiring an input needs: the label is tied to the control, the hint and the error are its description, and the ids are generated for you.
- Give every field a label. When the design has no visible one, leave label out and pass aria-label.
- Validation is yours: pass error with what is wrong and how to fix it. It takes the place of the hint, paints the danger state, sets aria-invalid and is announced when it appears. Figma draws no success state.
- Every prop of Input works here (size, surface, icons, secondary text, button, value / defaultValue / onValueChange and the native attributes) and goes to the <input>, with the ref. className and style go to the field, which fills the width of its container.
- Figma draws the label and the hint at md whatever the size of the input. labelSize and hintSize change them when a small or large field needs it.

## Import

```tsx
import { TextField } from '@youngcreatorsystem/atomize-react';
```

Also exported: `textFieldSizes`, `textFieldSurfaces`.

Types: `FieldHintProps`, `FieldLabelProps`, `TextFieldProps`, `TextFieldSize`, `TextFieldSurface`.

## Props

### TextField

A single-line text field: an `Input` with its label above and a hint or an error below, wired together. The label is tied to the input, the hint and the error are its description, and an `error` makes it invalid. The `ref` and every other prop (`value`, `onValueChange`, `size`, `surface`, `leftIcon`, `button`, `name`, `required`, `disabled`, `aria-*`…) go to the `Input`; `className` and `style` go to the field.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `button` | `ReactNode` |  | Action inside the box, at the end (Figma "default_with_button"). Pass a `Button`: it becomes `tertiary` and one size smaller than the field unless it sets `variant` or `size` itself. Disable it yourself when the field is disabled. |
| `className` | `string` |  | Classes for the field (the column of label, input and hint). Every other attribute goes to the `<input>`. |
| `error` | `ReactNode` |  | What is wrong with the value. It takes the place of the hint, paints the field in the danger state, marks it invalid and is announced by screen readers when it appears. |
| `hint` | `ReactNode` |  | Helper text under the field. It is read with the field, as its description. |
| `hintIcon` | `ReactNode` |  | Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. |
| `hintSize` | `"sm" \| "md" \| "lg"` |  | Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma always draws `md`. |
| `hintSupportText` | `ReactNode` |  | Quieter text after the hint or the error, e.g. a character count. |
| `htmlSize` | `number` |  | The native `size` attribute: the width of the control in characters. |
| `imageSrc` | `string` |  | URL of a round image shown before the text (avatar, token logo…). Decorative. |
| `invalid` | `boolean` | `false` | Marks the value as invalid: sets `aria-invalid` and paints the danger state. Say what is wrong in a `HintLabel` linked with `aria-describedby`. |
| `label` | `ReactNode` |  | The name of the field, shown above it in a native `<label>` tied to the control. Without one, name the control with `aria-label`. |
| `labelIcon` | `ReactNode` |  | Icon after the label text. Sized by the label; pass an `Icon*` component. |
| `labelSize` | `"sm" \| "md" \| "lg"` |  | Type scale of the label: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md` next to a control of any size; the large code field uses `lg`. |
| `labelSupportText` | `ReactNode` |  | Quieter text after the label, e.g. "(optional)" or a unit. Part of the accessible name. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized by the input; pass an `Icon*` component. |
| `onValueChange` | `((value: string) => void)` |  | Called with the new value on every change. `onChange` still receives the native event. |
| `rightIcon` | `ReactNode` |  | Icon after the text. Sized by the input; pass an `Icon*` component. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the value, e.g. a unit or a currency. Not part of the value. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` |  | Height, paddings, radius, icon size and type scale. |
| `style` | `CSSProperties` |  | Inline styles for the field. |
| `surface` | `"default" \| "dark"` |  | The surface the field sits on. `dark` is the fill Figma draws for a field placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--playground): Every prop, editable from the Controls panel.
- [All states](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--all-states): Every state of a field side by side. Autofill is not shown: the browser cannot be made to autofill, and the kit draws it the same as Filled.
- [Default](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--default): Figma State=default: label, empty input with a placeholder, hint. Hover and focus (Figma "hover" and "active") come from the browser: force them from the State menu.
- [Filled](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--filled): Figma State=filled: the value takes the stronger text colour.
- [Dark surface](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--dark-surface): Figma State=default_dark and filled_dark: surface="dark" keeps the contrast of a field placed on a darker surface.
- [Danger](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--danger): Figma State=danger: error takes the place of the hint, the input shows the danger ring and is marked invalid.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--disabled): Figma State=disabled: the input is disabled, and label and hint are dimmed with it.
- [Label and hint](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--label-and-hint): Both are optional (Figma Input_label and Input_hint) and take the support text and icon of the atoms.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--sizes): The five sizes of Input. Figma draws the field at md only, so label and hint stay md unless labelSize and hintSize say otherwise.
- [Label and hint sizes](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--label-and-hint-sizes): labelSize and hintSize pick the type scale of the two texts: sm, md or lg.
- [Input slots](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--input-slots): Icons, secondary text and the inner button of Input pass straight through.
- [Validation](https://atomize-react-explorer.vercel.app/?path=molecules-textfield--validation): A controlled field validated on blur and on submit. The error replaces the hint and is announced; the input keeps focus.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/TextField/TextField.stories.tsx
