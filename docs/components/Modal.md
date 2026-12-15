# Modal

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-modal)

A dialog over the page that asks for a decision or a short task. A panel on desktop, a bottom sheet on mobile, built from a header, a body and actions.

## When and how

- Use a modal when the answer cannot wait: confirming something destructive, a short form, a step the flow depends on. For information that does not block, prefer an inline message or a toast.
- Compose it from its parts: Modal.Trigger opens it, Modal.Content is the panel, and inside go Modal.Header (with Modal.Title and Modal.Description), Modal.Body and Modal.Actions. Wrap what dismisses it in Modal.Close.
- Every modal needs a Modal.Title: it is what assistive technology announces when the modal opens. If the design shows no title, keep one with visuallyHidden.
- While it is open the page behind is inert and does not scroll, focus stays inside and returns to the trigger on close. Escape, the close button and a press outside all close it; to keep it open, call preventDefault in onEscapeKeyDown or onPointerDownOutside of Modal.Content.
- Keep the content short. A long body scrolls inside the modal, between a header and actions that stay in place.
- Below 768px the modal becomes a sheet attached to the bottom of the screen; layout forces one presentation or the other.

## Import

```tsx
import { Modal, ModalActions, ModalBody, ModalClose, ModalContent, ModalDescription, ModalHeader, ModalTitle, ModalTrigger } from '@youngcreatorsystem/atomize-react';
```

Also exported: `modalActionsVariants`, `modalHeaderSpacings`, `modalLayouts`, `modalSizes`, `modalTitleSizes`.

Types: `ModalActionsProps`, `ModalActionsVariant`, `ModalBodyProps`, `ModalCloseProps`, `ModalContentProps`, `ModalDescriptionProps`, `ModalHeaderProps`, `ModalHeaderSpacing`, `ModalLayout`, `ModalProps`, `ModalSize`, `ModalTitleProps`, `ModalTitleSize`, `ModalTriggerProps`.

## Props

### Modal

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | `Modal.Trigger` and `Modal.Content`. |
| `defaultOpen` | `boolean` |  | Whether the modal starts open, when it manages its own state. |
| `onOpenChange` | `((open: boolean) => void)` |  | Called when the modal asks to open or close: the trigger, the close button, a `Modal.Close`, Escape or a press outside. |
| `open` | `boolean` |  | Whether the modal is open. With it the modal is controlled: update it from `onOpenChange`. |

### ModalActions

The bottom of a modal: the buttons that answer it, in one of three arrangements.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The buttons. With `cta-group` they are the group at the end of the row. In the reading order Figma draws: the main action first when stacked (`horizontal-ctas`), last when side by side. |
| `description` | `ReactNode` |  | A short note under the buttons. |
| `left` | `ReactNode` |  | Lower-emphasis actions at the start of the row: a tertiary `Button`, a `Link`. |
| `link` | `ReactNode` |  | A link after the note. Pass a `Link`; Figma draws it `secondary`, size `sm`. |
| `variant` | `"horizontal-ctas" \| "vertical-ctas" \| "cta-group"` | `vertical-ctas` | Arrangement of the buttons (Figma "Type" and its layouts, with the Figma names): `vertical-ctas` puts them side by side, sharing the width equally; `horizontal-ctas` stacks them, each as wide as the modal; `cta-group` keeps them at their own width, in a group at the start (`left`) and one at the end (`children`). |

### ModalBody

The content area of a modal. When the content is taller than the room the viewport leaves, the body scrolls inside the modal, with the Atomize scrollbar, while header and actions stay in place.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` |  | Names the scrolling area for assistive technology, which then exposes it as a region. Give a name (this or `aria-labelledby`) whenever the area is focusable, so a screen reader says what the keyboard has landed on. |
| `aria-labelledby` | `string` |  | Id of the element that names the scrolling area, e.g. its visible heading. |
| `children` | `ReactNode` |  | The content of the modal. It is not laid out for you: the body only gives it the paddings and the text style Figma draws (small, quiet, centred). |
| `dir` | `"ltr" \| "rtl"` |  | Reading direction; puts the vertical scrollbar on the end side. It is not inherited from the DOM: pass `rtl`, or wrap the app in Radix's `Direction.Provider`, for right-to-left layouts. |
| `onScroll` | `UIEventHandler<HTMLDivElement>` |  | Called while the content scrolls. Attached to the scrolling element, where the event fires. |
| `scrollHideDelay` | `number` |  | Milliseconds the scrollbars stay visible after the pointer leaves (`hover`) or the scrolling stops (`scroll`). |
| `type` | `"auto" \| "always" \| "hover" \| "scroll"` | `auto` | When the scrollbars show: `hover` while the pointer is over the scroller, `scroll` while the content is being scrolled, `auto` whenever the content overflows, `always` even when it does not. |
| `viewportRef` | `Ref<HTMLDivElement>` |  | Ref to the element that actually scrolls, to read or set `scrollTop` / `scrollLeft` or call `scrollTo`. The component's own `ref` is the outer box. |

### ModalClose

Closes the modal when pressed. Wrap the action that dismisses it, usually a `Button` with `asChild`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` |  | Render the single child element instead of a plain `<button>`, giving it the closing behaviour: `<Modal.Close asChild><Button variant="secondary">Cancel</Button></Modal.Close>`. |

