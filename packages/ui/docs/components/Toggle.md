# Toggle

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-toggle)

A switch for a setting that is on or off, in four sizes. The bare control, without a label of its own.

## When and how

- Use a toggle for a setting that takes effect as soon as it is flipped. For an option that is confirmed with a form use Checkbox; for one choice among several use Radio.
- It always needs a name that says what it controls, not its state: wrap it in a <label>, point a <label htmlFor> at its id, or pass aria-label / aria-labelledby. ToggleField adds the label and description for you.
- The mobile size is the one Figma draws for touch screens. Pick it yourself where it applies: the component does not switch size with the viewport.
- It is a native <input type="checkbox" role="switch">: name, value, required and form reset work as in plain HTML. The ref and native attributes go to the input, className to the switch.

## Import

```tsx
import { Toggle } from '@youngcreatorsystem/atomize-react';
```

Also exported: `toggleSizes`.

Types: `ToggleProps`, `ToggleSize`.

## Props

### Toggle

A switch for a setting that is on or off and applies at once. It has no label of its own: name it with a `<label>`, `aria-label` or `aria-labelledby`. The `ref` and every native attribute (`id`, `name`, `value`, `required`, `aria-*`…) go to the `<input type="checkbox" role="switch">`; `className` and `style` go to the element that draws the switch.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` |  | Controlled state: `true` is on. Pair it with `onCheckedChange`. |
| `className` | `string` |  | Classes for the visible switch. Every other attribute goes to the `<input>`. |
| `defaultChecked` | `boolean` |  | Initial state when uncontrolled. A form reset goes back to it. |
| `disabled` | `boolean` |  | Prevents interaction and leaves the value out of the submitted form. |
| `onCheckedChange` | `((checked: boolean) => void)` |  | Called with the new state when the user flips the switch. |
| `size` | `"sm" \| "md" \| "lg" \| "mobile"` | `md` | Width and height of the switch. `mobile` is the larger one Figma draws for touch screens. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-toggle--playground): Every prop, editable from the Controls panel.
- [Off](https://atomize-react-explorer.vercel.app/?path=atoms-toggle--off): The resting state: a neutral track with the thumb at the start. Disabled, the thumb shows a dash.
- [On](https://atomize-react-explorer.vercel.app/?path=atoms-toggle--on): The track takes the brand colour and the thumb, now at the end, shows a check.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-toggle--sizes): sm 40×28px, md 48×28px, lg 56×32px and mobile 64×40px, frame included.
- [With a label](https://atomize-react-explorer.vercel.app/?path=atoms-toggle--with-a-label): A wrapping <label> names the switch and makes the text clickable.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=atoms-toggle--controlled): checked and onCheckedChange keep the state in the parent.
- [In a form](https://atomize-react-explorer.vercel.app/?path=atoms-toggle--in-a-form): Submitted name and value, and reset, handled by the browser.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Toggle/Toggle.stories.tsx
