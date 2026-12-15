# Alert

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-alert)

A message that stays in the page until it is dealt with: a title with optional icon, description, actions and close button, in five tones.

## When and how

- Use it for something the user has to read or act on in the place where it happens: a failed save, a limit reached, a result. For a short aside without actions use InfoNote; for feedback that goes away by itself use Toast.
- The alert is a live region. Warning and danger have role="alert" and interrupt the screen reader when they are rendered; default, info and success have role="status" and wait their turn. Render it when the event happens, not hidden in advance.
- Icon, description, actions and close button are slots: what you do not pass is not drawn. Figma uses the Info icon for every tone; pick one that matches the message.
- Actions are real Button and Link components in size sm: tertiary button and secondary link at the start, secondary and primary-light buttons at the end. Give the last one tone="success" or tone="danger" in the alerts of that tone.
- onClose adds the close button. The alert does not hide itself: remove it from the page in the handler, and move focus somewhere sensible if the alert held it.

## Import

```tsx
import { Alert } from '@youngcreatorsystem/atomize-react';
```

Also exported: `alertTones`.

Types: `AlertProps`, `AlertTone`.

## Props

### Alert

A message that stays in the page until it is dealt with: a title with optional icon, description, actions and close button, in five tones.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` (required) | `ReactNode` |  | The message in a few words (Figma "Primary_text"). |
| `closeLabel` | `string` | `Close` | Accessible name of the close button. |
| `description` | `ReactNode` |  | Quieter text under the title: what happened and what to do about it. |
| `icon` | `ReactNode` |  | Icon shown above the text, in a round tinted badge that follows the tone. Pass an `Icon*` component; it is decorative. |
| `leftActions` | `ReactNode` |  | Actions at the start of the bottom row. Figma draws a `tertiary` `Button` and a `secondary` `Link`, both size `sm`. |
| `onClose` | `((event: MouseEvent<HTMLButtonElement, MouseEvent>) => void)` |  | Adds a close button in the top corner and is called when it is activated. The alert does not hide itself: stop rendering it in the handler. |
| `rightActions` | `ReactNode` |  | Actions at the end of the bottom row. Figma draws a `secondary` and a `primary-light` `Button`, size `sm`; the second takes the `success` or `danger` tone in the alerts of that tone. |
| `tone` | `"default" \| "info" \| "success" \| "warning" \| "danger"` | `default` | Meaning of the message (Figma "State"). It colours the icon and decides how the alert is announced when it appears: `warning` and `danger` interrupt (`role="alert"`), the others wait for a pause (`role="status"`). Pass `role` to change that. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-alert--playground): Every prop, editable from the Controls panel. Actions are content: see the tone stories.
- [Content](https://atomize-react-explorer.vercel.app/?path=molecules-alert--content): Each part is optional. Without an icon the title keeps clear of the close button.
- [Dismissible](https://atomize-react-explorer.vercel.app/?path=molecules-alert--dismissible): onClose adds the close button; the owner decides what closing means.
- [Widths](https://atomize-react-explorer.vercel.app/?path=molecules-alert--widths): The alert fills its container. In a narrow one the text wraps and the two groups of actions stack.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Alert/Alert.stories.tsx
