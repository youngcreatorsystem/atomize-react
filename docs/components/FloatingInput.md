# FloatingInput

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput)

A single-line text field with its label inside the box: the label rests in place of the value and floats above it on focus or when filled. Two sizes and two surfaces, with optional icons, image, secondary text and an inner button.

## When and how

- Use it where a label above the field would cost too much room: sign-in cards, compact panels, hero forms. In long forms prefer Input with an InputLabel, which is easier to scan.
- The label is required and is a real <label> tied to the input, so the field needs no other name. Keep it short: it is cut with an ellipsis when it does not fit.
- A placeholder only shows once the label has floated, that is while the field has focus and is empty. Do not rely on it for instructions; use a HintLabel linked with aria-describedby.
- Every native attribute and the ref go to the <input>; className goes to the box. Set invalid when the value is wrong: Figma draws a danger state only, there is no success state.
- Figma marks focus with a darker fill alone, without a focus ring.

## Import

```tsx
import { FloatingInput, FloatingTextarea } from '@youngcreatorsystem/atomize-react';
```

Also exported: `floatingInputSizes`, `floatingInputSurfaces`, `floatingTextareaSizes`, `floatingTextareaSurfaces`.

Types: `FloatingInputProps`, `FloatingInputSize`, `FloatingInputSurface`, `FloatingTextareaProps`, `FloatingTextareaSize`, `FloatingTextareaSurface`.

## Props

### FloatingInput

A single-line text field with its label inside the box: the label rests in place of the value and floats above it on focus or when filled. Two sizes, two surfaces, with optional icons, image, secondary text and an inner button. The ref and every native attribute go to the `<input>`; `className` goes to the box.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `ReactNode` |  | The name of the field, shown inside the box: it rests in place of the value and floats above it when the field has focus or a value. It is a real `<label>` tied to the input. |
| `button` | `ReactNode` |  | Action inside the box, at the end (Figma "default_with_button"). Pass a `Button`: it becomes `tertiary`, as tall as the field allows and fully rounded, unless it sets `variant` or `size` itself. Disable it yourself when the field is disabled. |
| `htmlSize` | `number` |  | The native `size` attribute: the width of the control in characters. |
| `imageSrc` | `string` |  | URL of a round image shown before the text (avatar, token logo…). Decorative. |
| `invalid` | `boolean` | `false` | Marks the value as invalid: sets `aria-invalid` and paints the danger state. Say what is wrong in a `HintLabel` linked with `aria-describedby`. |
| `labelSupportText` | `ReactNode` |  | Quieter text shown after the label, e.g. "(optional)". Part of the label's accessible name. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized by the input; pass an `Icon*` component. |
| `onValueChange` | `((value: string) => void)` |  | Called with the new value on every change. `onChange` still receives the native event. |
| `rightIcon` | `ReactNode` |  | Icon after the text. Sized by the input; pass an `Icon*` component. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the value, e.g. a unit or a currency. Not part of the value. |
| `size` | `"md" \| "lg"` | `md` | Height, icon size and type scale. |
| `surface` | `"default" \| "dark"` | `default` | The surface the field sits on. `dark` is the fill Figma draws for a field placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel. |

### FloatingTextarea

A multi-line text field with its label inside the box (Figma "Input_cell_special", Type=textarea). It starts at the minimum height of its size and grows with the text where the browser supports `field-sizing`. The ref and every native attribute go to the `<textarea>`; `className` goes to the box.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` (required) | `ReactNode` |  | The name of the field, shown inside the box: it rests on the first line and floats above the text when the field has focus or a value. It is a real `<label>` tied to the textarea. |
| `invalid` | `boolean` | `false` | Marks the value as invalid: sets `aria-invalid` and paints the danger state. Say what is wrong in a `HintLabel` linked with `aria-describedby`. |
| `onValueChange` | `((value: string) => void)` |  | Called with the new value on every change. `onChange` still receives the native event. |
| `size` | `"md" \| "lg"` | `md` | Minimum height, paddings, radius and type scale. |
| `surface` | `"default" \| "dark"` | `default` | The surface the field sits on. `dark` is the fill Figma draws for a field placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput--playground): Every prop, editable from the Controls panel.
- [Default](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput--default): Figma Type=default. Resting: the label sits in place of the value. Focused or filled: it floats above it.
- [With button](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput--with-button): Figma Type=default_with_button: a Button inside the pill, fitted to the field (tertiary, same size name, fully rounded).
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput--sizes): md 56px and lg 64px. Type scale, icons and image follow.
- [States](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput--states): Empty, filled, invalid, disabled and read-only. Hover and focus come from the browser: force them from the State menu.
- [Dark surface](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput--dark-surface): surface="dark" is the fill for a field that sits on a darker surface (Figma "*_dark" states).
- [Icons, image and secondary text](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput--icons-image-and-secondary-text): The optional parts around the label and the value. The secondary text belongs to the value, so it shows once the label has floated.
- [With hint](https://atomize-react-explorer.vercel.app/?path=atoms-floatinginput--with-hint): A HintLabel linked with aria-describedby. Under a pill Figma insets the hint by 12px on each side.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/FloatingInput/FloatingInput.stories.tsx
