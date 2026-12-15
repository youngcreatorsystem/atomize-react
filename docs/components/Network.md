# Network

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-network)

The logo of a blockchain network.

## When and how

- Use it next to a network name, or as a badge on a token to say which chain it lives on.
- The mark is decorative by default, because a name almost always sits next to it. When it stands alone, pass label.
- It is 24px unless size, or a parent through --az-mark-size, says otherwise. The artwork keeps its brand colours in every theme.

## Import

```tsx
import { Network } from '@youngcreatorsystem/atomize-react';
```

Also exported: `networkNames`.

Types: `NetworkName`, `NetworkProps`.

## Props

### Network

The logo of a blockchain network.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `"base" \| "aptos" \| "arbitrum" \| "ethereum" \| "gnosis" \| "optimism-mainnet" \| "sol" \| "sui" \| "zircuit"` |  | Which network, as written in Figma. |
| `label` | `string` |  | Accessible name. Without it the mark is decorative and hidden from assistive tech. |
| `size` | `string \| number` |  | Width and height. A number is treated as px. Defaults to the `--az-mark-size` custom property (set by parent components) or 24px. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-network--playground)
- [All](https://atomize-react-explorer.vercel.app/?path=atoms-network--all): Every mark in the kit.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-network--sizes)

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Network/Network.stories.tsx
