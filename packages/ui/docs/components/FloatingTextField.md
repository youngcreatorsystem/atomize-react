# FloatingTextField

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield)

A single-line text field with its label inside the box: a FloatingInput with a hint or an error below, wired together.

## When and how

- Use it where a label above the field would cost too much room: sign-in cards, compact panels, hero forms. In long forms prefer TextField, which is easier to scan.
- It is the FloatingInput atom plus the wiring it needs: the hint and the error are tied to the control as its description, and the ids are generated for you. The label is required and lives inside the box.
- Validation is yours: pass error with what is wrong and how to fix it. It takes the place of the hint, paints the danger state, sets aria-invalid and is announced when it appears.
- Every prop of FloatingInput works here (label, labelSupportText, size, surface, icons, secondary text, button, value / defaultValue / onValueChange and the native attributes) and goes to the <input>, with the ref. className and style go to the field, which fills the width of its container.
- The hint starts 12px in, as Figma draws it, so its text clears the round end of the box. Figma draws no textarea version of this field.

## Import

```tsx
import { FloatingTextField } from '@youngcreatorsystem/atomize-react';
```

Also exported: `floatingTextFieldSizes`, `floatingTextFieldSurfaces`.

Types: `FloatingTextFieldProps`, `FloatingTextFieldSize`, `FloatingTextFieldSurface`.

## Props

### FloatingTextField

A single-line text field with its label inside the box: a `FloatingInput` with a hint or an error below, wired together. The hint and the error are the input's description, and an `error` makes it invalid. The `ref` and every other prop (`label`, `labelSupportText`, `value`, `onValueChange`, `size`, `surface`, `leftIcon`, `button`, `name`, `required`, `disabled`, `aria-*`…) go to the `FloatingInput`; `className` and `style` go to the field.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `ReactNode` |  | The name of the field, shown inside the box: it rests in place of the value and floats above it when the field has focus or a value. It is a real `<label>` tied to the input. |
| `button` | `ReactNode` |  | Action inside the box, at the end (Figma "default_with_button"). Pass a `Button`: it becomes `tertiary`, as tall as the field allows and fully rounded, unless it sets `variant` or `size` itself. Disable it yourself when the field is disabled. |
| `className` | `string` |  | Classes for the field (the column of input and hint). Every other attribute goes to the `<input>`. |
| `error` | `ReactNode` |  | What is wrong with the value. It takes the place of the hint, paints the field in the danger state, marks it invalid and is announced by screen readers when it appears. |
| `hint` | `ReactNode` |  | Helper text under the field. It is read with the field, as its description. |
| `hintIcon` | `ReactNode` |  | Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. |
| `hintSize` | `"sm" \| "md" \| "lg"` |  | Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma always draws `md`. |
| `hintSupportText` | `ReactNode` |  | Quieter text after the hint or the error, e.g. a character count. |
| `htmlSize` | `number` |  | The native `size` attribute: the width of the control in characters. |
| `imageSrc` | `string` |  | URL of a round image shown before the text (avatar, token logo…). Decorative. |
| `invalid` | `boolean` | `false` | Marks the value as invalid: sets `aria-invalid` and paints the danger state. Say what is wrong in a `HintLabel` linked with `aria-describedby`. |
| `labelSupportText` | `ReactNode` |  | Quieter text shown after the label, e.g. "(optional)". Part of the label's accessible name. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized by the input; pass an `Icon*` component. |
| `onValueChange` | `((value: string) => void)` |  | Called with the new value on every change. `onChange` still receives the native event. |
| `rightIcon` | `ReactNode` |  | Icon after the text. Sized by the input; pass an `Icon*` component. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the value, e.g. a unit or a currency. Not part of the value. |
| `size` | `"md" \| "lg"` |  | Height, icon size and type scale. |
| `style` | `CSSProperties` |  | Inline styles for the field. |
| `surface` | `"default" \| "dark"` |  | The surface the field sits on. `dark` is the fill Figma draws for a field placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--playground): Every prop, editable from the Controls panel.
- [Default](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--default): Figma State=default: the label rests inside the empty box, with the hint below. Hover and focus (Figma "hover" and "active") come from the browser: force them from the State menu.
- [Filled](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--filled): Figma State=filled: the label floats above the value.
- [Dark surface](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--dark-surface): Figma State=default_dark and filled_dark: surface="dark" keeps the contrast of a field placed on a darker surface.
- [Danger](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--danger): Figma State=danger: error takes the place of the hint, the box takes the danger fill and the input is marked invalid.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--disabled): Figma State=disabled: the input is disabled and the hint is dimmed with it.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--sizes): The two sizes of FloatingInput. Figma draws the field at md only; the hint stays md unless hintSize says otherwise.
- [Hint options](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--hint-options): The hint is optional (Figma Input_hint) and takes the support text and icon of HintLabel.
- [Input slots](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--input-slots): Icons, secondary text and the inner button of FloatingInput pass straight through.
- [Sign in](https://atomize-react-explorer.vercel.app/?path=molecules-floatingtextfield--sign-in): Two controlled fields validated on submit. Each error replaces the hint and is announced when it appears.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/FloatingTextField/FloatingTextField.stories.tsx
