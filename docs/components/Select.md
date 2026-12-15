# Select

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-select)

A field that picks one option from a list: the kit’s dropdown box as the trigger, with optional label and hint, and a list of ListItem rows on the Menu surface.

## When and how

- Use it to pick exactly one value out of a handful or more. For a list of actions use Menu; for two or three options that fit on screen, radios.
- Give it a name: the label prop, or aria-label / aria-labelledby when there is no visible label. The label is a native <label> tied to the trigger, and the list of options takes the same name.
- Options are Select.Item elements with a value. Their children are the name of the option, which is also what the trigger shows once it is selected; icons, descriptions and tags of the row stay in the list.
- value and onValueChange control it; defaultValue leaves the state to the component. With a name it takes part in native forms through a hidden <select>: submission, required and reset work as usual.
- The ref and every other attribute go to the trigger, a button with role="combobox"; className and style go to the column of label, trigger and hint.
- error replaces the hint, paints the danger state and marks the select invalid. invalid paints the state alone, when the message lives elsewhere.
- It opens under the trigger and flips when there is no room; side, align and the offsets move it. Enter, Space and the arrow keys open it, typing jumps to an option, Escape closes it.

## Import

```tsx
import { Select, SelectItem } from '@youngcreatorsystem/atomize-react';
```

Also exported: `selectAligns`, `selectSides`, `selectSizes`, `selectVariants`.

Types: `SelectAlign`, `SelectItemProps`, `SelectProps`, `SelectSide`, `SelectSize`, `SelectVariant`.

## Props

### Select

A field that picks one option from a list, with `Select.Item` options. Radix Select gives it the keyboard, typeahead, focus management and a hidden native `<select>` for forms; the trigger is the kit's input box and the options are `ListItem`s on the `Menu` surface. The `ref` and every other attribute (`id`, `aria-*`, `onFocus`…) go to the trigger, a `<button role="combobox">`; `className` and `style` go to the column that holds label, trigger and hint.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"center" \| "start" \| "end"` |  | How the list lines up with the trigger along that side. |
| `alignOffset` | `number` |  | Shift from the `start` or `end` alignment, in pixels. |
| `autoComplete` | `string` |  | Hint for the browser's autofill, as on a native `<select>`. |
| `avoidCollisions` | `boolean` |  | Flips the side and shifts the list to keep it inside the viewport. |
| `children` | `ReactNode` |  | The options: `Select.Item` elements. |
| `className` | `string` |  | Classes for the select (the column of label, trigger and hint). Every other attribute goes to the trigger. |
| `collisionPadding` | `number \| Partial<Record<"left" \| "right" \| "top" \| "bottom", number>>` |  | Distance to keep from the edges of the viewport when avoiding collisions, in pixels. |
| `container` | `Element \| DocumentFragment \| null` |  | Element the list is portalled into. Defaults to `document.body`. |
| `defaultOpen` | `boolean` |  | Whether the list starts open, when uncontrolled. |
| `defaultValue` | `string` |  | The value selected at first, when uncontrolled. |
| `dir` | `"ltr" \| "rtl"` |  | Reading direction, for the placement and the keyboard. Inherited from Radix's `Direction.Provider` when not set. |
| `disabled` | `boolean` | `false` | Prevents interaction and paints the disabled state, label and hint included. |
| `error` | `ReactNode` |  | What is wrong with the value. It takes the place of the hint, paints the select in the danger state, marks it invalid and is announced by screen readers when it appears. |
| `form` | `string` |  | `id` of the form the select belongs to, when it is not inside it. |
| `fullWidth` | `boolean` | `false` | Stretches the select to the width of its container. By default it is as wide as its content. |
| `hint` | `ReactNode` |  | Helper text under the select. It is read with the select, as its description. |
| `hintIcon` | `ReactNode` |  | Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. |
| `hintSize` | `"sm" \| "md" \| "lg"` | `md` | Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md`. |
| `hintSupportText` | `ReactNode` |  | Quieter text after the hint or the error. |
| `imageSrc` | `string` |  | URL of a round image shown before the value (token logo, avatar…). Decorative. |
| `invalid` | `boolean` | `false` | Marks the value as invalid: sets `aria-invalid` and paints the danger state. Passing an `error` does it too, and says what is wrong. |
| `label` | `ReactNode` |  | The name of the select, shown above it in a native `<label>` tied to the trigger. Without one, name the select with `aria-label` or `aria-labelledby`. |
| `labelIcon` | `ReactNode` |  | Icon after the label text. Sized by the label; pass an `Icon*` component. |
| `labelSize` | `"sm" \| "md" \| "lg"` | `md` | Type scale of the label: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md`. |
| `labelSupportText` | `ReactNode` |  | Quieter text after the label, e.g. "(optional)". Part of the accessible name. |
| `leftIcon` | `ReactNode` |  | Icon before the value. Sized by the select; pass an `Icon*` component. |
| `name` | `string` |  | Name the value is submitted under in a native form. |
| `onOpenChange` | `((open: boolean) => void)` |  | Called when the list opens or closes. |
| `onValueChange` | `((value: string) => void)` |  | Called with the value of the option the user picks. |
| `open` | `boolean` |  | Whether the list is open, when controlled. Pair it with `onOpenChange`. |
| `placeholder` | `ReactNode` |  | Text shown while no option is selected (Figma "Select option"). |
| `required` | `boolean` |  | Makes a value mandatory when the form is submitted. |
| `rightIcon` | `ReactNode` | `<IconChevronDown />` | Icon after the value. Defaults to a chevron; pass `null` to remove it. Decorative. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the value, e.g. a unit. Not part of the value. |
| `side` | `"left" \| "right" \| "top" \| "bottom"` |  | Side of the trigger the list opens on. It flips when there is no room. |
| `sideOffset` | `number` |  | Distance between the trigger and the list, in pixels. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Height, paddings, radius, icon size and type scale of the trigger: the sizes of `Input`. |
| `style` | `CSSProperties` |  | Inline styles for the select. |
| `value` | `string` |  | The selected value, when controlled. Pair it with `onValueChange`. |
| `variant` | `"default" \| "primary-light" \| "dark" \| "focus"` | `default` | Look of the trigger at rest (Figma "State"): `default`; `dark` ("default_dark") on a darker surface; `focus`, the quieter look Figma uses in the pagination and in the browser window; `primary-light` ("primary_light"), tinted with the primary colour. |

