# OtpField

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield)

A one-time code or PIN: a row of DigitInput cells that behave as one field, with a label above and a hint or an error below.

## When and how

- Use it for short numeric codes the user copies from somewhere else: SMS or e-mail verification, authenticator apps, PINs. It takes digits only.
- The value is one string (value / defaultValue / onValueChange); onComplete fires when the last digit is entered, which is the moment to verify. With name the code is submitted as a single value by a native form.
- Typing moves to the next cell, Backspace goes back and removes, the arrow keys, Home and End move between cells, and a pasted or auto-filled code is spread over the cells. The digits are always packed from the first cell, so the code is a single tab stop that resumes at the first empty cell.
- The cells are a group named by the label; each cell is named by its position ("Digit 2 of 6"). Pass cellLabel to translate that. Without a visible label, pass aria-label.
- Pass error with what is wrong: it takes the place of the hint, paints every cell in the danger state and is announced when it appears.
- The cells share the width of the field equally, as in Figma: give the field the width the code should take. The dash in the middle is decorative; separator={false} removes it.

## Import

```tsx
import { OtpField } from '@youngcreatorsystem/atomize-react';
```

Also exported: `otpFieldSizes`, `otpFieldSurfaces`.

Types: `OtpFieldProps`, `OtpFieldSize`, `OtpFieldSurface`.

## Props

### OtpField

A one-time code or PIN: a row of `DigitInput` cells that behave as one field, with a label above and a hint or an error below. The value is one string of digits. Typing moves to the next cell, Backspace goes back, the arrow keys move between cells, and a pasted or auto-filled code is spread over the cells. The cells are a `role="group"` named by the label; the `ref` and every native attribute go to that group, `className` and `style` to the field.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `autoComplete` | `string` | `one-time-code` | `autocomplete` of the first cell. The default lets browsers and phones offer the code received by SMS or e-mail. |
| `autoFocus` | `boolean` | `false` | Puts focus in the first empty cell when the field mounts. |
| `cellLabel` | `((index: number, length: number) => string)` | `defaultCellLabel` | Accessible name of each cell, from its position (starting at 1) and the number of cells. Replace it to translate it. |
| `className` | `string` |  | Classes for the field (the column of label, code and hint). Every other attribute goes to the group of cells. |
| `defaultValue` | `string` |  | Initial value when uncontrolled. A form reset goes back to it. |
| `disabled` | `boolean` | `false` | Prevents interaction and leaves the code out of the submitted form. |
| `error` | `ReactNode` |  | What is wrong with the value. It takes the place of the hint, paints the field in the danger state, marks it invalid and is announced by screen readers when it appears. |
| `form` | `string` |  | `id` of the form the code belongs to, when the field is not inside it. |
| `hint` | `ReactNode` |  | Helper text under the field. It is read with the field, as its description. |
| `hintIcon` | `ReactNode` |  | Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. |
| `hintSize` | `"sm" \| "md" \| "lg"` |  | Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma always draws `md`. |
| `hintSupportText` | `ReactNode` |  | Quieter text after the hint or the error, e.g. a character count. |
| `invalid` | `boolean` | `false` | Marks the code as invalid and paints the cells in the danger state. An `error` does it for you. |
| `label` | `ReactNode` |  | The name of the field, shown above it in a native `<label>` tied to the control. Without one, name the control with `aria-label`. |
| `labelIcon` | `ReactNode` |  | Icon after the label text. Sized by the label; pass an `Icon*` component. |
| `labelSize` | `"sm" \| "md" \| "lg"` |  | Type scale of the label: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md` next to a control of any size; the large code field uses `lg`. |
| `labelSupportText` | `ReactNode` |  | Quieter text after the label, e.g. "(optional)" or a unit. Part of the accessible name. |
| `length` | `number` | `6` | Number of digits in the code, one cell each. |
| `name` | `string` |  | Name the code is submitted under, as one value, with a native form. |
| `onComplete` | `((value: string) => void)` |  | Called with the whole code when the last missing digit is entered, typed or pasted. |
| `onValueChange` | `((value: string) => void)` |  | Called with the digits entered so far whenever they change. |
| `required` | `boolean` | `false` | Every digit must be entered before the form can be submitted. |
| `separator` | `boolean` | `true` | Shows a dash in the middle of the code, splitting it in two groups. Decorative. |
| `size` | `"md" \| "lg"` | `md` | Height and type scale of the cells: `md` is 60px tall, `lg` 88px. The label follows. |
| `style` | `CSSProperties` |  | Inline styles for the field. |
| `surface` | `"default" \| "dark"` | `default` | The surface the cells sit on. `dark` is the fill Figma draws for a cell placed on a darker surface, e.g. inside a card or a panel. |
| `value` | `string` |  | Controlled value: the digits entered so far, as one string. Pair it with `onValueChange`. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--playground): Every prop, editable from the Controls panel.
- [States](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--states): Empty, partly filled, complete, invalid and disabled. Hover and focus come from the browser: force them from the State menu.
- [Dark surface](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--dark-surface): surface="dark" keeps the contrast of cells placed on a darker surface.
- [Separator](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--separator): Figma "Separator": the dash that splits the code in two. It is shown by default and hidden from assistive technology.
- [Length](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--length): length sets the number of cells; six is what Figma draws. The cells share the width of the field.
- [Label and hint](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--label-and-hint): Both are optional and take the support text of the atoms. Without a label, pass aria-label.
- [Translated](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--translated): cellLabel names each cell for assistive technology; replace it to translate it.
- [Verify on complete](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--verify-on-complete): A controlled code checked in onComplete. A wrong code shows the error, which is announced and clears on the next change.
- [In a form](https://atomize-react-explorer.vercel.app/?path=molecules-otpfield--in-a-form): Native participation: the code is submitted as one value under name, every cell is required, reset clears it.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/OtpField/OtpField.stories.tsx
