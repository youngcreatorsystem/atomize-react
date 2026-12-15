# MobileBrowserWindow

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-mobilebrowserwindow)

The bar of a mobile browser, for device mock-ups: back, the address, a menu and the home indicator, floating over the bottom of a page.

## When and how

- Use it to present a page as it looks in a phone browser: pass the page as children, or use it alone as the bottom bar of MobileDevice, which is how Figma draws it.
- The bar is a picture: its buttons cannot be pressed or focused and the address cannot be edited. Do not use it for real navigation. The address is the caption of the frame, the one thing assistive technology reads from the bar.
- The bar lies over the last 100px of the page. Leave that room at the end of the page for anything that must not be covered.
- It fills its container up to 402px, the mobile artboard. In a narrower one the buttons keep their size and the address gives way.
- For a desktop page use BrowserWindow.

## Import

```tsx
import { MobileBrowserWindow } from '@youngcreatorsystem/atomize-react';
```

Types: `MobileBrowserWindowProps`.

## Props

### MobileBrowserWindow

The bar of a mobile browser, for device mock-ups: back, the address, a menu and the home indicator, floating over the bottom of the page given as `children`. The bar is a picture: nothing in it can be pressed or focused.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The page shown in the browser. The bar floats over its bottom edge, as in Figma, so leave room there for anything that must not be covered. Without children the component is the bar alone. |
| `url` | `string \| null` | `yoursite.com` | The address shown in the bar. Defaults to `"yoursite.com"`, the one Figma writes. It is also the caption of the frame, the one thing in the bar that assistive technology reads. Pass `null` to leave out the whole row — back, address and menu — and keep only the home indicator (Figma "URL" off). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-mobilebrowserwindow--playground): Every prop, editable from the Controls panel. The bar alone, as Figma draws it.
- [Over a page](https://atomize-react-explorer.vercel.app/?path=organisms-mobilebrowserwindow--over-a-page): With children the bar floats over the bottom edge of the page.
- [Without the address](https://atomize-react-explorer.vercel.app/?path=organisms-mobilebrowserwindow--without-the-address): With url set to null the row of controls is left out and only the home indicator stays.
- [In a narrow container](https://atomize-react-explorer.vercel.app/?path=organisms-mobilebrowserwindow--in-a-narrow-container): Never wider than what it is put in: the two buttons keep their 48px and the address takes what is left, cutting a long address short.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/MobileBrowserWindow/MobileBrowserWindow.stories.tsx
