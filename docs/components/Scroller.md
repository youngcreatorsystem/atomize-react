# Scroller

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-scroller)

A scroll container with the Atomize scrollbars in place of the native ones. The content still scrolls natively, and the area is a focusable region for keyboard users.

## When and how

- Wrap content that can outgrow its box: a menu list, the body of a modal, a table, a code block. Give the scroller its size (height, max-height or width) with className or style; it has none of its own.
- Pick the orientation by the axis that may overflow. Content that overflows on the other axis is clipped, so use both when you cannot tell.
- The scrollbars lie over the content, as in Figma: leave some padding on that side if the content reaches the edge.
- Name it with aria-label or aria-labelledby: the scrolling area is a tab stop, and the name is what a screen reader announces there. Turn focusable off only when the content has focusable elements that reach every part of it.

## Import

```tsx
import { Scroller } from '@youngcreatorsystem/atomize-react';
```

Also exported: `scrollerOrientations`, `scrollerTypes`.

Types: `ScrollerOrientation`, `ScrollerProps`, `ScrollerType`.

## Props

### Scroller

A scroll container with the Atomize scrollbars in place of the native ones. The content still scrolls natively — wheel, touch, keyboard — and the area is a named, focusable region for keyboard and screen-reader users.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` |  | Names the scrolling area for assistive technology, which then exposes it as a region. Give a name (this or `aria-labelledby`) whenever the area is focusable, so a screen reader says what the keyboard has landed on. |
| `aria-labelledby` | `string` |  | Id of the element that names the scrolling area, e.g. its visible heading. |
| `children` | `ReactNode` |  | The content to scroll. Size the scroller itself (height, max-height, width) with `className` or `style`. |
| `dir` | `"ltr" \| "rtl"` |  | Reading direction; puts the vertical scrollbar on the end side. It is not inherited from the DOM: pass `rtl`, or wrap the app in Radix's `Direction.Provider`, for right-to-left layouts. |
| `focusable` | `boolean` | `true` | Makes the scrolling area a tab stop, so it can be scrolled with the arrow keys, Page Up/Down, Home/End and Space. Turn it off only when the content has focusable elements of its own that reach every part of it. |
| `onScroll` | `UIEventHandler<HTMLDivElement>` |  | Called while the content scrolls. Attached to the scrolling element, where the event fires. |
| `orientation` | `"both" \| "horizontal" \| "vertical"` | `vertical` | Axes the content scrolls on, each with its scrollbar (Figma "Type": `vertical`, `horizontal`). `both` scrolls on the two axes. Content that overflows on an axis that does not scroll is clipped. |
| `scrollHideDelay` | `number` | `600` | Milliseconds the scrollbars stay visible after the pointer leaves (`hover`) or the scrolling stops (`scroll`). |
| `type` | `"auto" \| "always" \| "hover" \| "scroll"` | `hover` | When the scrollbars show: `hover` while the pointer is over the scroller, `scroll` while the content is being scrolled, `auto` whenever the content overflows, `always` even when it does not. |
| `viewportRef` | `Ref<HTMLDivElement>` |  | Ref to the element that actually scrolls, to read or set `scrollTop` / `scrollLeft` or call `scrollTo`. The component's own `ref` is the outer box. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-scroller--playground): Every prop, editable from the Controls panel. The content overflows on both axes.
- [Types](https://atomize-react-explorer.vercel.app/?path=atoms-scroller--types): When the scrollbars show. Hover and scroll hide them again after scrollHideDelay; auto and always keep them.
- [Max height](https://atomize-react-explorer.vercel.app/?path=atoms-scroller--max-height): With a max-height the scroller is as tall as its content until it reaches the limit, then it scrolls.
- [Keyboard](https://atomize-react-explorer.vercel.app/?path=atoms-scroller--keyboard): Tab to the area, then scroll with the arrow keys, Page Up/Down, Home/End or Space. The second scroller holds buttons that reach every part of it, so it is not a tab stop itself.
- [Right to left](https://atomize-react-explorer.vercel.app/?path=atoms-scroller--right-to-left): With dir="rtl" the vertical scrollbar moves to the left and horizontal scrolling starts from the right.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Scroller/Scroller.stories.tsx
