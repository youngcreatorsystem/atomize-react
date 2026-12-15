# ListItem

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-listitem)

A row of a list, a menu or a select: a primary text with optional secondary text and description, an icon, image or control at the start, and a trailing text group, icons, tags and actions at the end.

## When and how

- It is the building block of Menu, Select and of any list of entries. On its own it is a plain row: give it meaning with the element you render it as.
- For a row that does something, render a link or a button with asChild: <ListItem asChild><a href="/profile">Profile</a></ListItem>. The hover and pressed states come with it.
- In a panel of links or actions that is not a Menu (an account panel, a popover), use variant="menu": the tighter, rounded rows Figma draws inside a Dropmenu. Menu and Select set it themselves.
- Mark the current entry with active, and say so to assistive technology too (aria-current on a link, aria-pressed on a button).
- Controls placed in a slot (a Checkbox as lead action, a Button at the end) stay independent: do not also make the whole row a link or a button, interactive content cannot be nested.

## Import

```tsx
import { ListItem } from '@youngcreatorsystem/atomize-react';
```

Also exported: `listItemLeadSizes`, `listItemSizes`, `listItemVariants`.

Types: `ListItemContentProps`, `ListItemLeadSize`, `ListItemProps`, `ListItemSize`, `ListItemVariant`.

## Props

### ListItem

A row of a list, a menu or a select: a primary text with optional secondary text and description, an icon, image or control at the start, and a trailing text group, icons, tags and actions at the end. Three sizes.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active` | `boolean` | `false` | Marks the row as the current one (Figma State "active"): the selected entry of a list, the page you are on. It only paints: expose the state too, with `aria-current`, `aria-selected` or `aria-pressed` as fits the element. |
| `asChild` | `boolean` | `false` | Render the single child element instead of a `<div>`, keeping the row's look and content: `<ListItem asChild><a href="…">Profile</a></ListItem>`. The child's own children become the primary text. Use it for links, buttons and `<li>` elements. |
| `children` | `ReactNode` |  | Primary text. |
| `description` | `ReactNode` |  | Second line under the primary text. It wraps when it does not fit. |
| `descriptionIcon` | `ReactNode` |  | Icon before the description. Sized by the row; pass an `Icon*` component. |
| `imageSrc` | `string` |  | URL of a round image shown before the text (Figma "Lead_item"). Decorative. |
| `interactive` | `boolean` |  | Paints the hover and pressed states and shows a pointer cursor. On by default when the row is rendered as another element with `asChild` (a link, a button), off for the plain `<div>`, which does nothing when clicked. |
| `lead` | `ReactNode` |  | Any other mark in the place of the image, e.g. an `Avatar`, a `Token`, a `Wallet` or a `Logo`. `Token`, `Network` and `Wallet` are sized by the row. |
| `leadAction` | `ReactNode` |  | Control at the very start of the row (Figma "Lead_action"), e.g. a `Checkbox`, a `Radio` or a `Toggle`. Give it an accessible name. |
| `leadSize` | `"sm" \| "md" \| "lg"` | `md` | Size of the image and of the marks in `lead` (Figma "Lead_item_sm", "Lead_item_md", "Lead_item_lg"). The three steps scale with the row. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized and coloured by the row; pass an `Icon*` component. |
| `right` | `ReactNode` |  | Other content at the end of the row, after the icons: `Tag`s, an `IconButton`, a `Button` (Figma "Tag_1", "Tag_2", "Icon_button", "Button"). |
| `rightIcon` | `ReactNode` |  | Icon, or icons, at the end of the row (Figma "Right_icon_1…3"). Sized and coloured by the row; pass `Icon*` components, in a fragment when more than one. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the primary text, on the same line. |
| `size` | `"md" \| "lg" \| "xl"` | `md` | Paddings, gaps, icon and image sizes and type scale. |
| `trailDescription` | `ReactNode` |  | Second line of the trailing group. |
| `trailDescriptionIcon` | `ReactNode` |  | Icon before the trailing description. Sized by the row; pass an `Icon*` component. |
| `trailPrimaryText` | `ReactNode` |  | Primary text of the group aligned to the end of the row, e.g. an amount. |
| `trailSecondaryText` | `ReactNode` |  | Quieter text shown after the trailing primary text, on the same line. |
| `variant` | `"list" \| "menu"` | `list` | `menu` is the look Figma's Dropmenu gives the rows it holds, in a menu, a select or a panel of links: 8px above and below whatever the size, and rounded corners. `Menu` and `Select` set it on their items. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-listitem--playground): Every prop, editable from the Controls panel.
- [States](https://atomize-react-explorer.vercel.app/?path=molecules-listitem--states): Default, hover and active. Hover and pressed are painted on interactive rows; active marks the current one.
- [Lead items](https://atomize-react-explorer.vercel.app/?path=molecules-listitem--lead-items): The image comes in three sizes that scale with the row; lead takes any other mark, and sizes Token, Network and Wallet the same way.
- [Actions](https://atomize-react-explorer.vercel.app/?path=molecules-listitem--actions): A control at the start and tags, an icon button or a button at the end.
- [As links](https://atomize-react-explorer.vercel.app/?path=molecules-listitem--as-links): asChild keeps the anchor and its semantics; aria-current marks the page you are on, active paints it.
- [Menu rows](https://atomize-react-explorer.vercel.app/?path=molecules-listitem--menu-rows): variant="menu": what Figma's Dropmenu overrides on the rows it holds, 8px above and below and rounded corners. Menu and Select use it; set it yourself in a panel of your own.
- [In a list](https://atomize-react-explorer.vercel.app/?path=molecules-listitem--in-a-list): Static rows of a <ul>: asChild renders the <li>, without the interactive states.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/ListItem/ListItem.stories.tsx
