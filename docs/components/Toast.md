# Toast

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-toast)

Brief feedback that appears over the page and goes away by itself: a title with optional icon, description, actions, close button and support text, in five tones. The Toaster stacks, times and announces the toasts.

## When and how

- Put one Toaster around the app. Anywhere inside, const { toast, dismiss } = useToast() shows a toast from an event handler: toast({ title: "Saved" }) returns its id, dismiss(id) closes it, dismiss() closes all. Showing a toast with the id of an open one updates it in place.
- A Toast can also be rendered as an element inside the Toaster, controlled with open and onOpenChange or left to its own state. Both ways end up in the same stack.
- Use it to confirm something the user just did or to report something that happened by itself (type="background"). It closes after 5 seconds, so nothing in it may be the only way to do something: for a message that must be dealt with use Alert.
- Every toast is read out when it appears, without moving focus. F8 moves focus to the stack, Tab walks through the toasts and their buttons, Escape closes the focused one. The timer stops while the pointer or the focus is on the stack.
- Wrap each action in Toast.Action and give it an altText that says how to do the same thing elsewhere: it is read instead of the button, which a screen reader user may not reach in time. The action closes the toast after running.
- Icon, texts, actions and close button are slots: what you do not pass is not drawn. Figma uses the Info icon for every tone and writes the bullet of the secondary text in the text itself.

## Import

```tsx
import { Toast, ToastAction, ToastCard, Toaster } from '@youngcreatorsystem/atomize-react';
```

Also exported: `toastTones`, `toastTypes`, `toasterPositions`, `toasterSwipeDirections`, `useToast`.

Types: `ToastActionProps`, `ToastCardProps`, `ToastOptions`, `ToastProps`, `ToastTone`, `ToastType`, `ToasterApi`, `ToasterPosition`, `ToasterProps`, `ToasterSwipeDirection`.

## Props

### Toast

Brief feedback that appears over the page and goes away by itself: a title with optional icon, description, actions, close button and support text, in five tones. It lives inside a `Toaster`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | The message in a few words (Figma "Primary_text"). |
| `actions` | `ReactNode` |  | Actions after the text. Figma draws a `secondary` and a `tertiary` `Button`, size `sm`. Wrap each one in `Toast.Action`, which closes the toast and tells screen reader users another way to do the same. |
| `closable` | `boolean` | `true` | Shows the close button. The toast can still be closed with Escape or by swiping. |
| `closeLabel` | `string` | `Close` | Accessible name of the close button. |
| `defaultOpen` | `boolean` |  | Whether the toast starts shown, when it keeps its own state. |
| `description` | `ReactNode` |  | Quieter text under the title. |
| `duration` | `number` |  | Time in ms before the toast closes by itself; `Infinity` keeps it until it is closed. Defaults to the `duration` of the `Toaster`. The timer pauses while the pointer or the focus is on the toasts, or the window is not active. |
| `icon` | `ReactNode` |  | Icon shown before the text, in a round tinted badge that follows the tone. Pass an `Icon*` component; it is decorative. |
| `onOpenChange` | `((open: boolean) => void)` |  | Called with the next state when the timer, the close button, an action, Escape or a swipe closes it. |
| `open` | `boolean` |  | Whether the toast is shown. Makes it controlled; pair it with `onOpenChange`. |
| `secondaryText` | `ReactNode` |  | Quieter text at the end of the title row, e.g. `• 2 min ago`. |
| `supportText` | `ReactNode` |  | Small centred line under the toast, e.g. when it will close by itself. |
| `tone` | `"default" \| "info" \| "success" \| "warning" \| "danger"` | `default` | Meaning of the message (Figma "State"). It colours the icon and, for `success`, `warning` and `danger`, the frame around the toast. |
| `type` | `"foreground" \| "background"` |  | How urgently it is announced. `foreground` (the result of something the user just did) interrupts the screen reader, `background` (something that happened by itself) waits for a pause. |

### ToastAction

An action of a toast. Renders the `Button` passed as its child, closes the toast when it is pressed and announces `altText` in place of the button.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `altText` (required) | `string` |  | What a screen reader user can do instead of reaching the button before the toast closes, e.g. `"Go to Trash to restore the file"`. Read with the toast. |
| `children` (required) | `ReactElement<unknown, string \| JSXElementConstructor<any>>` |  | The button: a `Button` in size `sm`. It keeps its own `onClick`. |

