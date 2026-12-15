# Button

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-button)

Triggers an action. Eight levels of emphasis, five sizes and three tones, with optional icons, image and secondary text.

## When and how

- Pick the variant by emphasis, not by colour: one primary per section, secondary for the alternatives, quaternary or flat inside dense UI.
- Tones carry meaning. Use success and danger only for confirming and destructive actions; they exist for primary, primary-light, secondary, tertiary and quaternary.
- For navigation render a link with asChild, so the element stays an anchor: <Button asChild><a href="/pricing">Pricing</a></Button>.
- A button with only an icon needs an accessible name: pass aria-label. For square icon-only actions prefer IconButton.

## Import

```tsx
import { Button } from '@youngcreatorsystem/atomize-react';
```

Also exported: `buttonSizes`, `buttonTonedVariants`, `buttonTones`, `buttonVariants`.

Types: `ButtonProps`, `ButtonSize`, `ButtonTone`, `ButtonTonedVariant`, `ButtonVariant`.

## Props

### Button

Triggers an action. Eight levels of emphasis, five sizes and three tones, with optional icons, image and secondary text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Render the single child element instead of a `<button>`, keeping the button's look and props. Use it for links: `<Button asChild><a href="…">…</a></Button>`. |
| `children` | `ReactNode` |  | Primary label. |
| `fullWidth` | `boolean` | `false` | Stretch to the width of the container. |
| `imageSrc` | `string` |  | URL of a round image shown before the label (avatar, token logo…). |
| `leftIcon` | `ReactNode` |  | Icon before the label. Sized by the button; pass an `Icon*` component. |
| `rightIcon` | `ReactNode` |  | Icon after the label. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the label, e.g. a count or a shortcut. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Height, paddings, radius and type scale. |
| `tone` | `"default" \| "success" \| "danger"` | `default` | Semantic colour. `success` and `danger` support a subset of variants. |
| `variant` | `"flat" \| "primary" \| "primary-light" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "primary-flat"` | `primary` | Visual emphasis (Figma "Type"). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-button--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-button--sizes): xs 24px, sm 32px, md 40px, lg 48px, xl 56px. Paddings, radius, icon size and type scale follow.
- [Tones](https://atomize-react-explorer.vercel.app/?path=atoms-button--tones): Success and danger across the variants that support them.
- [Full width](https://atomize-react-explorer.vercel.app/?path=atoms-button--full-width): Stretches to its container; the content stays centred.
- [As link](https://atomize-react-explorer.vercel.app/?path=atoms-button--as-link): asChild keeps the anchor element and its semantics while looking like a button.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Button/Button.stories.tsx
