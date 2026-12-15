# Keyboard

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-keyboard)

The mobile on-screen keyboard, for device mock-ups: letters, numbers, the number pad and the emoji grid, built from KeyboardKey.

## When and how

- Use it at the bottom of a phone screen you are presenting, to show a form or a chat while someone is typing. Pick the variant that matches the field: letters for text, numeric for a PIN or an amount, emoji for a reaction.
- It is a picture of the system keyboard: no key can be pressed or focused, and Figma draws no pressed state. Do not use it to take input; a real field brings up the real keyboard.
- By default it is decorative and hidden from assistive tech. Pass label when the keyboard is the point of the picture: it is then exposed as one image with that name.
- Figma draws it 402px wide, the mobile artboard. It is that wide at most; in a narrower container the whole drawing scales down with it, keeping every proportion.

## Import

```tsx
import { Keyboard } from '@youngcreatorsystem/atomize-react';
```

Also exported: `keyboardVariants`.

Types: `KeyboardProps`, `KeyboardVariant`.

## Props

### Keyboard

The mobile on-screen keyboard, for device mock-ups: letters, numbers, the number pad and the emoji grid. It is a picture of the system keyboard: Figma draws no pressed state and nothing in it can be pressed or focused.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `homeIndicator` | `boolean` | `true` | The bar at the bottom edge that stands for the home gesture (Figma "Home_indicator"). Switch it off when the device frame around the keyboard draws its own. |
| `label` | `string` |  | Accessible name, e.g. `"On-screen keyboard"`. With it the keyboard is exposed as one image; without it the keyboard is decorative and hidden from assistive tech. It is a picture either way: no key can be pressed. |
| `searchPlaceholder` | `ReactNode` | `Search Emoji` | Text of the search field of the `emoji` keyboard. Defaults to "Search Emoji", as in Figma. |
| `secondKey` | `ReactNode` |  | Label of a 44px key after the space bar, e.g. `"@"` (Figma "second_key" of the space bar). The letter and number keyboards only. |
| `suggestions` | `readonly ReactNode[]` |  | The words in the row above the keys (Figma "Keyboard_autocorrection"), in reading order. Defaults to the three Figma writes: "The", "Are", "I’m" on `upper-case` and "the", "are", "I’m" on `lower-case` and `numbers`. The other keyboards have no such row. |
| `thirdKey` | `ReactNode` |  | Label of a second 44px key after the space bar, e.g. `"."` (Figma "third_key" of the space bar). The letter and number keyboards only. |
| `variant` | `"numeric" \| "upper-case" \| "lower-case" \| "numbers" \| "emoji"` | `upper-case` | Which keyboard to draw (Figma "Type"). `upper-case` and `lower-case` are the letters with shift engaged and at rest; `numbers` is the digits and punctuation reached from "123"; `numeric` is the number pad, a digit over its letters; `emoji` is the emoji grid with its search field and categories. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-keyboard--playground): Every prop, editable from the Controls panel.
- [Suggestions](https://atomize-react-explorer.vercel.app/?path=organisms-keyboard--suggestions): The words above the keys are content: pass the ones that fit what is being typed.
- [Email keys](https://atomize-react-explorer.vercel.app/?path=organisms-keyboard--email-keys): The space bar can give room to one or two 44px keys, as the keyboard of an email or a web address field does.
- [Without home indicator](https://atomize-react-explorer.vercel.app/?path=organisms-keyboard--without-home-indicator): For a device frame that draws its own home indicator under the keyboard.
- [In a narrow container](https://atomize-react-explorer.vercel.app/?path=organisms-keyboard--in-a-narrow-container): Never wider than what it is put in: below 402px the drawing scales down as a whole, so keys, gaps and corners keep the proportions of Figma.
- [Labelled](https://atomize-react-explorer.vercel.app/?path=organisms-keyboard--labelled): With a label the keyboard is one image for assistive technology, named by the label.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Keyboard/Keyboard.stories.tsx
