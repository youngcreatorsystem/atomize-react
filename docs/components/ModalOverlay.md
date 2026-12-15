# ModalOverlay

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-modaloverlay)

The scrim behind a modal: a layer that dims and blurs the page so the modal stands out.

## When and how

- Render it behind a modal, a sheet or a drawer, once. It is fixed to the viewport and covers all of it.
- It is only the layer. Opening and closing, closing on a press outside, focus trapping and scroll locking belong to the modal: with Radix, pass it as the child of Dialog.Overlay asChild.
- It has no variants and no states. To dim a region instead of the viewport, give it position: absolute inside a positioned container, as the last story does.

## Import

```tsx
import { ModalOverlay } from '@youngcreatorsystem/atomize-react';
```

Types: `ModalOverlayProps`.

## Props

### ModalOverlay

The scrim behind a modal: it dims and blurs the page so the modal stands out. It covers the whole viewport and is only the layer: opening, closing, focus and scroll locking belong to the modal that renders it (for example as the child of a Radix `Dialog.Overlay asChild`).

No props of its own.

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-modaloverlay--playground): The component has no props of its own. It covers the whole canvas.
- [Over a page](https://atomize-react-explorer.vercel.app/?path=atoms-modaloverlay--over-a-page): The overlay fixed to the viewport, over some content.
- [Inside a container](https://atomize-react-explorer.vercel.app/?path=atoms-modaloverlay--inside-a-container): Scoped to a positioned container with position: absolute, next to the same content without it.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/ModalOverlay/ModalOverlay.stories.tsx