### ModalContent

The modal itself, rendered in a portal over the dimmed page while the modal is open. It takes the dialog role and is named by its `Modal.Title` and described by its `Modal.Description`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The parts of the modal: `Modal.Header`, `Modal.Body`, `Modal.Actions`. A `Modal.Title` is required, in the header or on its own; hide it with `visuallyHidden` when the design shows none. |
| `container` | `Element \| DocumentFragment \| null` |  | Element the modal is rendered into. Defaults to `document.body`. |
| `layout` | `"auto" \| "mobile" \| "desktop"` | `auto` | How the modal is presented: `desktop` is a panel in the middle of the viewport, `mobile` a sheet attached to its bottom edge, with the dragger in the header. `auto` is the sheet below the tablet breakpoint (768px) and the panel from there up. |
| `size` | `"compact" \| "large"` | `compact` | Radius and elevation of the panel, the padding of the body and the spacing of the header (Figma "Size"). |

### ModalDescription

The quieter text under the title. Optional; when present it describes the modal to assistive technology.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | A sentence or two that explain the modal. Announced with the title when the modal opens. |
| `link` | `ReactNode` |  | A link after the text, e.g. "Learn more". Pass a `Link`; Figma draws it `secondary`, size `md`. |
| `visuallyHidden` | `boolean` | `false` | Keeps the description for assistive technology and hides it from the screen. |

### ModalHeader

The top of a modal: title and description, centred, with an optional icon above them, a back button and the close button. On a mobile sheet it also carries the dragger.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `backLabel` | `ReactNode` | `Back` | Label of the back button. |
| `children` | `ReactNode` |  | `Modal.Title` and, optionally, `Modal.Description`. |
| `closeButton` | `boolean` | `true` | Shows the button that closes the modal, at the end of the header. |
| `closeLabel` | `string` | `Close` | Accessible name of the close button, which shows only an icon. |
| `icon` | `ReactNode` |  | Icon shown above the title, in a decorated square. Pass an `Icon*` component; it is decorative. |
| `onBack` | `MouseEventHandler<HTMLButtonElement>` |  | Called when the back button is pressed. Passing it shows the button, at the start of the header: use it for the previous step of a flow. |
| `spacing` | `"compact" \| "large"` |  | Paddings, the size of the icon and of the back button, and the type scale of the title. Defaults to the `size` of the `Modal.Content` around it. |

### ModalTitle

The heading that names the modal for everyone, assistive technology included. Every modal needs one; it usually sits in the `Modal.Header`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The name of the modal. |
| `icon` | `ReactNode` |  | Icon before the text, in the brand colour. Figma draws it for the `md` title only. |
| `size` | `"sm" \| "md" \| "lg"` | `md` | Type scale of the title (Figma "Heading_sm", "Heading_md", "Heading_lg"); it also follows the header spacing. |
| `visuallyHidden` | `boolean` | `false` | Keeps the title for assistive technology and hides it from the screen. A modal always needs a title: use this when the design shows none. |

### ModalTrigger

The control that opens the modal. Focus returns to it when the modal closes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` |  | Render the single child element instead of a plain `<button>`, giving it the trigger behaviour: `<Modal.Trigger asChild><Button>Open</Button></Modal.Trigger>`. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-modal--playground): The props of the root. Size, layout and the content of header and actions belong to the parts: the stories below show each of them.
- [Layouts](https://atomize-react-explorer.vercel.app/?path=organisms-modal--layouts): The panel of the desktop and the sheet of the mobile. Figma draws the sheet in one example screen only; the dragger is a mark, it does not drag.
- [Header titles](https://atomize-react-explorer.vercel.app/?path=organisms-modal--header-titles): The three title sizes (Figma "Heading_sm", "Heading_md", "Heading_lg") in both spacings. Only the medium title takes an icon.
- [Header controls](https://atomize-react-explorer.vercel.app/?path=organisms-modal--header-controls): The icon above the title, the back button (shown when onBack is given) and the close button, which can be left out when the actions already dismiss the modal.
- [Actions](https://atomize-react-explorer.vercel.app/?path=organisms-modal--actions): The three arrangements of Modal.Actions, with the names Figma gives them. The first two take a note and a link under the buttons.
- [Scrolling body](https://atomize-react-explorer.vercel.app/?path=organisms-modal--scrolling-body): A body taller than the viewport allows scrolls inside the modal, with the Atomize scrollbar; header and actions stay in place. The scrolling area becomes a tab stop, named by the title.
- [Hidden title](https://atomize-react-explorer.vercel.app/?path=organisms-modal--hidden-title): A modal always has a title. When the design shows none, as in the Figma mobile example, the title stays for assistive technology with visuallyHidden.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=organisms-modal--controlled): open and onOpenChange keep the state in the page. The actions close the modal themselves, after recording the answer.
- [Steps](https://atomize-react-explorer.vercel.app/?path=organisms-modal--steps): A flow in one modal: onBack shows the back button of the header on the second step.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Modal/Modal.stories.tsx
