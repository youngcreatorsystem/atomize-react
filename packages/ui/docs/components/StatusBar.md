# StatusBar

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-statusbar)

The status bar at the top of a phone screen, for device mock-ups: the clock, the camera island and the signal, Wi-Fi and battery glyphs.

## When and how

- Use it as the first row of a mobile mock-up, above the screen you are presenting. It fills the width of what it is put in and is 56px tall; Figma draws it at 402px, the mobile artboard.
- It is a picture of the system bar: it reports nothing about the real device and nothing in it can be pressed. Signal, Wi-Fi and battery are drawn at a fixed level.
- Only the clock is read as text. Pass time to change it; when the whole mock-up is decorative, hide the bar with aria-hidden.
- The bar has no background: it shows the surface under it, and its clock and glyphs follow the theme.

## Import

```tsx
import { StatusBar } from '@youngcreatorsystem/atomize-react';
```

Types: `StatusBarProps`.

## Props

### StatusBar

The status bar at the top of a phone screen, for device mock-ups: the clock, the camera island and the signal, Wi-Fi and battery glyphs. It is a picture of the system bar: it reports nothing about the real device.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `time` | `ReactNode` | `12.27` | The clock at the start of the bar. Defaults to `"12.27"`, the time Figma writes. It is the only part of the bar that is read as text: the island and the signal, Wi-Fi and battery glyphs are decorative. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-statusbar--playground): Every prop, editable from the Controls panel.
- [On a screen](https://atomize-react-explorer.vercel.app/?path=atoms-statusbar--on-a-screen): At the width of the mobile artboard, 402px, on a surface.
- [Widths](https://atomize-react-explorer.vercel.app/?path=atoms-statusbar--widths): The bar fills its container: the clock and the glyphs keep 32px from the edges and the island stays in the centre.
- [Custom time](https://atomize-react-explorer.vercel.app/?path=atoms-statusbar--custom-time): time replaces the clock; a time element keeps it machine-readable.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/StatusBar/StatusBar.stories.tsx
