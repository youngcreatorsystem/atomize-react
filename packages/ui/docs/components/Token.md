# Token

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-token)

The logo of a crypto token.

## When and how

- Use it next to a token name, amount or ticker in lists, selectors and balances.
- The mark is decorative by default, because a name almost always sits next to it. When it stands alone, pass label.
- It is 24px unless size, or a parent through --az-mark-size, says otherwise. The artwork keeps its brand colours in every theme.

## Import

```tsx
import { Token } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tokenNames`.

Types: `TokenName`, `TokenProps`.

## Props

### Token

The logo of a crypto token.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` (required) | `"sol" \| "1inch" \| "aave" \| "aixbt" \| "btc" \| "busd" \| "compound" \| "cow" \| "dai" \| "degen" \| "eth" \| "gno" \| "pepe" \| "ripple" \| "trx" \| "uni" \| "usdc" \| "usdt" \| "wbtc" \| "zrc"` |  | Which token, by its ticker as written in Figma. |
| `label` | `string` |  | Accessible name. Without it the mark is decorative and hidden from assistive tech. |
| `size` | `string \| number` |  | Width and height. A number is treated as px. Defaults to the `--az-mark-size` custom property (set by parent components) or 24px. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-token--playground)
- [All](https://atomize-react-explorer.vercel.app/?path=atoms-token--all): Every mark in the kit.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-token--sizes)

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Token/Token.stories.tsx
