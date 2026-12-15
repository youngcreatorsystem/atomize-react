import { type HTMLAttributes, type ReactNode } from 'react';
import { type TableCellSize } from '../TableCell';
/** Sizes of the body rows: the two sizes of a `TableCell`. */
export declare const tableSizes: readonly ["md", "lg"];
export type TableSize = TableCellSize;
export interface TableProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * Size of the `TableCell`s in the body: the cells take it from the table.
     * `lg` is the table Figma draws: rows 56px tall whatever they hold, with the
     * content centred. Figma draws no table of `md` cells: there the cells keep
     * their own paddings and a row is as tall as its tallest cell.
     */
    size?: TableSize;
    /**
     * Names the table: rendered as its `<caption>`, which Figma does not draw, so
     * it is visually hidden. Every table needs a name: this, `aria-label` or
     * `aria-labelledby`.
     */
    caption?: ReactNode;
    /**
     * Content under the table, outside the scrolling area: a `Pagination`
     * (Figma "Pagination"). It keeps its place while the rows scroll.
     */
    pagination?: ReactNode;
    /** The sections of the table: a `Table.Head` and one or more `Table.Body`. */
    children?: ReactNode;
    /** Names the table when there is no `caption`. Goes to the `<table>`. */
    'aria-label'?: string;
    /** Id of the element that names the table, e.g. a heading above it. Goes to the `<table>`. */
    'aria-labelledby'?: string;
}
export type TableHeadProps = HTMLAttributes<HTMLTableSectionElement>;
export type TableBodyProps = HTMLAttributes<HTMLTableSectionElement>;
export type TableRowProps = HTMLAttributes<HTMLTableRowElement>;
/**
 * The header rows: a `<thead>`. It stays in place while the body scrolls
 * under it, and its `TableCell`s are column headers without being told.
 */
export declare const TableHead: import("react").ForwardRefExoticComponent<TableHeadProps & import("react").RefAttributes<HTMLTableSectionElement>>;
/** The rows of data: a `<tbody>`. The line under its last row is not drawn. */
export declare const TableBody: import("react").ForwardRefExoticComponent<TableBodyProps & import("react").RefAttributes<HTMLTableSectionElement>>;
/** One row: a `<tr>` holding `TableCell`s. */
export declare const TableRow: import("react").ForwardRefExoticComponent<TableRowProps & import("react").RefAttributes<HTMLTableRowElement>>;
/**
 * A data table on a raised surface: a real `<table>` of `TableCell`s that
 * scrolls inside the surface when it does not fit, with a header that stays in
 * place and an optional `Pagination` under it. Build it with `Table.Head`,
 * `Table.Body` and `Table.Row`.
 */
export declare const Table: import("react").ForwardRefExoticComponent<TableProps & import("react").RefAttributes<HTMLDivElement>> & {
    Head: import("react").ForwardRefExoticComponent<TableHeadProps & import("react").RefAttributes<HTMLTableSectionElement>>;
    Body: import("react").ForwardRefExoticComponent<TableBodyProps & import("react").RefAttributes<HTMLTableSectionElement>>;
    Row: import("react").ForwardRefExoticComponent<TableRowProps & import("react").RefAttributes<HTMLTableRowElement>>;
};
