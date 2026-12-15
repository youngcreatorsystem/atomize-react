# TableCell

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-tablecell)

A cell of a table: the content of a ListItem in a <td>, or a <th> for headers, with the line under it. Two body sizes, a header type and a loading state.

## When and how

- Use it inside a <tr> of a <table>: it renders the cell element itself. Inside a Table it takes its size from the table, and the cells of Table.Head are headers without being told; in a <table> of your own, set size and type on each cell.
- type="header" is a column header: a <th scope="col"> with quieter text. For the cell that names its row, keep the default type and set scope="row": it becomes a <th scope="row"> that looks like a body cell.
- The content slots are the ones of ListItem: a lead control, an icon or image, the text group, a trailing text group aligned to the end, then icons, tags and actions. A header draws only the first line of text, without the trailing group.
- Figma defines no alignment for a cell: the content starts at the start of the cell, and the text group pushes the trailing text group to the end.
- loading swaps the content for the placeholder and sets aria-busy; keep passing the primary text so assistive technology still reads it.
- Every native cell attribute (colSpan, rowSpan, headers, aria-sort…) and the ref go to the <td> or <th>.

## Import

```tsx
import { TableCell } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tableCellScopes`, `tableCellSizes`, `tableCellTypes`.

Types: `TableCellProps`, `TableCellScope`, `TableCellSize`, `TableCellType`.

## Props

### TableCell

A cell of a table: the content of a `ListItem` (lead control, icon, image, two text groups, icons, tags and actions) in a `<td>`, or a `<th>` for headers, with the line under it. Two sizes, a header type and a loading state. Put it in a `<tr>` of a `<table>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `ReactNode` |  | Primary text. |
| `description` | `ReactNode` |  | Second line under the primary text. It wraps when it does not fit. |
| `descriptionIcon` | `ReactNode` |  | Icon before the description. Sized by the row; pass an `Icon*` component. |
| `imageSrc` | `string` |  | URL of a round image shown before the text (Figma "Lead_item"). Decorative. |
| `lead` | `ReactNode` |  | Any other mark in the place of the image, e.g. an `Avatar`, a `Token`, a `Wallet` or a `Logo`. `Token`, `Network` and `Wallet` are sized by the row. |
| `leadAction` | `ReactNode` |  | Control at the very start of the row (Figma "Lead_action"), e.g. a `Checkbox`, a `Radio` or a `Toggle`. Give it an accessible name. |
| `leadSize` | `"sm" \| "md" \| "lg"` | `md` | Size of the image and of the marks in `lead` (Figma "Lead_item_sm", "Lead_item_md", "Lead_item_lg"). The three steps scale with the row. |
| `leftIcon` | `ReactNode` |  | Icon before the text. Sized and coloured by the row; pass an `Icon*` component. |
| `loading` | `boolean` | `false` | Shows the placeholder Figma draws while the data loads, in the place of the content, and sets `aria-busy`. The content slots are not rendered, except the primary text, which stays available to assistive technology: keep passing the name of a loading header, so the column is still named. |
| `right` | `ReactNode` |  | Other content at the end of the row, after the icons: `Tag`s, an `IconButton`, a `Button` (Figma "Tag_1", "Tag_2", "Icon_button", "Button"). |
| `rightIcon` | `ReactNode` |  | Icon, or icons, at the end of the row (Figma "Right_icon_1…3"). Sized and coloured by the row; pass `Icon*` components, in a fragment when more than one. |
| `scope` | `"row" \| "rowgroup" \| "col" \| "colgroup"` |  | What the cell is a header for. A `header` cell is `col` unless told otherwise. Set `row` on the body cell that names its row: it becomes a `<th scope="row">` and keeps the look of a body cell. |
| `secondaryText` | `ReactNode` |  | Quieter text shown after the primary text, on the same line. |
| `size` | `"md" \| "lg"` |  | Paddings, gaps, icon and image sizes and type scale of a body cell. A header has one size. Defaults to the `size` of the `Table` around the cell, to `md` on its own. |
| `trailDescription` | `ReactNode` |  | Second line of the trailing group. |
| `trailDescriptionIcon` | `ReactNode` |  | Icon before the trailing description. Sized by the row; pass an `Icon*` component. |
| `trailPrimaryText` | `ReactNode` |  | Primary text of the group aligned to the end of the row, e.g. an amount. |
| `trailSecondaryText` | `ReactNode` |  | Quieter text shown after the trailing primary text, on the same line. |
| `type` | `"default" \| "header"` |  | `default` is a cell of the body, a `<td>`. `header` is a column header, a `<th scope="col">`, with quieter text and smaller icons at the end. Figma draws no description, no trailing text group and only the small lead image in a header: there `description`, `descriptionIcon`, the `trail*` props and `leadSize` are ignored. Defaults to `header` inside a `Table.Head`, to `default` anywhere else. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-tablecell--playground): Every prop, editable from the Controls panel. The cell is rendered in a one-row table, where it is valid.
- [Type default](https://atomize-react-explorer.vercel.app/?path=molecules-tablecell--type-default): Figma Type=default: a cell of the body, a <td>, in the two sizes.
- [Type header](https://atomize-react-explorer.vercel.app/?path=molecules-tablecell--type-header): Figma Type=header: a <th scope="col"> in one size, with low-emphasis text, 14px icons at the end and extra-small controls.
- [Loading](https://atomize-react-explorer.vercel.app/?path=molecules-tablecell--loading): Figma State=loading: two round placeholders and a bar take the place of the content, in the header and in the two body sizes. The cell is marked busy.
- [Lead items](https://atomize-react-explorer.vercel.app/?path=molecules-tablecell--lead-items): The image comes in three sizes that scale with the cell; lead takes any other mark and sizes Token, Network and Wallet the same way.
- [In a table](https://atomize-react-explorer.vercel.app/?path=molecules-tablecell--in-a-table): Header and body cells together: a select-all column, row headers, a select, an amount, a tag, row actions and a loading row.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/TableCell/TableCell.stories.tsx
