# WalletGroup

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-walletgroup)

The wallets something supports: a row of marks side by side, or four marks packed into the space of an icon.

## When and how

- Use it to show which wallets can connect, next to a "Connect wallet" action or in a list of sign-in options. Pass Wallet elements as children; the group sizes them, so leave size off the wallets.
- Unlike networks, wallets do not overlap: their marks are rounded squares that would hide each other. The row has no "+N" button, so pass only the wallets you want shown.
- The icon size stands where an icon would, at 24px, and draws the first four wallets.
- Name the group with aria-label or aria-labelledby when the context does not say what these marks are; it then becomes a group for assistive technology. Give each Wallet a label, unless the names are written next to the group.

## Import

```tsx
import { WalletGroup } from '@youngcreatorsystem/atomize-react';
```

Also exported: `walletGroupSizes`.

Types: `WalletGroupProps`, `WalletGroupSize`.

## Props

### WalletGroup

The wallets something supports: a row of marks side by side, or four marks packed into the space of an icon.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The wallets, in order. Pass `Wallet` elements; the group sizes them. |
| `size` | `"icon" \| "xxs" \| "xs"` | `xs` | `xxs` and `xs` are rows of 16px and 20px wallets, 2px apart. `icon` packs the first four wallets into a 24px square, to stand where an icon would. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-walletgroup--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-walletgroup--sizes): The three sizes side by side, each as Figma draws it.
- [As an icon](https://atomize-react-explorer.vercel.app/?path=molecules-walletgroup--as-an-icon): The icon size takes up to four wallets. With fewer the grid fills from the top start corner; a fifth is not drawn.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/WalletGroup/WalletGroup.stories.tsx
