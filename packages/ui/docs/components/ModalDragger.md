# ModalDragger

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-modaldragger)

The small pill at the top of a mobile sheet or modal that hints the surface can be dragged.

## When and how

- Centre it at the top edge of a sheet or of a modal header on mobile. One per surface.
- It is only the mark. It is decorative and hidden from assistive tech, it cannot be focused and it drags nothing by itself: the gesture belongs to the sheet, which must also offer a way to close that does not need dragging.
- It has no variants and no states. Its fill is translucent and blurs what is behind it, so it reads on any surface.

## Import

```tsx
import { ModalDragger } from '@youngcreatorsystem/atomize-react';
```

Types: `ModalDraggerProps`.

## Props

### ModalDragger

The small pill at the top of a mobile sheet or modal that hints it can be dragged. It is only the mark: it is decorative, hidden from assistive tech, and does not drag anything by itself.

No props of its own.

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-modaldragger--playground): The component has no props of its own.
- [On a sheet](https://atomize-react-explorer.vercel.app/?path=atoms-modaldragger--on-a-sheet): Centred at the top of a surface, where a mobile sheet shows it.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/ModalDragger/ModalDragger.stories.tsx
