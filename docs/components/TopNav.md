# TopNav

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-topnav)

Horizontal navigation between the main sections of a site or an app: a nav landmark holding a list of links. Five sizes; the current item takes one of six active looks, the others are plain or outlined.

## When and how

- Use it for a handful of top-level destinations that fit on one row. It does not wrap, scroll or collapse: on narrow screens swap it for another pattern, such as MobileNav.
- Mark exactly one item as current: it is painted with the active variant and announced as the current page. Give the navigation an aria-label ("Main", "Account") so it can be told apart from other landmarks.
- Items are links. With a router, keep its link component through asChild: <TopNav.Item asChild current><Link to="/">Home</Link></TopNav.Item>. For actions that do not navigate use a Button, and for switching views in place use Tabs.
- An item with only an icon needs an accessible name: pass aria-label.

## Import

```tsx
import { TopNav, TopNavItem } from '@youngcreatorsystem/atomize-react';
```

Also exported: `topNavActiveVariants`, `topNavInactiveVariants`, `topNavSizes`.

Types: `TopNavActiveVariant`, `TopNavInactiveVariant`, `TopNavItemProps`, `TopNavProps`, `TopNavSize`.

## Props

### TopNav

Horizontal navigation between the main sections of a site or an app: a `<nav>` landmark holding a list of links. Five sizes; the current item takes one of six active looks, the others are plain or outlined.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeVariant` | `"default" \| "primary" \| "primary-light" \| "secondary" \| "neutral" \| "naked"` | `primary-light` | How the current item is painted (Figma "Type" `active_*`). `default` is the plain Figma `active`: a raised neutral surface. An item can override it. |
| `aria-label` | `string` |  | Names the landmark for assistive technology, e.g. "Main". Needed as soon as a page holds more than one navigation; `aria-labelledby` works too. |
| `children` | `ReactNode` |  | The destinations: `TopNav.Item` elements, laid out in a row. |
| `inactiveVariant` | `"default" \| "outlined"` | `default` | How the other items are painted (Figma "Type" `inactive` or `inactive_outlined`). An item can override it. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Height, paddings, radius and type scale of the items, and the gap between them. |

### TopNavItem

One destination of a `TopNav`: a link inside a list item. The ref, `className` and every other attribute go to the link.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeVariant` | `"default" \| "primary" \| "primary-light" \| "secondary" \| "neutral" \| "naked"` |  | Overrides the navigation's `activeVariant` for this item. |
| `asChild` | `boolean` | `false` | Render the single child element instead of an `<a>`, keeping the item's look and props. Use it for router links: `<TopNav.Item asChild current><Link to="/">Home</Link></TopNav.Item>`. |
| `children` | `ReactNode` |  | Primary label. With `asChild`, the single link element to render, wrapping the label. |
| `current` | `boolean` | `false` | Marks the item as the page the user is on (Figma "Type" `active_*`): it is painted with the active variant and exposed as `aria-current="page"`. |
| `imageSrc` | `string` |  | URL of a round image shown before the label (avatar, logo…). |
| `inactiveVariant` | `"default" \| "outlined"` |  | Overrides the navigation's `inactiveVariant` for this item. |
| `leftIcon` | `ReactNode` |  | Icon before the label. Sized by the item; pass an `Icon*` component. |
| `rightIcon` | `ReactNode` |  | Icon after the label. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the label, e.g. a count. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-topnav--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-topnav--sizes): xs 24px, sm 32px, md 40px, lg 48px, xl 56px. Paddings, radius, icon size, type scale and the gap between items follow.
- [Item content](https://atomize-react-explorer.vercel.app/?path=molecules-topnav--item-content): Every part of an item is optional: icon or image before the label, secondary text, icon after it. An icon-only item takes its name from aria-label.
- [Mixed items](https://atomize-react-explorer.vercel.app/?path=molecules-topnav--mixed-items): An item can override the variants of the navigation, e.g. one outlined entry next to plain ones.
- [As router link](https://atomize-react-explorer.vercel.app/?path=molecules-topnav--as-router-link): asChild keeps the link component of a router and its client-side navigation while looking like an item.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/TopNav/TopNav.stories.tsx
