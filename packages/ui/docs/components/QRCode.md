# QRCode

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-qrcode)

A QR code for a URL, an address or any text, in the two styles of the kit.

## When and how

- Use it to hand something over to a phone: a payment request, a wallet address, a link to continue on mobile.
- Always give it a label that says what scanning does, and show the value as text or a copy button nearby: a QR code is useless to someone who cannot point a camera at the screen.
- It has no background and takes the text colour, so on dark surfaces the code is light on dark. Most phone cameras read that, some older scanners do not: place it on a light surface when it must work everywhere.
- Longer values and higher error correction make the modules smaller. Keep it large enough to scan: at least 2 CSS px per module.

## Import

```tsx
import {  } from '@youngcreatorsystem/atomize-react';
```

## Props

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-qrcode--playground)
- [Square](https://atomize-react-explorer.vercel.app/?path=atoms-qrcode--square): Figma Type=square: every module is a square.
- [Round](https://atomize-react-explorer.vercel.app/?path=atoms-qrcode--round): Figma Type=round: modules are dots and the three corner markers are rounded squares.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-qrcode--sizes): The default is 128px, the size drawn in Figma. The margin scales with it.
- [Error correction](https://atomize-react-explorer.vercel.app/?path=atoms-qrcode--error-correction): From L to H the code survives more damage and gets denser.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/QRCode/QRCode.stories.tsx
