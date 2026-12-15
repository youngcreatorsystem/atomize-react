# Input

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-input)

A single-line text field: the bare box, without label and hint. Five sizes and two surfaces, with optional icons, image, secondary text and an inner button.

## When and how

- Input is the box alone. It always needs a name: an InputLabel tied with htmlFor and id, or aria-label when there is no visible label. For label, field and hint together use the field components built on top of it.
- Every native attribute (type, name, placeholder, required, autoComplete, readOnly…) and the ref go to the <input>; className goes to the box. Clicking anywhere on the box focuses the field.
- Validation is yours: set invalid when the value is wrong and explain it in a HintLabel linked with aria-describedby. Figma draws a danger state only; there is no success state.
- Use surface="dark" when the field sits on a darker surface, such as a card or a panel, so it keeps its contrast with the background.
- The button slot takes a Button and fits it to the field (tertiary, one size smaller). Disable it yourself when the field is disabled.

## Import

```tsx
import { Input } from '@youngcreatorsystem/atomize-react';
```

Also exported: `inputButtonSizes`, `inputSizes`, `inputSurfaces`.

Types: `InputProps`, `InputSize`, `InputSurface`.

## Props

### Input

A single-line text field: the bare box, without label and hint. Five sizes, two surfaces, with optional icons, image, secondary text and an inner button. The ref and every native attribute go to the `<input>`; `className` goes to the box.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `button` | `ReactNode` |  | Action inside the box, at the end (Figma "default_with_button"). Pass a `Button`: it becomes `tertiary` and one size smaller than the field unless it sets `variant` or `size` itself. Disable it yourself when the field is disabled. |
| `htmlSize` | `number` |  | The native `size` attribute: the width of the control in characters. |
| `imageSrc` | `string` |  | URL of a round image shown before the text (avatar, token logo…). Decorative. |
| `invalid` | `boolean` | `false` | Marks the value as invalid: sets `aria-invalid` and paints the danger state. Say what is wrong in a `HintLabel` linked with `aria-describedby`. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized by the input; pass an `Icon*` component. |
| `onValueChange` | `((value: string) => void)` |  | Called with the new value on every change. `onChange` still receives the native event. |
| `rightIcon` | `ReactNode` |  | Icon after the text. Sized by the input; pass an `Icon*` component. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the value, e.g. a unit or a currency. Not part of the value. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Height, paddings, radius, icon size and type scale. |
| `surface` | `"default" \| "dark"` | `default` | The surface the field sits on. `dark` is the fill Figma draws for a field placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-input--playground): Every prop, editable from the Controls panel.
- [Default](https://atomize-react-explorer.vercel.app/?path=atoms-input--default): Figma Type=default: empty, with a placeholder, and filled.
- [With button](https://atomize-react-explorer.vercel.app/?path=atoms-input--with-button): Figma Type=default_with_button: a Button inside the box, fitted to the field (tertiary, one size smaller).
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-input--sizes): xs 24px, sm 32px, md 40px, lg 48px, xl 56px. Paddings, radius, icons and type scale follow.
- [States](https://atomize-react-explorer.vercel.app/?path=atoms-input--states): Empty, filled, invalid, disabled and read-only. Hover and focus come from the browser: force them from the State menu.
- [Dark surface](https://atomize-react-explorer.vercel.app/?path=atoms-input--dark-surface): surface="dark" is the fill for a field that sits on a darker surface (Figma "*_dark" states).
- [Icons, image and secondary text](https://atomize-react-explorer.vercel.app/?path=atoms-input--icons-image-and-secondary-text): The optional parts around the value. Icons are decorative and sized by the field.
- [Native types](https://atomize-react-explorer.vercel.app/?path=atoms-input--native-types): type, inputMode, autoComplete and the other native attributes go straight to the input.
- [With label and hint](https://atomize-react-explorer.vercel.app/?path=atoms-input--with-label-and-hint): The field named by an InputLabel (htmlFor and id) and described by a HintLabel (aria-describedby).

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Input/Input.stories.tsx
