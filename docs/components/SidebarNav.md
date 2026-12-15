# SidebarNav

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-sidebarnav)

Vertical navigation for the side of an app: a nav landmark holding a column of links as wide as their container. Four sizes and six looks for the current item, with optional icons, secondary text and a tag.

## When and how

- Use it for the destinations of an app that stay visible while the content changes. It is a flat list: it has no sections, no nesting and no collapsed state of its own, and it takes the width of whatever holds it.
- Mark exactly one item as current: it is painted with the active variant and announced as the current page. Give the navigation an aria-label ("Main", "Workspace") so it can be told apart from other landmarks.
- Items are links. With a router, keep its link component through asChild: <SidebarNav.Item asChild current><Link to="/">Home</Link></SidebarNav.Item>.
- The tag is for a short count or status ("3", "New"): the item sizes and colours it. Long labels are cut with an ellipsis, so keep them short. An item with only an icon needs an aria-label.

## Import

```tsx
import { SidebarNav, SidebarNavItem } from '@youngcreatorsystem/atomize-react';
```

Also exported: `sidebarNavActiveVariants`, `sidebarNavSizes`.

Types: `SidebarNavActiveVariant`, `SidebarNavItemProps`, `SidebarNavProps`, `SidebarNavSize`.

## Props

### SidebarNav

Vertical navigation for the side of an app: a `<nav>` landmark holding a column of links as wide as their container. Four sizes and six looks for the current item, with optional icons, secondary text and a tag.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeVariant` | `"default" \| "primary" \| "primary-light" \| "secondary" \| "tertiary" \| "neutral"` | `primary-light` | How the current item is painted (Figma "Type" `active_*`). `default` is the plain Figma `active`: a raised neutral surface. An item can override it. |
| `aria-label` | `string` |  | Names the landmark for assistive technology, e.g. "Main". Needed as soon as a page holds more than one navigation; `aria-labelledby` works too. |
| `children` | `ReactNode` |  | The destinations: `SidebarNav.Item` elements, stacked in a column. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `md` | Height, paddings, radius and type scale of the items. |

### SidebarNavItem

One destination of a `SidebarNav`: a link inside a list item. The ref, `className` and every other attribute go to the link.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeVariant` | `"default" \| "primary" \| "primary-light" \| "secondary" \| "tertiary" \| "neutral"` |  | Overrides the navigation's `activeVariant` for this item. |
| `asChild` | `boolean` | `false` | Render the single child element instead of an `<a>`, keeping the item's look and props. Use it for router links: `<SidebarNav.Item asChild current><Link to="/">Home</Link></SidebarNav.Item>`. |
| `children` | `ReactNode` |  | Primary label. With `asChild`, the single link element to render, wrapping the label. |
| `current` | `boolean` | `false` | Marks the item as the page the user is on (Figma "Type" `active_*`): it is painted with the active variant and exposed as `aria-current="page"`. |
| `leftIcon` | `ReactNode` |  | Icon before the label. Sized by the item; pass an `Icon*` component. |
| `rightIcon` | `ReactNode` |  | Icon at the end of the row, before the tag. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the label. |
| `tag` | `ReactNode` |  | Content of a `Tag` at the end of the row, e.g. a count or "New". The item picks the tag's size and variant, as Figma does for each size and look. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-sidebarnav--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=molecules-sidebarnav--sizes): sm 32px, md and lg 40px, xl 48px. Radius, icon size, type scale and the size of the tag follow: lg keeps the height of md and grows everything else.
- [Item content](https://atomize-react-explorer.vercel.app/?path=molecules-sidebarnav--item-content): Every part of an item is optional: icon before the label, secondary text, icon and tag at the end of the row. An icon-only item takes its name from aria-label.
- [As router link](https://atomize-react-explorer.vercel.app/?path=molecules-sidebarnav--as-router-link): asChild keeps the link component of a router and its client-side navigation while looking like an item.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/SidebarNav/SidebarNav.stories.tsx