### ToastCard

The look of a toast on its own, in the flow of the page and outside a `Toaster`: for a picture of the component in documentation or on a marketing page. It is not announced, has no timer and does not close by itself. For feedback to the user, use `Toast`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | The message in a few words (Figma "Primary_text"). |
| `actions` | `ReactNode` |  | Actions after the text: plain `Button`s in size `sm`, with their own `onClick`. |
| `closable` | `boolean` | `true` | Shows the close button. The toast can still be closed with Escape or by swiping. |
| `closeLabel` | `string` | `Close` | Accessible name of the close button. |
| `description` | `ReactNode` |  | Quieter text under the title. |
| `icon` | `ReactNode` |  | Icon shown before the text, in a round tinted badge that follows the tone. Pass an `Icon*` component; it is decorative. |
| `onClose` | `(() => void)` |  | Called when the close button is pressed. The card does not go away by itself: remove it. |
| `secondaryText` | `ReactNode` |  | Quieter text at the end of the title row, e.g. `• 2 min ago`. |
| `supportText` | `ReactNode` |  | Small centred line under the toast, e.g. when it will close by itself. |
| `tone` | `"default" \| "info" \| "success" \| "warning" \| "danger"` | `default` | Meaning of the message (Figma "State"). It colours the icon and, for `success`, `warning` and `danger`, the frame around the toast. |

### Toaster

Holds the toasts of the app: put one around it. It stacks them in a corner of the viewport, times them, announces them and lets the keyboard reach them. Show a toast with `useToast`, or render a `Toast` anywhere inside.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The part of the app that shows toasts, with `useToast` or by rendering `Toast` elements. |
| `container` | `Element \| DocumentFragment \| null` |  | Element the toasts are rendered into instead of `<body>`. |
| `duration` | `number` | `5000` | Time in ms a toast stays before it closes by itself, unless it sets its own. |
| `hotkey` | `string[]` |  | Keys that move focus to the toasts, as `event.code` values or modifier names (`altKey`, `KeyT`). |
| `label` | `string` | `Notification` | Word read by screen readers before each toast. |
| `position` | `"top-left" \| "top-center" \| "top-right" \| "bottom-left" \| "bottom-center" \| "bottom-right"` | `bottom-right` | Corner or edge of the viewport the toasts stack in. The newest is the closest to that edge. |
| `swipeDirection` | `"left" \| "right" \| "up" \| "down"` |  | Direction of the swipe that closes a toast. Defaults to the nearest edge of `position`. |
| `swipeThreshold` | `number` | `50` | Distance in px a swipe must cover to close the toast. |
| `viewportLabel` | `string` |  | Accessible name of the region that holds the toasts; `{hotkey}` is replaced by the keys. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-toast--playground): Every prop, editable from the Controls panel. The toast is laid out in the page and does not time out here; actions are content, see the tone stories.
- [Content](https://atomize-react-explorer.vercel.app/?path=molecules-toast--content): Only the title is required. Alone, it is centred on the icon and the buttons; the support text sits under the card.
- [Narrow](https://atomize-react-explorer.vercel.app/?path=molecules-toast--narrow): Below the width Figma draws, the actions wrap under the text; icon and close button stay in the corners.
- [Toaster](https://atomize-react-explorer.vercel.app/?path=molecules-toast--toaster): The real thing: useToast shows toasts in the bottom right corner for 5 seconds. Hover or focus them to hold the timer; swipe one to the right, or press Escape on it, to close it.
- [Positions](https://atomize-react-explorer.vercel.app/?path=molecules-toast--positions): position picks the corner or edge. The newest toast is the closest to it, and the swipe that closes a toast points to the nearest edge.
- [Updating](https://atomize-react-explorer.vercel.app/?path=molecules-toast--updating): A toast shown with the id of an open one replaces its content: here an upload that stays until it completes.
- [Card on its own](https://atomize-react-explorer.vercel.app/?path=molecules-toast--card-on-its-own): ToastCard is the look of a toast in the flow of the page, outside a Toaster: for a picture of the component in documentation or on a marketing page. It is not announced, has no timer and does not close; onClose only reports the button.
- [Declarative](https://atomize-react-explorer.vercel.app/?path=molecules-toast--declarative): A Toast element inside the Toaster, controlled with open and onOpenChange.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Toast/Toast.stories.tsx
