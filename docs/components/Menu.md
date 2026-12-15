# Menu

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-menu)

A list of actions that opens from a trigger: the Figma Dropmenu panel with ListItem rows, an optional search field and separators.

## When and how

- Compose it from Menu, Menu.Trigger, Menu.Content, Menu.Item and Menu.Separator. The trigger wraps one button-like element (Button, IconButton), which keeps its own look and receives the menu behaviour.
- Use it for actions and navigation. To pick a value that a form submits, use Select.
- Menu.Item takes the slots of ListItem (icon, image, description, trailing text, tags) and calls onSelect when chosen; the menu then closes. With asChild it renders a link.
- Enter, Space and Arrow Down open it from the trigger; the arrow keys, Home and End move through the items, typing jumps to an item, Escape closes it and gives focus back to the trigger.
- search puts a field above the items, as Figma draws it. Filtering is yours: render the items that match. Arrow Down moves from the field to the first item, Arrow Up on the first item moves back.
- The menu is named by its trigger. Give Menu.Content an aria-label when the trigger does not describe it, such as an icon-only button.
- Figma draws only plain rows: there are no checkbox items, radio items or group labels.

## Import

```tsx
import { Menu, MenuContent, MenuItem, MenuPanel, MenuSeparator, MenuTrigger } from '@youngcreatorsystem/atomize-react';
```

Also exported: `menuAligns`, `menuSides`.

Types: `MenuAlign`, `MenuContentProps`, `MenuItemProps`, `MenuPanelProps`, `MenuProps`, `MenuSeparatorProps`, `MenuSide`, `MenuTriggerProps`.

## Props

### Menu

A list of actions that opens from a trigger: `Menu`, `Menu.Trigger`, `Menu.Content`, `Menu.Item` and `Menu.Separator`. Radix DropdownMenu gives it focus management, arrow-key navigation, typeahead and dismissal; the rows are `ListItem`s.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | `Menu.Trigger` and `Menu.Content`. |
| `defaultOpen` | `boolean` |  | Whether the menu starts open, when uncontrolled. |
| `dir` | `"ltr" \| "rtl"` |  | Reading direction, for the arrow keys and the placement. Inherited from Radix's `Direction.Provider` when not set. |
| `modal` | `boolean` |  | While open, keeps the rest of the page out of reach: no scrolling and no interaction outside the menu, and assistive technology only sees the menu. Turn it off to leave the page usable around the open menu. |
| `onOpenChange` | `((open: boolean) => void)` |  | Called when the menu opens or closes. |
| `open` | `boolean` |  | Controlled open state. Pair it with `onOpenChange`. |

### MenuContent

The panel with the items, rendered in a portal and positioned next to the trigger. Name it with `aria-label` when the trigger's own name does not describe it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"center" \| "start" \| "end"` |  | How the menu lines up with the trigger along that side. |
| `alignOffset` | `number` |  | Shift from the `start` or `end` alignment, in pixels. |
| `avoidCollisions` | `boolean` |  | Flips the side and shifts the menu to keep it inside the viewport. |
| `children` | `ReactNode` |  | The items: `Menu.Item` and `Menu.Separator`. They scroll when they do not fit. |
| `collisionPadding` | `number \| Partial<Record<"left" \| "right" \| "top" \| "bottom", number>>` |  | Distance to keep from the edges of the viewport when avoiding collisions, in pixels. |
| `container` | `Element \| DocumentFragment \| null` |  | Element the menu is portalled into. Defaults to `document.body`. |
| `loop` | `boolean` |  | Makes the arrow keys wrap from the last item to the first and back. |
| `search` | `ReactNode` |  | Field shown above the items (Figma "Search"), typically a small `Input` with a search icon and an `aria-label`. It stays in place while the items scroll. Filtering is up to you: render the items that match. From the field, Arrow Down moves to the first item; Arrow Up on the first item moves back. |
| `side` | `"left" \| "right" \| "top" \| "bottom"` |  | Side of the trigger the menu opens on. It flips when there is no room. |
| `sideOffset` | `number` |  | Distance from the trigger, in pixels. |

### MenuItem

