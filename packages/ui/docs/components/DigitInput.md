# DigitInput

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-digitinput)

One cell of a one-time code or PIN: a native input that takes a single character and brings up the numeric keypad. Two sizes and two surfaces.

## When and how

- It is one cell, not the whole code. Moving between cells, pasting a code and the label of the group belong to the field that lays several cells out.
- Give every cell its own accessible name, such as aria-label="Digit 1 of 6", and group the cells under one label.
- It sets inputMode="numeric", pattern="[0-9]*" and maxLength={1}; all three, like every native attribute, can be overridden. Pass autoComplete="one-time-code" on the first cell of a code sent by SMS or email.
- It does not filter what is typed: a character that is not a digit fails native validation through the pattern.

## Import

```tsx
import { DigitInput } from '@youngcreatorsystem/atomize-react';
```

Also exported: `digitInputSizes`, `digitInputSurfaces`.

Types: `DigitInputProps`, `DigitInputSize`, `DigitInputSurface`.

## Props

### DigitInput

One cell of a one-time code or PIN: a native `<input>` that takes a single character and brings up the numeric keypad. It is one field, not the whole code: moving between cells, pasting and the group's label belong to the field that lays several of them out. Give each cell an accessible name (`aria-label="Digit 1 of 6"`).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `invalid` | `boolean` | `false` | Marks the digit as invalid: sets `aria-invalid` and paints the danger state. |
| `onValueChange` | `((value: string) => void)` |  | Called with the new value on every change. `onChange` still receives the native event. |
| `size` | `"md" \| "lg"` | `md` | Height, paddings and type scale: `md` is 60px tall, `lg` 88px. The width is the same. |
| `surface` | `"default" \| "dark"` | `default` | The surface the cell sits on. `dark` is the fill Figma draws for a cell placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-digitinput--playground): Every prop, editable from the Controls panel.
- [States](https://atomize-react-explorer.vercel.app/?path=atoms-digitinput--states): Empty, filled, invalid and disabled. Hover and focus come from the browser: force them from the State menu.
- [Dark surface](https://atomize-react-explorer.vercel.app/?path=atoms-digitinput--dark-surface): surface="dark" is the fill for a cell that sits on a darker surface (Figma "*_dark" states).
- [In a row](https://atomize-react-explorer.vercel.app/?path=atoms-digitinput--in-a-row): Several cells side by side with the 8px gap of Input_field, each with its own name. Only the layout: the code behaviour comes with the field built on top.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/DigitInput/DigitInput.stories.tsx
