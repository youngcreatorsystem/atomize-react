# BrowserWindow

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-browserwindow)

The toolbar of a desktop browser, for mock-ups of a page: window controls, sidebar and history buttons, the address and the page actions.

## When and how

- Use it to present a page, a screenshot or a prototype as it looks in a browser: pass it as children and it sits under the toolbar. Without children the component is the toolbar alone, as Figma draws it.
- The toolbar is a picture: its buttons cannot be pressed or focused and the address cannot be edited. Do not use it for real navigation. The address is the caption of the frame, the one thing assistive technology reads from the toolbar.
- The toolbar rounds its two top corners only and draws no frame around the page: give the page its own background and, if the window must look closed, its own bottom corners.
- It fills its container. The address is 640px wide at most and gives way first; under 560px the sidebar, history and action buttons are left out so the bar never overflows.
- For a phone use MobileBrowserWindow, alone or inside MobileDevice.

## Import

```tsx
import { BrowserWindow } from '@youngcreatorsystem/atomize-react';
```

Types: `BrowserWindowProps`.

## Props

### BrowserWindow

The toolbar of a desktop browser, for mock-ups of a page: window controls, the sidebar and history buttons, the address and the page actions, above the page given as `children`. The toolbar is a picture: nothing in it can be pressed or focused.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The page shown in the window, under the bar. Without children the component is the bar alone, as Figma draws it. |
| `url` | `string` | `yoursite.com` | The address shown in the bar. Defaults to `"yoursite.com"`, the one Figma writes. It is also the caption of the frame, the one thing in the bar that assistive technology reads. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-browserwindow--playground): Every prop, editable from the Controls panel. The toolbar alone, as Figma draws it.
- [With a page](https://atomize-react-explorer.vercel.app/?path=organisms-browserwindow--with-a-page): With children the page sits under the toolbar and stays ordinary content.
- [In a narrow container](https://atomize-react-explorer.vercel.app/?path=organisms-browserwindow--in-a-narrow-container): Never wider than what it is put in. The address shrinks first; under 560px only the window controls and the address are left.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/BrowserWindow/BrowserWindow.stories.tsx
