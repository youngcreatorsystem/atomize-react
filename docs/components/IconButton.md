# IconButton

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-iconbutton)

A square button that shows only an icon.

## When and how

- Use it for compact, familiar actions where an icon is enough: close, search, add, settings. When the action is not obvious from the icon alone, use a Button with a label.
- It has no visible text, so aria-label is required and is its only name. Describe the action ("Close dialog"), not the icon ("Cross").
- It shares emphasis levels, sizes and states with Button; pick the same variant you would give a labelled button in that place. Success and danger tones are not drawn for it in Figma.
- For navigation, render a link with asChild: the icon goes inside the anchor.

## Import

```tsx
import { IconButton } from '@youngcreatorsystem/atomize-react';
```

Also exported: `iconButtonSizes`, `iconButtonVariants`.

Types: `IconButtonProps`, `IconButtonSize`, `IconButtonVariant`.

## Props

### IconButton

A square button that shows only an icon. Same emphasis levels, sizes and states as `Button`; the name comes from `aria-label`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` (required) | `string` |  | What the button does. There is no visible text, so this is its only name. |
| `children` (required) | `ReactNode` |  | The icon; pass an `Icon*` component, sized by the button. With `asChild`, the single element to render instead of a `<button>`, wrapping the icon. |
| `asChild` | `boolean` | `false` | Render the single child element instead of a `<button>`, keeping the button's look and props. Use it for links: `<Button asChild><a href="…">…</a></Button>`. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Side of the square, radius and icon size. |
| `variant` | `"flat" \| "primary" \| "primary-light" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "primary-flat"` | `primary` | Visual emphasis (Figma "Type"). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-iconbutton--playground)
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-iconbutton--sizes): The side goes from 24 to 56px, the icon from 16 to 28px.
- [In context](https://atomize-react-explorer.vercel.app/?path=atoms-iconbutton--in-context): Typical uses: a quiet close button, a primary add, a toggle with aria-pressed.
- [As link](https://atomize-react-explorer.vercel.app/?path=atoms-iconbutton--as-link): With asChild the anchor keeps its semantics and gets the button look.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/IconButton/IconButton.stories.tsx
