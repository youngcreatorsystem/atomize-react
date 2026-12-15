# Sidebar

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-sidebar)

The side panel of an app: a header with the brand and the control that collapses it, the main actions, sections of navigation that scroll, and a footer with secondary links, the theme switch and the profile. Collapsed, it becomes a 64px rail of icons.

## When and how

- Use it as the main navigation of an app, beside the content. It is 304px wide, 64px collapsed, and fills the height of what holds it: put it in a flex or grid shell that has a height.
- Fill it with Sidebar.Section (a heading over a group of links) and Sidebar.Item. Give every item a leftIcon: on the rail the icon is all that is drawn, while the label stays its accessible name. Mark one item as current.
- actions takes Sidebar.Action, which is a full-width button and turns into an icon button on the rail. footer is pinned to the bottom: a section without heading (name it with aria-label) and Sidebar.Theme. profile sits under it.
- It collapses on its own (defaultCollapsed), or is driven with collapsed and onCollapsedChange. The control is the icon button of the header; on the rail the header itself expands the sidebar. useSidebar gives your own content the state.
- The sidebar is a complementary landmark named "Sidebar" and each section is a navigation landmark named by its heading. Translate the built-in names with aria-label, collapseLabel, expandLabel and the label of Sidebar.Theme.
- Figma draws no mobile layout: below the tablet breakpoint, collapse it or move it into a drawer of your own.

## Import

```tsx
import { Sidebar, SidebarAction, SidebarItem, SidebarSection, SidebarTheme } from '@youngcreatorsystem/atomize-react';
```

Also exported: `useSidebar`.

Types: `SidebarActionProps`, `SidebarItemProps`, `SidebarProps`, `SidebarSectionProps`, `SidebarState`, `SidebarThemeProps`.

## Props

### Sidebar

The side panel of an app: a header with the brand and the control that collapses it, the main actions, sections of navigation that scroll, and a footer with secondary links, the theme switch and the profile. Collapsed, it becomes a rail of icons. It is a complementary landmark; each section is a navigation landmark.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actions` | `ReactNode` |  | The main actions, under the header (Figma "CTAs"): one or more `Sidebar.Action`, which turn into icon buttons on the rail. |
| `activeVariant` | `"default" \| "primary" \| "primary-light" \| "secondary" \| "tertiary" \| "neutral"` | `tertiary` | How the current item of every section is painted. Figma draws the sidebar with `tertiary`; an item can override it. |
| `aria-label` | `string` | `Sidebar` | Names the landmark for assistive technology. |
| `children` | `ReactNode` |  | The navigation: `Sidebar.Section` elements. It scrolls when it does not fit. |
| `collapsed` | `boolean` |  | Whether the sidebar is reduced to its rail, when controlled (Figma "State"). Use with `onCollapsedChange`. |
| `collapseIcon` | `ReactNode` | `<IconPanel />` | Icon of the button that collapses the sidebar. Figma leaves the placeholder there; the panel icon by default. Without a `logo` it also stands in for the mark on the rail. |
| `collapseLabel` | `string` | `Collapse sidebar` | Accessible name of the button that collapses the sidebar. |
| `defaultCollapsed` | `boolean` | `false` | Whether the sidebar starts reduced to its rail, when uncontrolled. |
| `expandLabel` | `string` | `Expand sidebar` | Accessible name of the button that expands the rail: the header itself. |
| `footer` | `ReactNode` |  | Content pinned to the bottom (Figma "Bottom"): typically a `Sidebar.Section` without a heading and a `Sidebar.Theme`. |
| `logo` | `ReactNode` |  | The brand mark at the start of the header: a `Logomark` with `size="100%"`, an `Avatar`, a `Token`. The sidebar sizes its box: 36px, 28px on the rail. |
| `onCollapsedChange` | `((collapsed: boolean) => void)` |  | Called with the new state when the user collapses or expands the sidebar. |
| `profile` | `ReactNode` |  | The signed-in user, under the footer (Figma "Show_profile"): an `Avatar`, or the trigger of a profile menu. Figma draws it on the rail only; it is rendered in both states, centred. Read `useSidebar` to adapt it. |
| `title` | `ReactNode` |  | The name next to the mark, e.g. the product or the workspace. Not shown on the rail. |

### SidebarAction

A main action of the sidebar (Figma "CTAs"): a full-width `Button` with the icon after its label, and an `IconButton` with the same icon on the rail. The ref and every button attribute go to the button.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` (required) | `ReactNode` |  | Label of the button. On the rail it becomes the accessible name, when it is a string. |
| `icon` (required) | `ReactNode` |  | Icon after the label, and the only content of the button on the rail. Pass an `Icon*` component. |
| `aria-label` | `string` |  | Accessible name on the rail, when the label is not a plain string. Expanded, the visible label is the name and this is not applied. |
| `variant` | `"flat" \| "primary" \| "primary-light" \| "secondary" \| "tertiary" \| "quaternary" \| "neutral" \| "primary-flat"` | `primary` | Visual emphasis. Figma draws the action as `primary`. |

