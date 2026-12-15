# Tooltip

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-tooltip)

A short description that appears next to an element while it is hovered or focused: a title with optional icon, description and illustration, and a pointer towards the element.

## When and how

- Wrap the element the tip is about. It must be focusable and forward its ref and props, as Button, IconButton and Link do: the tooltip opens after the pointer rests on it for 700ms or as soon as it takes keyboard focus, and closes on leave, blur, Escape, press and scroll.
- The tooltip describes its trigger (aria-describedby); it does not name it. An icon-only trigger still needs its own aria-label.
- Keep it to text. A tooltip cannot be focused, so nothing in it can be operated: the buttons Figma draws under the text need a component that opens on press and moves focus inside, which is not this one.
- side and align place it; it flips and shifts by itself to stay in the viewport. Figma names its variants after the edge that holds the pointer, so Direction top_center is side="bottom".
- Tooltips work on their own. Put a TooltipProvider around the app (or a toolbar) to share the timing: after one tooltip has been shown, the next ones open without waiting.
- Do not put essential information in a tooltip: touch users do not get one.

## Import

```tsx
import { Tooltip, TooltipProvider } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tooltipAligns`, `tooltipSides`.

Types: `TooltipAlign`, `TooltipProps`, `TooltipProviderProps`, `TooltipSide`.

## Props

### Tooltip

A short description that appears next to an element while it is hovered or focused: a title with optional icon, description and illustration, and a pointer towards the element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` (required) | `ReactElement<unknown, string \| JSXElementConstructor<any>>` |  | The element the tooltip describes. It must be focusable and forward its ref and props: a `Button`, an `IconButton`, a `Link`, a native control. |
| `title` (required) | `ReactNode` |  | The tip itself, in a few words (Figma "Primary_text"). |
| `align` | `"center" \| "start" \| "end"` | `center` | How the tooltip lines up with the trigger along that side. |
| `defaultOpen` | `boolean` |  | Whether the tooltip starts shown, when it keeps its own state. |
| `delayDuration` | `number` |  | Time in ms the pointer rests on the trigger before the tooltip opens. Overrides the provider. |
| `description` | `ReactNode` |  | Quieter text under the title. Text only: a tooltip cannot be reached to interact with it. |
| `disableHoverableContent` | `boolean` |  | Close as soon as the pointer leaves the trigger. Overrides the provider. |
| `icon` | `ReactNode` |  | Icon shown above the text, in a round badge. Pass an `Icon*` component; it is decorative. |
| `media` | `ReactNode` |  | Illustration shown under the text (Figma "Video"): an image or a muted preview as wide as the tooltip. Nothing interactive. |
| `onOpenChange` | `((open: boolean) => void)` |  | Called with the next state when hovering, focusing, pressing Escape or scrolling changes it. |
| `open` | `boolean` |  | Whether the tooltip is shown. Makes it controlled; pair it with `onOpenChange`. |
| `side` | `"left" \| "right" \| "top" \| "bottom"` | `top` | Side of the trigger the tooltip opens on. It flips to the opposite side when there is no room. Figma names the variants after the edge that holds the pointer, which is the opposite one. |
| `sideOffset` | `number` | `0` | Distance in px between the trigger and the tip of the pointer. |

### TooltipProvider

Shares the open delay between the tooltips below it: once one has been shown, the next ones open at once. Optional; put one around the app.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | The part of the app whose tooltips share their timing. |
| `delayDuration` | `number` | `700` | Time in ms the pointer rests on a trigger before its tooltip opens. Focus opens it at once. |
| `disableHoverableContent` | `boolean` | `false` | Close as soon as the pointer leaves the trigger, instead of letting it travel onto the tooltip. |
| `skipDelayDuration` | `number` | `300` | Time in ms after a tooltip closes during which the next one opens without delay, so that moving along a toolbar does not wait on every button. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-tooltip--playground): Every prop, editable from the Controls panel. It starts open; afterwards it follows hover and focus.
- [Content](https://atomize-react-explorer.vercel.app/?path=molecules-tooltip--content): Only the title is required. A short one hugs its text; longer content wraps at 280px, the width Figma draws.
- [Triggers](https://atomize-react-explorer.vercel.app/?path=molecules-tooltip--triggers): Any focusable component that forwards its ref. Hover them, or reach them with Tab: focus opens the tooltip at once.
- [Provider](https://atomize-react-explorer.vercel.app/?path=molecules-tooltip--provider): One TooltipProvider around a toolbar: the first tooltip waits 700ms, the ones reached within 300ms of leaving it open at once.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=molecules-tooltip--controlled): open and onOpenChange hand the state to the owner.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Tooltip/Tooltip.stories.tsx
