import { type HTMLAttributes, type ReactNode } from 'react';
/**
 * Layouts Figma draws (axis "Page"). `first`, `center` and `last` are states
 * of `pages` and `mobile` is the same layout on a narrow viewport, so neither
 * is a value here.
 */
export declare const paginationVariants: readonly ["pages", "less-pages", "load-more"];
export type PaginationVariant = (typeof paginationVariants)[number];
/** One entry of the numbered list. */
export type PaginationItem = {
    type: 'page';
    page: number;
    /** Shown from the tablet breakpoint up only: the narrow layout keeps one sibling fewer. */
    wideOnly: boolean;
} | {
    type: 'ellipsis';
    key: string;
    /** Shown below the tablet breakpoint only, where it stands in for the pages dropped there. */
    narrowOnly: boolean;
};
export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'children' | 'onChange'> {
    /**
     * Layout (Figma "Page"): numbered `pages` with previous and next, the compact
     * `less-pages` ("Prev 1 / 10 Next"), or a single `load-more` button.
     */
    variant?: PaginationVariant;
    /** Total number of pages. Values below 1 count as 1. */
    count: number;
    /** Current page, starting at 1, when controlled. Use with `onPageChange`. */
    page?: number;
    /** Page shown at first, when uncontrolled. */
    defaultPage?: number;
    /** Called with the page the user asks for. `load-more` asks for the next one. */
    onPageChange?: (page: number) => void;
    /**
     * Pages shown on each side of the current one in `pages`. The window keeps
     * its width at the ends of the range, and one sibling fewer is shown below
     * the tablet breakpoint.
     */
    siblingCount?: number;
    /** Pages always shown at the start and at the end of the range in `pages`. */
    boundaryCount?: number;
    /**
     * Renders the controls as links to the given URL instead of buttons, for
     * paginations that navigate. `onPageChange` is still called on click.
     */
    getPageHref?: (page: number) => string;
    /** Accessible name of a numbered control. Defaults to `Page 3`. */
    getPageLabel?: (page: number) => string;
    /**
     * Name of the previous-page control: the accessible name of the icon button
     * in `pages` (default "Previous page"), the visible text in `less-pages`
     * (default "Prev").
     */
    previousLabel?: string;
    /**
     * Name of the next-page control: the accessible name of the icon button in
     * `pages` (default "Next page"), the visible text in `less-pages` (default "Next").
     */
    nextLabel?: string;
    /** Text of the button in `load-more`. */
    loadMoreLabel?: ReactNode;
    /**
     * Shows the "Go to page" field after the pages in `pages` (Figma
     * "Goto_page"): typing a page number and pressing Enter or "Go" asks for
     * that page. Hidden below the tablet breakpoint, as in Figma.
     */
    goToPage?: boolean;
    /** Label of the "Go to page" field. */
    goToPageLabel?: ReactNode;
    /** Placeholder of the "Go to page" field. */
    goToPagePlaceholder?: string;
    /** Text of the button inside the "Go to page" field. */
    goToPageButtonLabel?: ReactNode;
    /**
     * Page sizes offered by the "Results per page" select shown after the pages
     * in `pages` (Figma "Results_count"). The select is rendered only when this
     * is set.
     */
    pageSizeOptions?: readonly number[];
    /** Selected page size, when controlled. Use with `onPageSizeChange`. */
    pageSize?: number;
    /** Page size selected at first, when uncontrolled. Defaults to the first option. */
    defaultPageSize?: number;
    /**
     * Called with the page size the user picks. The number of pages depends on
     * it: update `count` (and usually go back to page 1) in response.
     */
    onPageSizeChange?: (pageSize: number) => void;
    /** Label of the "Results per page" select. */
    pageSizeLabel?: ReactNode;
    /**
     * Text above the button in `load-more` (Figma "Results_count"), e.g.
     * "Displaying 35 of 2979 results"; wrap a figure in `<strong>` to emphasise it.
     */
    resultsCount?: ReactNode;
}
/**
 * The numbered list of `pages`: page numbers with an ellipsis wherever pages
 * are skipped. It holds the wide and the narrow layout at once — pages and
 * ellipses that belong to one of them only are flagged, and the stylesheet
 * shows the right set for the viewport.
 */
export declare function getPaginationItems(page: number, count: number, siblingCount?: number, boundaryCount?: number): PaginationItem[];
/**
 * Moves through a list split into pages. Three layouts: numbered pages with
 * previous and next, a compact "Prev 1 / 10 Next", and a "Load more" button.
 * It is a navigation landmark named "Pagination"; rename it with `aria-label`.
 */
export declare const Pagination: import("react").ForwardRefExoticComponent<PaginationProps & import("react").RefAttributes<HTMLElement>>;
