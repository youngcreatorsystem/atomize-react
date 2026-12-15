import { type TdHTMLAttributes } from 'react';
import { type ListItemContentProps } from '../ListItem/content';
export declare const tableCellTypes: readonly ["default", "header"];
export declare const tableCellSizes: readonly ["md", "lg"];
export declare const tableCellScopes: readonly ["col", "row", "colgroup", "rowgroup"];
export type TableCellType = (typeof tableCellTypes)[number];
export type TableCellSize = (typeof tableCellSizes)[number];
export type TableCellScope = (typeof tableCellScopes)[number];
export interface TableCellProps extends Omit<TdHTMLAttributes<HTMLTableCellElement>, 'children' | 'scope'>, ListItemContentProps {
    /**
     * `default` is a cell of the body, a `<td>`. `header` is a column header, a
     * `<th scope="col">`, with quieter text and smaller icons at the end. Figma
     * draws no description, no trailing text group and only the small lead image
     * in a header: there `description`, `descriptionIcon`, the `trail*` props
     * and `leadSize` are ignored. Defaults to `header` inside a `Table.Head`,
     * to `default` anywhere else.
     */
    type?: TableCellType;
    /**
     * Paddings, gaps, icon and image sizes and type scale of a body cell. A
     * header has one size. Defaults to the `size` of the `Table` around the
     * cell, to `md` on its own.
     */
    size?: TableCellSize;
    /**
     * Shows the placeholder Figma draws while the data loads, in the place of
     * the content, and sets `aria-busy`. The content slots are not rendered,
     * except the primary text, which stays available to assistive technology:
     * keep passing the name of a loading header, so the column is still named.
     */
    loading?: boolean;
    /**
     * What the cell is a header for. A `header` cell is `col` unless told
     * otherwise. Set `row` on the body cell that names its row: it becomes a
     * `<th scope="row">` and keeps the look of a body cell.
     */
    scope?: TableCellScope;
}
/**
 * A cell of a table: the content of a `ListItem` (lead control, icon, image,
 * two text groups, icons, tags and actions) in a `<td>`, or a `<th>` for
 * headers, with the line under it. Two sizes, a header type and a loading
 * state. Put it in a `<tr>` of a `<table>`.
 */
export declare const TableCell: import("react").ForwardRefExoticComponent<TableCellProps & import("react").RefAttributes<HTMLTableCellElement>>;