An action of the menu, drawn as a `ListItem`: icon or image, text, description, trailing text, icons and tags. With `asChild` it renders its single child instead, e.g. a link.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `asChild` | `boolean` |  | Render the single child element instead of a `<div>`, keeping the row's look and content: `<ListItem asChild><a href="…">Profile</a></ListItem>`. The child's own children become the primary text. Use it for links, buttons and `<li>` elements. |
| `children` | `ReactNode` |  | Primary text. |
| `description` | `ReactNode` |  | Second line under the primary text. It wraps when it does not fit. |
| `descriptionIcon` | `ReactNode` |  | Icon before the description. Sized by the row; pass an `Icon*` component. |
| `disabled` | `boolean` | `false` | Skips the item with the keyboard and the pointer, and paints it as unavailable. |
| `imageSrc` | `string` |  | URL of a round image shown before the text (Figma "Lead_item"). Decorative. |
| `lead` | `ReactNode` |  | Any other mark in the place of the image, e.g. an `Avatar`, a `Token`, a `Wallet` or a `Logo`. `Token`, `Network` and `Wallet` are sized by the row. |
| `leadSize` | `"sm" \| "md" \| "lg"` |  | Size of the image and of the marks in `lead` (Figma "Lead_item_sm", "Lead_item_md", "Lead_item_lg"). The three steps scale with the row. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized and coloured by the row; pass an `Icon*` component. |
| `onSelect` | `((event: Event) => void)` |  | Called when the item is chosen, with the pointer or the keyboard. The menu then closes; call `event.preventDefault()` to keep it open. |
| `right` | `ReactNode` |  | Other content at the end of the row, after the icons: a `Tag`, a shortcut. A menu item is one control: nothing interactive goes inside it. |
| `rightIcon` | `ReactNode` |  | Icon, or icons, at the end of the row (Figma "Right_icon_1…3"). Sized and coloured by the row; pass `Icon*` components, in a fragment when more than one. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the primary text, on the same line. |
| `textValue` | `string` |  | Text used for typeahead, when it should differ from what the item shows. By default the whole text of the row. |
| `trailDescription` | `ReactNode` |  | Second line of the trailing group. |
| `trailDescriptionIcon` | `ReactNode` |  | Icon before the trailing description. Sized by the row; pass an `Icon*` component. |
| `trailPrimaryText` | `ReactNode` |  | Primary text of the group aligned to the end of the row, e.g. an amount. |
| `trailSecondaryText` | `ReactNode` |  | Quieter text shown after the trailing primary text, on the same line. |
| `variant` | `"list" \| "menu"` |  | `menu` is the look Figma's Dropmenu gives the rows it holds, in a menu, a select or a panel of links: 8px above and below whatever the size, and rounded corners. `Menu` and `Select` set it on their items. |

### MenuPanel

The panel of a menu on its own, in the flow of the page: the surface, the optional search field and the list. For a picture of the component, or for a panel you open and place yourself. It has no menu role and no keyboard behaviour: its rows are whatever you render them as (links, buttons). For a menu that opens from a trigger, use `Menu`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The rows: `ListItem`s with `variant="menu"`, and `Divider`s between groups. |
| `search` | `ReactNode` |  | A field above the rows (Figma "Search"): an `Input` in size `sm`. |

### MenuSeparator

A line between two groups of items (Figma "Divider_horizontal", rounded ends).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `align` | `"top" \| "center" \| "bottom"` |  | Where the 1px line sits inside the 8px the divider occupies: `top`, `center` or `bottom` when horizontal, `left`, `center` or `right` when vertical (`left` is the start side, so it mirrors in right-to-left layouts). |
| `ends` | `"pointed" \| "rounded"` | `rounded` | Shape of the two ends of the line: cut square (`pointed`) or `rounded`. |

### MenuTrigger

Wraps the element that opens the menu.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` (required) | `ReactElement<unknown, string \| JSXElementConstructor<any>>` |  | The element that opens the menu: a single `Button`, `IconButton` or other button-like element. It is rendered as is and receives the trigger behaviour and ARIA attributes. |
| `disabled` | `boolean` | `false` | Prevents the trigger from opening the menu. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-menu--playground): The props of the root, editable from the Controls panel. Placement lives on Menu.Content: see the Placement story.
- [Account menu](https://atomize-react-explorer.vercel.app/?path=molecules-menu--account-menu): The Figma Dropmenu: a profile row, the search field, rows with icons, a tag, a separator. The panel is 320px wide.
- [Items](https://atomize-react-explorer.vercel.app/?path=molecules-menu--items): Menu.Item is a ListItem: icon, image, secondary text, description, trailing text, icons and tags. Disabled items are skipped.
- [With search](https://atomize-react-explorer.vercel.app/?path=molecules-menu--with-search): A field above the items that stays in place while they scroll. Type to filter, Arrow Down to reach the items.
- [Separators](https://atomize-react-explorer.vercel.app/?path=molecules-menu--separators): Menu.Separator is the Divider Figma draws between groups, with rounded ends.
- [Scrolling](https://atomize-react-explorer.vercel.app/?path=molecules-menu--scrolling): The menu never grows past the room around the trigger: the items scroll, with the Scroller scrollbar Figma draws at the edge.
- [Triggers](https://atomize-react-explorer.vercel.app/?path=molecules-menu--triggers): Any button-like element opens a menu. An icon-only trigger names itself with aria-label, and the menu too.
- [Links](https://atomize-react-explorer.vercel.app/?path=molecules-menu--links): With asChild an item renders its child: a link keeps its href and gets the row and the menu behaviour.
- [Placement](https://atomize-react-explorer.vercel.app/?path=molecules-menu--placement): Figma does not draw where the menu opens. Radix places it: under the trigger and centred by default, flipping and shifting to stay in the viewport. side, align and sideOffset on Menu.Content change that.
- [Panel on its own](https://atomize-react-explorer.vercel.app/?path=molecules-menu--panel-on-its-own): MenuPanel is the surface of the menu in the flow of the page: for a picture of the component, or a panel you open and place yourself. It has no menu role or keyboard behaviour; its rows are ListItems with variant="menu", rendered as links or buttons.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=molecules-menu--controlled): open and onOpenChange keep the state outside; onSelect reports the chosen item.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Menu/Menu.stories.tsx
