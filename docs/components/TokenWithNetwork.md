# TokenWithNetwork

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-tokenwithnetwork)

A token with the network it lives on in a small badge over its bottom end corner, in five sizes.

## When and how

- Use it wherever the same token exists on several networks and the difference matters: balances, token selectors, bridge and swap forms.
- The token is the child and the network goes in the network prop: <TokenWithNetwork network={<Network name="base" />}><Token name="usdc" /></TokenWithNetwork>. The component sizes both, so leave size off the marks.
- Without a network the token stands alone at the same size, which keeps a column of tokens aligned when only some of them need a badge.
- The marks are decorative by default, because the token and network names are almost always written next to them. When the mark stands alone, give Token and Network a label, or name the whole thing with role="img" and aria-label.

## Import

```tsx
import { TokenWithNetwork } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tokenWithNetworkSizes`.

Types: `TokenWithNetworkProps`, `TokenWithNetworkSize`.

## Props

### TokenWithNetwork

A token with the network it lives on in a small badge over its bottom end corner, in five sizes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The token, e.g. `<Token name="usdc" />`. Sized by the component. |
| `network` | `ReactNode` |  | The network the token lives on, e.g. `<Network name="base" />`, drawn in a round badge over the bottom end corner (Figma "Show_icon"). Sized by the component. Without it the token stands alone. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Size of the token, with the badge that follows it: xs 28px, sm 32px, md 36px, lg 40px, xl 44px. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-tokenwithnetwork--playground): The size is editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-tokenwithnetwork--sizes): The token grows 4px a step, from 28 to 44px. The badge has three sizes: 14px at xs and sm, 16px at md and lg, 20px at xl.
- [Compositions](https://atomize-react-explorer.vercel.app/?path=molecules-tokenwithnetwork--compositions): Any token with any network, and the same token without a badge (Figma "Show_icon" off).

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/TokenWithNetwork/TokenWithNetwork.stories.tsx