### SelectItem

An option of the select, drawn as a `ListItem`: icon or image, name, description, trailing text, icons and tags. Its `children` are the name, which is also what the trigger shows once the option is selected.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` (required) | `string` |  | The value this option selects, submitted with the form. Must not be an empty string. |
| `children` | `ReactNode` |  | The name of the option: shown in the row and, once selected, in the trigger. |
| `description` | `ReactNode` |  | Second line under the primary text. It wraps when it does not fit. |
| `descriptionIcon` | `ReactNode` |  | Icon before the description. Sized by the row; pass an `Icon*` component. |
| `disabled` | `boolean` | `false` | Skips the option with the keyboard and the pointer, and paints it as unavailable. |
| `imageSrc` | `string` |  | URL of a round image shown before the text (Figma "Lead_item"). Decorative. |
| `lead` | `ReactNode` |  | Any other mark in the place of the image, e.g. an `Avatar`, a `Token`, a `Wallet` or a `Logo`. `Token`, `Network` and `Wallet` are sized by the row. |
| `leadSize` | `"sm" \| "md" \| "lg"` |  | Size of the image and of the marks in `lead` (Figma "Lead_item_sm", "Lead_item_md", "Lead_item_lg"). The three steps scale with the row. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized and coloured by the row; pass an `Icon*` component. |
| `right` | `ReactNode` |  | Other content at the end of the row, after the icons: a `Tag`, a `Status`. An option is one control: nothing interactive goes inside it. |
| `rightIcon` | `ReactNode` |  | Icon, or icons, at the end of the row (Figma "Right_icon_1…3"). Sized and coloured by the row; pass `Icon*` components, in a fragment when more than one. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the primary text, on the same line. |
| `textValue` | `string` |  | Text used for typeahead, when it should differ from the name of the option. |
| `trailDescription` | `ReactNode` |  | Second line of the trailing group. |
| `trailDescriptionIcon` | `ReactNode` |  | Icon before the trailing description. Sized by the row; pass an `Icon*` component. |
| `trailPrimaryText` | `ReactNode` |  | Primary text of the group aligned to the end of the row, e.g. an amount. |
| `trailSecondaryText` | `ReactNode` |  | Quieter text shown after the trailing primary text, on the same line. |
| `variant` | `"list" \| "menu"` |  | `menu` is the look Figma's Dropmenu gives the rows it holds, in a menu, a select or a panel of links: 8px above and below whatever the size, and rounded corners. `Menu` and `Select` set it on their items. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-select--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-select--sizes): The five sizes of Input: 24, 32, 40, 48 and 56px tall. Figma draws md in the Dropdown and swaps in sm and xs in the pagination and in table cells.
- [States](https://atomize-react-explorer.vercel.app/?path=molecules-select--states): Figma State=danger and State=disabled. Hover, keyboard focus (State=active) and pressed are live: try them on the first one.
- [Label and hint](https://atomize-react-explorer.vercel.app/?path=molecules-select--label-and-hint): Figma Input_label and Input_hint: both optional. The label names the select, the hint describes it, an error takes the place of the hint.
- [Width](https://atomize-react-explorer.vercel.app/?path=molecules-select--width): Figma Auto_layout: by default the select is as wide as its content, with fullWidth it fills its container.
- [Rich options](https://atomize-react-explorer.vercel.app/?path=molecules-select--rich-options): Options are ListItem rows: marks, descriptions, trailing text and tags. The trigger shows only the name of the selected one.
- [Long list](https://atomize-react-explorer.vercel.app/?path=molecules-select--long-list): The list never grows past the room around the trigger: the options scroll, with the Scroller scrollbar, and typing jumps to an option.
- [Placement](https://atomize-react-explorer.vercel.app/?path=molecules-select--placement): Figma does not draw the open select. It opens under the trigger, aligned to its start, and flips when there is no room; side, align and sideOffset change that.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=molecules-select--controlled): value and onValueChange: the state lives outside and can be set from anywhere.
- [In a form](https://atomize-react-explorer.vercel.app/?path=molecules-select--in-a-form): With a name the value is submitted with the form; required blocks the submission while it is empty and reset brings back the initial value.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Select/Select.stories.tsx
