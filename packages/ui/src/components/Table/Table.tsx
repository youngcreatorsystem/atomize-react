import {
  forwardRef,
  useContext,
  useEffect,
  useId,
  useMemo,
  useState,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import { Scroller } from '../Scroller';
import { tableCellSizes, type TableCellSize } from '../TableCell';
import { TableCellContext } from '../TableCell/context';
import styles from './Table.module.css';

/** Sizes of the body rows: the two sizes of a `TableCell`. */
export const tableSizes = tableCellSizes;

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

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * What the surface needs to know about its scrolling area: whether the content
 * is larger than the box, and how tall the header is. Measured again whenever
 * the box or the content changes size.
 */
function useScrollMetrics(viewport: HTMLElement | null, table: HTMLTableElement | null) {
  const [overflowing, setOverflowing] = useState(false);
  const [headHeight, setHeadHeight] = useState(0);

  useEffect(() => {
    if (!viewport || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(() => {
      setOverflowing(
        viewport.scrollWidth > viewport.clientWidth || viewport.scrollHeight > viewport.clientHeight,
      );
      setHeadHeight(table?.tHead?.offsetHeight ?? 0);
    });
    observer.observe(viewport);
    if (table) observer.observe(table);
    return () => observer.disconnect();
  }, [viewport, table]);

  return { overflowing, headHeight };
}

const TableRoot = forwardRef<HTMLDivElement, TableProps>(function Table(
  {
    size = 'lg',
    caption,
    pagination,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    className,
    children,
    ...rest
  },
  ref,
) {
  const captionId = useId();
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const [table, setTable] = useState<HTMLTableElement | null>(null);
  const { overflowing, headHeight } = useScrollMetrics(viewport, table);
  const hasCaption = isFilled(caption);
  // The scrolling area is a tab stop and a named region only while there is
  // something to scroll; it takes the name of the table it holds.
  const regionLabelledby = hasCaption ? captionId : ariaLabelledby;
  const regionLabel = regionLabelledby ? undefined : ariaLabel;
  const cellDefaults = useMemo(() => ({ size }), [size]);

  return (
    <div ref={ref} className={clsx(styles.root, styles[size], className)} {...rest}>
      <Scroller
        className={styles.scroller}
        // Figma draws the vertical scrollbar beside the body only: it starts under the header.
        style={{ '--az-scroller-inset-start': `${headHeight}px` } as CSSProperties}
        orientation="both"
        viewportRef={setViewport}
        focusable={overflowing}
        aria-label={overflowing ? regionLabel : undefined}
        aria-labelledby={overflowing ? regionLabelledby : undefined}
      >
        <table
          ref={setTable}
          className={styles.table}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
        >
          {hasCaption ? (
            <caption id={captionId} className={styles.caption}>
              {caption}
            </caption>
          ) : null}
          <TableCellContext.Provider value={cellDefaults}>{children}</TableCellContext.Provider>
        </table>
      </Scroller>
      {isFilled(pagination) ? <div className={styles.footer}>{pagination}</div> : null}
    </div>
  );
});

/**
 * The header rows: a `<thead>`. It stays in place while the body scrolls
 * under it, and its `TableCell`s are column headers without being told.
 */
export const TableHead = forwardRef<HTMLTableSectionElement, TableHeadProps>(function TableHead(
  { className, children, ...rest },
  ref,
) {
  const inherited = useContext(TableCellContext);
  const cellDefaults = useMemo(() => ({ ...inherited, type: 'header' as const }), [inherited]);
  return (
    <thead ref={ref} className={clsx(styles.head, className)} {...rest}>
      <TableCellContext.Provider value={cellDefaults}>{children}</TableCellContext.Provider>
    </thead>
  );
});

/** The rows of data: a `<tbody>`. The line under its last row is not drawn. */
export const TableBody = forwardRef<HTMLTableSectionElement, TableBodyProps>(function TableBody(
  { className, children, ...rest },
  ref,
) {
  const inherited = useContext(TableCellContext);
  const cellDefaults = useMemo(() => ({ ...inherited, type: 'default' as const }), [inherited]);
  return (
    <tbody ref={ref} className={clsx(styles.body, className)} {...rest}>
      <TableCellContext.Provider value={cellDefaults}>{children}</TableCellContext.Provider>
    </tbody>
  );
});

/** One row: a `<tr>` holding `TableCell`s. */
export const TableRow = forwardRef<HTMLTableRowElement, TableRowProps>(function TableRow(
  { className, ...rest },
  ref,
) {
  return <tr ref={ref} className={clsx(styles.row, className)} {...rest} />;
});

/**
 * A data table on a raised surface: a real `<table>` of `TableCell`s that
 * scrolls inside the surface when it does not fit, with a header that stays in
 * place and an optional `Pagination` under it. Build it with `Table.Head`,
 * `Table.Body` and `Table.Row`.
 */
export const Table = Object.assign(TableRoot, { Head: TableHead, Body: TableBody, Row: TableRow });
