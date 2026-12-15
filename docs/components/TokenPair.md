# TokenPair

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-tokenpair)

Two overlapping tokens: a trading pair, a liquidity pool, a swap. Five sizes.

## When and how

- Use it where two tokens act as one thing: the two sides of a pool, a market, a swap route. Pass the two Token elements as children, in the order the pair is read (USDC then USDT for USDC/USDT).
- The second token overlaps the first and casts a small shadow on it. The component sizes both, so leave size off the tokens.
- The tokens are decorative by default, because the pair is almost always written next to them ("USDC / USDT"). When the marks stand alone, give each Token a label, or name the pair with role="img" and aria-label.
- It is drawn for two tokens. A single child stands alone; for longer rows of marks use NetworkGroup or WalletGroup.

## Import

```tsx
import { TokenPair } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tokenPairSizes`.

Types: `TokenPairProps`, `TokenPairSize`.

## Props

### TokenPair

Two overlapping tokens: a trading pair, a liquidity pool, a swap. Five sizes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The two tokens, in order, e.g. `<Token name="usdc" /><Token name="usdt" />`. The second overlaps the first and casts a shadow on it. Sized by the component. A single token stands alone (Figma "Show_icon" off). |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Size of the two tokens and how much they overlap: xs 16px, sm 20px, md 24px, lg 32px, xl 40px. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-tokenpair--playground): The size is editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-tokenpair--sizes): 16, 20, 24, 32 and 40px tokens. They overlap by 8px up to md and by 12px at lg and xl.
- [Compositions](https://atomize-react-explorer.vercel.app/?path=molecules-tokenpair--compositions): Any two tokens, and a single one (Figma "Show_icon" off).

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/TokenPair/TokenPair.stories.tsx
