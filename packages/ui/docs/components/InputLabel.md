# InputLabel

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-inputlabel)

The label above a field: a native label tied to its control, with optional support text and icon. Three sizes.

## When and how

- Every field needs a label. Pass the id of the field to htmlFor: the label then names the field for assistive technology and clicking it focuses the field.
- Use the support text for what qualifies the name, such as "(optional)" or a unit. It is read as part of the label.
- The icon is decorative. For help that opens on demand, put a separate button next to the label instead of inside it.
- Set disabled together with the disabled attribute of the field; on its own it only changes the colour.

## Import

```tsx
import { InputLabel } from '@youngcreatorsystem/atomize-react';
```

Also exported: `inputLabelSizes`.

Types: `InputLabelProps`, `InputLabelSize`.

## Props

### InputLabel

The label above a field: a native `<label>` tied to its control with `htmlFor`, with optional support text and icon. Three sizes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The name of the field. |
| `disabled` | `boolean` | `false` | Paints the label as unavailable, for the label of a disabled field. Visual only: the field itself carries the `disabled` attribute. |
| `htmlFor` | `string` |  | `id` of the field this label names. Clicking the label focuses that field. |
| `icon` | `ReactNode` |  | Icon after the text. Sized by the label; pass an `Icon*` component. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Type scale: `sm` Caption 2, `md` Para, `lg` Body 2. Pick the one that matches the field. |
| `supportText` | `ReactNode` |  | Quieter text shown after the name, e.g. "(optional)" or a unit. Part of the label's accessible name. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-inputlabel--playground): Every prop, editable from the Controls panel.
- [Parts](https://atomize-react-explorer.vercel.app/?path=atoms-inputlabel--parts): Text alone, with support text, with an icon, with both.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=atoms-inputlabel--disabled): The label of a disabled field. The field carries the disabled attribute.
- [With a field](https://atomize-react-explorer.vercel.app/?path=atoms-inputlabel--with-a-field): htmlFor ties the label to the control: click the label to focus it.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/InputLabel/InputLabel.stories.tsx
