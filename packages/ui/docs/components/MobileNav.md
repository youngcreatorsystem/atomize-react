# MobileNav

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-mobilenav)

Bottom navigation for small screens: a nav landmark holding a row of links that share the width equally, each an icon above a short label. Docked or floating, with six looks for the current item.

## When and how

- Use it for the three to six top-level destinations of a mobile layout. The items share the width equally and their labels are cut with an ellipsis, so keep labels to one short word.
- The default bar is docked to the bottom of the screen and draws the home indicator of the device, as in Figma; turn homeIndicator off where the system draws its own. The floating bar is a detached pill. Neither positions itself: place it with your layout.
- Mark exactly one item as current: it is painted with the active variant and announced as the current page. Give the navigation an aria-label ("Main") so it can be told apart from other landmarks.
- Items are links. With a router, keep its link component through asChild: <MobileNav.Item asChild current><Link to="/">Home</Link></MobileNav.Item>. An item with only an icon needs an aria-label.

## Import

```tsx
import { MobileNav, MobileNavItem } from '@youngcreatorsystem/atomize-react';
```

Also exported: `mobileNavActiveVariants`, `mobileNavDefaultSizes`, `mobileNavSizes`, `mobileNavVariants`.

Types: `MobileNavActiveVariant`, `MobileNavDefaultSize`, `MobileNavItemProps`, `MobileNavProps`, `MobileNavSize`, `MobileNavVariant`.

## Props

### MobileNav

Bottom navigation for small screens: a `<nav>` landmark holding a row of links that share the width equally, each an icon above a short label. Docked (`default`) or detached (`floating`), with six looks for the current item.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeVariant` | `"default" \| "primary" \| "primary-light" \| "neutral" \| "naked" \| "primary-naked"` | `default` | How the current item is painted (Figma "Type" `active_*`). `default` is the plain Figma `active`: a raised neutral surface. An item can override it. |
| `aria-label` | `string` |  | Names the landmark for assistive technology, e.g. "Main". Needed as soon as a page holds more than one navigation; `aria-labelledby` works too. |
| `children` | `ReactNode` |  | The destinations: `MobileNav.Item` elements, sharing the width equally. |
| `homeIndicator` | `boolean` | `true` | Draws the home indicator of the device under the items, as Figma does for the `default` variant. Turn it off where the system draws its own. |
| `size` | `"md" \| "lg"` | `lg` | Size of the items and radius of the bar. The `default` variant only exists in `lg`. |
| `variant` | `"default" \| "floating"` | `default` | Shape of the bar (Figma "Type"). `default` is docked to the bottom of the screen, with room for the home indicator; `floating` is a detached pill. |

### MobileNavItem

One destination of a `MobileNav`: a link inside a list item, with an icon or an image above a short label. The ref, `className` and every other attribute go to the link.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeVariant` | `"default" \| "primary" \| "primary-light" \| "neutral" \| "naked" \| "primary-naked"` |  | Overrides the navigation's `activeVariant` for this item. |
| `asChild` | `boolean` | `false` | Render the single child element instead of an `<a>`, keeping the item's look and props. Use it for router links: `<MobileNav.Item asChild current><Link to="/">Home</Link></MobileNav.Item>`. |
| `children` | `ReactNode` |  | Label under the icon. With `asChild`, the single link element to render, wrapping the label. |
| `current` | `boolean` | `false` | Marks the item as the page the user is on (Figma "Type" `active_*`): it is painted with the active variant and exposed as `aria-current="page"`. |
| `icon` | `ReactNode` |  | Icon above the label. Sized by the item; pass an `Icon*` component. |
| `imageSrc` | `string` |  | URL of a round image shown above the label (avatar, logo…). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-mobilenav--playground): Every prop, editable from the Controls panel.
- [Bars](https://atomize-react-explorer.vercel.app/?path=molecules-mobilenav--bars): The two Figma types. Default is docked, 104px tall with the home indicator, and only exists in lg; floating is a pill in md (58px) or lg (64px).
- [Item content](https://atomize-react-explorer.vercel.app/?path=molecules-mobilenav--item-content): Icon, image and label are all optional. An icon-only item takes its name from aria-label and stays as tall as the others.
- [As router link](https://atomize-react-explorer.vercel.app/?path=molecules-mobilenav--as-router-link): asChild keeps the link component of a router and its client-side navigation while looking like an item.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/MobileNav/MobileNav.stories.tsx