### SidebarItem

One destination: a `SidebarNav.Item` that follows the sidebar. Expanded, it is the item as it is. On the rail it draws only its `leftIcon`, and keeps the label, the secondary text and the tag in its accessible name. An item without an icon keeps its label, cut to the width of the rail.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeVariant` | `"default" \| "primary" \| "primary-light" \| "secondary" \| "tertiary" \| "neutral"` |  | Overrides the navigation's `activeVariant` for this item. |
| `asChild` | `boolean` | `false` | Render the single child element instead of an `<a>`, keeping the item's look and props. Use it for router links: `<SidebarNav.Item asChild current><Link to="/">Home</Link></SidebarNav.Item>`. |
| `children` | `ReactNode` |  | Primary label. With `asChild`, the single link element to render, wrapping the label. |
| `current` | `boolean` |  | Marks the item as the page the user is on (Figma "Type" `active_*`): it is painted with the active variant and exposed as `aria-current="page"`. |
| `leftIcon` | `ReactNode` |  | Icon before the label. Sized by the item; pass an `Icon*` component. |
| `rightIcon` | `ReactNode` |  | Icon at the end of the row, before the tag. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the label. |
| `tag` | `ReactNode` |  | Content of a `Tag` at the end of the row, e.g. a count or "New". The item picks the tag's size and variant, as Figma does for each size and look. |

### SidebarSection

A group of destinations: an optional heading over a `SidebarNav`, which is a navigation landmark named by the heading. The ref, `className` and other attributes go to the wrapper; `aria-label` and `aria-labelledby` to the navigation.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` |  | Names the navigation of a section without a `heading`, e.g. "Support". |
| `aria-labelledby` | `string` |  | Id of the element that names the navigation, instead of the heading. |
| `children` | `ReactNode` |  | The destinations: `Sidebar.Item` elements. |
| `heading` | `ReactNode` |  | Heading of the group, e.g. "General". It names the navigation; on the rail it is hidden visually and keeps its room, so the items do not move. |

### SidebarTheme

The theme switch of the footer (Figma "Theme"): a label and a small `Switcher`, which is a radio group named by the label. On the rail only the selected option is drawn, as in Figma: expand the sidebar to change it.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | The options: `Switcher.Item` elements, as direct children, typically with an icon and an `aria-label` each. On the rail only the selected one is drawn. |
| `defaultValue` | `string` |  | Value of the option selected at first, when uncontrolled. |
| `disabled` | `boolean` |  | Disables every option. |
| `form` | `string` |  | Id of the form the switcher belongs to, when it is rendered outside of it. |
| `label` | `ReactNode` | `Theme` | Text before the switcher. It names the group of options, also on the rail, where it is not shown. |
| `name` | `string` |  | Name the selected value is submitted under, inside a form. |
| `onValueChange` | `((value: string) => void)` |  | Called with the value of the option the user selects. |
| `value` | `string` |  | Value of the selected option, when controlled. Use with `onValueChange`. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-sidebar--playground): The sidebar Figma draws, with every slot filled. Every prop is editable from the Controls panel.
- [Expanded](https://atomize-react-explorer.vercel.app/?path=organisms-sidebar--expanded): Figma State=expanded: 304px wide. The header holds the mark, the name and the button that collapses the sidebar.
- [Collapsed](https://atomize-react-explorer.vercel.app/?path=organisms-sidebar--collapsed): Figma State=collapsed: a 64px rail. Items and actions keep only their icon, the headings keep their room, the theme switch shows the selected option, and the header expands the sidebar.
- [Without actions and profile](https://atomize-react-explorer.vercel.app/?path=organisms-sidebar--without-actions-and-profile): Figma booleans CTAs and Show_profile: the actions and the profile are slots, rendered when they are filled. Here both are empty.
- [Controlled](https://atomize-react-explorer.vercel.app/?path=organisms-sidebar--controlled): collapsed and onCollapsedChange keep the state in the parent: here a button of the page changes it too.
- [Overflow](https://atomize-react-explorer.vercel.app/?path=organisms-sidebar--overflow): When the sections do not fit, they scroll between the header and the footer, which keep their place.
- [Custom content](https://atomize-react-explorer.vercel.app/?path=organisms-sidebar--custom-content): asChild keeps the link component of a router on the items, and useSidebar lets your own profile follow the state.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Sidebar/Sidebar.stories.tsx
