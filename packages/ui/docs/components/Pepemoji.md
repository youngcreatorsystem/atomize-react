# Pepemoji

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-pepemoji)

One of the 32 Pepe stickers of the kit, for chats, reactions and empty states.

## When and how

- Use it where a sticker carries a reaction or a mood. When it is the message, give it a label; next to text that already says the same, leave it decorative.
- The stickers are raster images. Each one is downloaded the first time it is shown, so an app only pays for the ones it uses; call preloadPepemoji() before opening a picker to have them all ready.
- It is 56px, the size drawn in Figma, unless size says otherwise. The images hold up to 168px.

## Import

```tsx
import {  } from '@youngcreatorsystem/atomize-react';
```

## Props

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-pepemoji--playground)
- [All](https://atomize-react-explorer.vercel.app/?path=atoms-pepemoji--all): Every sticker in the kit, by its Figma name.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-pepemoji--sizes)

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Pepemoji/Pepemoji.stories.tsx
