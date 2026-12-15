# TokenWithIcon

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-tokenwithicon)

A token with an icon in a small badge over its bottom end corner, in five sizes.

## When and how

- Use the badge to say something about the token in this place: locked, staked, sent, favourite. For the network a token lives on use TokenWithNetwork, which draws the same badge around a Network.
- The token is the child and the icon goes in the icon prop: <TokenWithIcon icon={<IconLock />}><Token name="eth" /></TokenWithIcon>. The badge sizes and colours the icon; the component sizes the token.
- The icon is decorative by default. When it carries information that is not written next to the token, give it a label (<IconLock label="Locked" />).
- Without an icon the token stands alone at the same size.

## Import

```tsx
import { TokenWithIcon } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tokenWithIconSizes`.

Types: `TokenWithIconProps`, `TokenWithIconSize`.

## Props

### TokenWithIcon

A token with an icon in a small badge over its bottom end corner, in five sizes: what is happening to the token, or what kind of token it is.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The token, e.g. `<Token name="usdc" />`. Sized by the component. |
| `icon` | `ReactNode` |  | Icon drawn in a round badge over the bottom end corner of the token (Figma "Show_icon"); pass an `Icon*` component, sized and coloured by the badge. Without it the token stands alone. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` |  | Size of the token, with the badge that follows it: xs 28px, sm 32px, md 36px, lg 40px, xl 44px. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-tokenwithicon--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-tokenwithicon--sizes): The token grows 4px a step, from 28 to 44px. The badge has three sizes: 14px at xs and sm, 16px at md and lg, 20px at xl.
- [Compositions](https://atomize-react-explorer.vercel.app/?path=molecules-tokenwithicon--compositions): Any icon of the set, and the same token without a badge (Figma "Show_icon" off).

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/TokenWithIcon/TokenWithIcon.stories.tsx
