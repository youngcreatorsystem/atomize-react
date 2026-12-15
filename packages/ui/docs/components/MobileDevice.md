# MobileDevice

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-mobiledevice)

A phone, for mock-ups of a mobile screen: the body, the bezel and the side buttons around a 402×874 display, with a status bar and a browser bar over it.

## When and how

- Use it to present a mobile screen in context: pass the screen as children. It fills the display from edge to edge, under the status bar and the bottom bar, so leave about 56px at the top and 100px at the bottom for what must not be covered.
- The hardware and the status bar are pictures, hidden from assistive technology. The screen is real content: it keeps its headings, its focus order and its controls.
- statusBar and bottomBar are slots: the defaults are StatusBar and the MobileBrowserWindow bar, as in Figma. Pass a Keyboard as bottomBar to show someone typing, your own bar, or null to leave one out.
- The colours of the phone are fixed: a black phone is black in the light theme too. Only the screen follows the theme.
- Figma draws it 438×906. It is that wide at most; in a narrower container the whole phone scales down with its screen, keeping every proportion. The screen is laid out at 402px whatever the scale.
- The display has no background of its own: give the screen one.

## Import

```tsx
import { MobileDevice } from '@youngcreatorsystem/atomize-react';
```

Also exported: `mobileDeviceVariants`.

Types: `MobileDeviceProps`, `MobileDeviceVariant`.

## Props

### MobileDevice

A phone, for mock-ups of a mobile screen: the body, the bezel and the side buttons around a 402×874 display that shows `children`, with a status bar and a browser bar over it. The hardware is a picture; the screen is real content.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bottomBar` | `ReactNode` | `defaultBottomBar` | What lies over the bottom of the screen (Figma "Bottom_bar"). Defaults to a `MobileBrowserWindow` bar with its home indicator; pass your own, e.g. `<MobileBrowserWindow url="atomizedesign.com" />` or a `Keyboard`, or `null` to leave it out. |
| `children` | `ReactNode` |  | The screen: what the phone is showing. It fills the 402×874 display from edge to edge, under the status bar and the bottom bar, and is clipped to the rounded corners. It stays ordinary, reachable content. |
| `statusBar` | `ReactNode` | `defaultStatusBar` | What lies over the top of the screen (Figma "Status_bar"). Defaults to a `StatusBar`; pass your own, e.g. `<StatusBar time="9:41" />`, or `null` to leave it out. It is a picture of the system bar and is hidden from assistive technology. |
| `variant` | `"black" \| "white"` | `black` | Colour of the phone's body, bezel and side buttons (Figma "Style"). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-mobiledevice--playground): Every prop, editable from the Controls panel. An empty display with the two default bars.
- [Bars](https://atomize-react-explorer.vercel.app/?path=organisms-mobiledevice--bars): The two bars over the display are slots. Left to right: the defaults, another clock and address, a keyboard as the bottom bar, and no bars at all.
- [In a narrow container](https://atomize-react-explorer.vercel.app/?path=organisms-mobiledevice--in-a-narrow-container): Never wider than what it is put in: below 438px the phone scales down as a whole, and the screen in it stays a 402px layout.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/MobileDevice/MobileDevice.stories.tsx
