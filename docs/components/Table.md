# Table

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-table)

A data table on a raised surface: a real <table> of TableCells that scrolls inside the surface when it does not fit, with a header that stays in place and an optional Pagination under it.

## When and how

- Use it for sets of records that are compared column by column. Build it with Table.Head, Table.Body and Table.Row, and fill the rows with TableCell: the cells of Table.Head are column headers without being told; set scope="row" on the body cell that names its row.
- Name every table: caption renders a visually hidden <caption>, since Figma draws none; aria-label and aria-labelledby (a heading above the table) work too, and go to the <table>.
- size is the size of the body cells, which take it from the table; a size on a cell still wins. lg is the table Figma draws, with rows 56px tall. md is not drawn inside a table: its cells keep their own paddings.
- The table scrolls inside its surface. Columns that do not fit scroll sideways; give the surface a height or a max-height (className or style) and the rows scroll under the header. While it scrolls, the area is a named, focusable region, so it can be scrolled from the keyboard.
- pagination takes a Pagination and keeps it under the rows, outside the scrolling area. Sorting, selection and row actions are yours: the cells take the controls and the headers take aria-sort.

## Import

```tsx
import { Table, TableBody, TableHead, TableRow } from '@youngcreatorsystem/atomize-react';
```

Also exported: `tableSizes`.

Types: `TableBodyProps`, `TableHeadProps`, `TableProps`, `TableRowProps`, `TableSize`.

## Props

### Table

A data table on a raised surface: a real `<table>` of `TableCell`s that scrolls inside the surface when it does not fit, with a header that stays in place and an optional `Pagination` under it. Build it with `Table.Head`, `Table.Body` and `Table.Row`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-label` | `string` |  | Names the table when there is no `caption`. Goes to the `<table>`. |
| `aria-labelledby` | `string` |  | Id of the element that names the table, e.g. a heading above it. Goes to the `<table>`. |
| `caption` | `ReactNode` |  | Names the table: rendered as its `<caption>`, which Figma does not draw, so it is visually hidden. Every table needs a name: this, `aria-label` or `aria-labelledby`. |
| `children` | `ReactNode` |  | The sections of the table: a `Table.Head` and one or more `Table.Body`. |
| `pagination` | `ReactNode` |  | Content under the table, outside the scrolling area: a `Pagination` (Figma "Pagination"). It keeps its place while the rows scroll. |
| `size` | `"md" \| "lg"` | `lg` | Size of the `TableCell`s in the body: the cells take it from the table. `lg` is the table Figma draws: rows 56px tall whatever they hold, with the content centred. Figma draws no table of `md` cells: there the cells keep their own paddings and a row is as tall as its tallest cell. |

### TableBody

The rows of data: a `<tbody>`. The line under its last row is not drawn.

No props of its own.

### TableHead

The header rows: a `<thead>`. It stays in place while the body scrolls under it, and its `TableCell`s are column headers without being told.

No props of its own.

### TableRow

One row: a `<tr>` holding `TableCell`s.

No props of its own.

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-table--playground): The table Figma draws, with its pagination. Every prop is editable from the Controls panel.
- [With pagination](https://atomize-react-explorer.vercel.app/?path=organisms-table--with-pagination): Figma Pagination=true: the pagination sits under the rows, outside the scrolling area, and drives the rows shown.
- [Scrolling](https://atomize-react-explorer.vercel.app/?path=organisms-table--scrolling): Figma Scroller=true. With a max-height the rows scroll under the header; columns that do not fit scroll sideways. While it scrolls, the area can be focused and scrolled with the arrow keys.
- [Loading](https://atomize-react-explorer.vercel.app/?path=organisms-table--loading): TableCell draws the loading state: the table keeps its header and the height of its rows while the data arrives.
- [Selectable rows](https://atomize-react-explorer.vercel.app/?path=organisms-table--selectable-rows): A composition: a checkbox in the first cell of each row and in the header. Figma draws no selected look for a row.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Table/Table.stories.tsx
