# Wallet

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-wallet)

The logo of a crypto wallet.

## When and how

- Use it in wallet pickers and next to a connected address.
- The mark is decorative by default, because a name almost always sits next to it. When it stands alone, pass label.
- It is 24px unless size, or a parent through --az-mark-size, says otherwise. The artwork keeps its brand colours in every theme.

## Import

```tsx
import { Wallet } from '@youngcreatorsystem/atomize-react';
```

Also exported: `walletNames`.

Types: `WalletName`, `WalletProps`.

## Props

### Wallet

The logo of a crypto wallet.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `"coinbase" \| "metamask" \| "phantom" \| "rainbow" \| "trust" \| "wallet-connect"` |  | Which wallet, as written in Figma. |
| `label` | `string` |  | Accessible name. Without it the mark is decorative and hidden from assistive tech. |
| `size` | `string \| number` |  | Width and height. A number is treated as px. Defaults to the `--az-mark-size` custom property (set by parent components) or 24px. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-wallet--playground)
- [All](https://atomize-react-explorer.vercel.app/?path=atoms-wallet--all): Every mark in the kit.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-wallet--sizes)

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Wallet/Wallet.stories.tsx
