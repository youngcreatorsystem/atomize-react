# Link

Atom · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=atoms-link)

Navigates to another page or place. Two colours and five sizes, with optional icons on either side of the underlined text.

## When and how

- Use a link to go somewhere; use a Button to do something. A link always needs an href, or a router link passed with asChild.
- Pick the size that matches the surrounding text: md sits in paragraph text, xs and sm in captions, lg and xl next to titles.
- The link stays on one line and truncates with an ellipsis when its container is narrower than its text.
- A link with only an icon needs an accessible name: pass aria-label.
- A disabled link has no href, cannot be focused and ignores clicks. Prefer hiding a link that leads nowhere, or explain next to it why it is unavailable.

## Import

```tsx
import { Link } from '@youngcreatorsystem/atomize-react';
```

Also exported: `linkSizes`, `linkVariants`.

Types: `LinkProps`, `LinkSize`, `LinkVariant`.

## Props

### Link

Navigates to another page or place. Two colours and five sizes, with optional icons on either side of the underlined text.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` | `false` | Render the single child element instead of an `<a>`, keeping the link's look and props. Use it for router links: `<Link asChild><RouterLink to="…">…</RouterLink></Link>`. |
| `children` | `ReactNode` |  | Link text. It is underlined; the icons are not. |
| `disabled` | `boolean` | `false` | Shows the link as unavailable and makes it inert: it loses its `href`, leaves the tab order, ignores clicks and is announced as a disabled link. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized by the link; pass an `Icon*` component. |
| `rightIcon` | `ReactNode` |  | Icon after the text. |
| `size` | `"xs" \| "sm" \| "md" \| "lg" \| "xl"` | `md` | Type scale and icon size. The link is as tall as one line of its text. |
| `variant` | `"primary" \| "secondary"` | `primary` | Colour (Figma "Type"): `primary` uses the brand colour, `secondary` the neutral text colour. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=atoms-link--playground): Every prop, editable from the Controls panel.
- [Sizes](https://atomize-react-explorer.vercel.app/?path=atoms-link--sizes): xs 10/16, sm 12/16, md 13/20, lg 15/24, xl 18/24 (font size / line height). Icons are 14, 16, 16, 18 and 20px.
- [Disabled](https://atomize-react-explorer.vercel.app/?path=atoms-link--disabled): Muted text, no underline, not focusable. Both variants look the same.
- [In text](https://atomize-react-explorer.vercel.app/?path=atoms-link--in-text): Inside a sentence the link sits on the baseline of the text around it, icons included.
- [Truncated](https://atomize-react-explorer.vercel.app/?path=atoms-link--truncated): The text never wraps: in a narrow container it ends with an ellipsis and the icons stay.
- [As child](https://atomize-react-explorer.vercel.app/?path=atoms-link--as-child): asChild hands the look to another element, typically the link component of a router. A plain anchor stands in for it here.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Link/Link.stories.tsx
