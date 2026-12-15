# HintLabel

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-hintlabel)

Helper or error text under a field, with optional icon and support text. Three sizes, two tones.

## When and how

- Give the hint an id and pass it to the aria-describedby of the field: the message is then read together with the field.
- Use the danger tone for the error of an invalid field and say how to fix it. It has role="alert", so it is read out as soon as it is rendered; pass another role to change that.
- Keep it to one short sentence. Longer explanations belong in the page, not under the field.
- Figma draws no success tone for hints, so there is none.

## Import

```tsx
import { HintLabel } from '@youngcreatorsystem/atomize-react';
```

Also exported: `hintLabelSizes`, `hintLabelTones`.

Types: `HintLabelProps`, `HintLabelSize`, `HintLabelTone`.

## Props

### HintLabel

Helper or error text under a field, with optional icon and support text. Give it an `id` and reference it from the field with `aria-describedby`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The message. |
| `disabled` | `boolean` | `false` | Paints the hint as unavailable, for the hint of a disabled field. Visual only. |
| `icon` | `ReactNode` |  | Icon before the text. Sized by the hint; pass an `Icon*` component. |
| `id` | `string` |  | Link the hint to its field: give it an `id` and pass the same value to the field's `aria-describedby`, so the message is read together with the field. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Type scale: `sm` Caption 2, `md` Para, `lg` Body 2. |
| `supportText` | `ReactNode` |  | Quieter text shown after the message, e.g. a character count. |
| `tone` | `"default" \| "danger"` | `default` | Meaning of the message. `danger` is the error of an invalid field: it is painted in the danger colour and announced by screen readers when it appears. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-hintlabel--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-hintlabel--sizes): sm Caption 2, md Para, lg Body 2. The icon stays 16px.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=atoms-hintlabel--disabled): The hint of a disabled field.
- [With a field](https://atomize-react-explorer.vercel.app/?path=atoms-hintlabel--with-a-field): aria-describedby links the field to the hint, so both are read together.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/HintLabel/HintLabel.stories.tsx
