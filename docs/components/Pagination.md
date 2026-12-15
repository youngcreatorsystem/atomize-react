# Pagination

Molecule · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=molecules-pagination)

Moves through a list split into pages. Numbered pages with an optional "Go to page" field and page-size select, a compact previous/next layout, or a "Load more" button.

## When and how

- Use pages under tables and long lists, less-pages where space is tight or the page number matters little, and load-more for feeds where results are appended rather than replaced.
- Drive it with page and onPageChange, or let it keep its own state with defaultPage. Pass getPageHref when each page has a URL: the controls become real links, which can be opened in a new tab and followed by crawlers.
- The page-size select appears when pageSizeOptions is set. Changing the size changes the number of pages: update count and go back to the first page in onPageSizeChange.
- It is a navigation landmark named "Pagination". With more than one on a page, give each its own aria-label. Translate the built-in texts with previousLabel, nextLabel, getPageLabel, loadMoreLabel, goToPageLabel and pageSizeLabel.

## Import

```tsx
import { Pagination } from '@youngcreatorsystem/atomize-react';
```

Also exported: `getPaginationItems`, `paginationVariants`.

Types: `PaginationItem`, `PaginationProps`, `PaginationVariant`.

## Props

### Pagination

Moves through a list split into pages. Three layouts: numbered pages with previous and next, a compact "Prev 1 / 10 Next", and a "Load more" button. It is a navigation landmark named "Pagination"; rename it with `aria-label`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `count` (required) | `number` |  | Total number of pages. Values below 1 count as 1. |
| `boundaryCount` | `number` | `1` | Pages always shown at the start and at the end of the range in `pages`. |
| `defaultPage` | `number` | `1` | Page shown at first, when uncontrolled. |
| `defaultPageSize` | `number` |  | Page size selected at first, when uncontrolled. Defaults to the first option. |
| `getPageHref` | `((page: number) => string)` |  | Renders the controls as links to the given URL instead of buttons, for paginations that navigate. `onPageChange` is still called on click. |
| `getPageLabel` | `((page: number) => string)` | `defaultPageLabel` | Accessible name of a numbered control. Defaults to `Page 3`. |
| `goToPage` | `boolean` | `false` | Shows the "Go to page" field after the pages in `pages` (Figma "Goto_page"): typing a page number and pressing Enter or "Go" asks for that page. Hidden below the tablet breakpoint, as in Figma. |
| `goToPageButtonLabel` | `ReactNode` | `Go` | Text of the button inside the "Go to page" field. |
| `goToPageLabel` | `ReactNode` | `Go to page:` | Label of the "Go to page" field. |
| `goToPagePlaceholder` | `string` | `Number` | Placeholder of the "Go to page" field. |
| `loadMoreLabel` | `ReactNode` | `Load more` | Text of the button in `load-more`. |
| `nextLabel` | `string` |  | Name of the next-page control: the accessible name of the icon button in `pages` (default "Next page"), the visible text in `less-pages` (default "Next"). |
| `onPageChange` | `((page: number) => void)` |  | Called with the page the user asks for. `load-more` asks for the next one. |
| `onPageSizeChange` | `((pageSize: number) => void)` |  | Called with the page size the user picks. The number of pages depends on it: update `count` (and usually go back to page 1) in response. |
| `page` | `number` |  | Current page, starting at 1, when controlled. Use with `onPageChange`. |
| `pageSize` | `number` |  | Selected page size, when controlled. Use with `onPageSizeChange`. |
| `pageSizeLabel` | `ReactNode` | `Results per page:` | Label of the "Results per page" select. |
| `pageSizeOptions` | `readonly number[]` |  | Page sizes offered by the "Results per page" select shown after the pages in `pages` (Figma "Results_count"). The select is rendered only when this is set. |
| `previousLabel` | `string` |  | Name of the previous-page control: the accessible name of the icon button in `pages` (default "Previous page"), the visible text in `less-pages` (default "Prev"). |
| `resultsCount` | `ReactNode` |  | Text above the button in `load-more` (Figma "Results_count"), e.g. "Displaying 35 of 2979 results"; wrap a figure in `<strong>` to emphasise it. |
| `siblingCount` | `number` | `2` | Pages shown on each side of the current one in `pages`. The window keeps its width at the ends of the range, and one sibling fewer is shown below the tablet breakpoint. |
| `variant` | `"pages" \| "less-pages" \| "load-more"` | `pages` | Layout (Figma "Page"): numbered `pages` with previous and next, the compact `less-pages` ("Prev 1 / 10 Next"), or a single `load-more` button. |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=molecules-pagination--playground): Every prop, editable from the Controls panel.
- [Go to page and results per page](https://atomize-react-explorer.vercel.app/?path=molecules-pagination--go-to-page-and-results-per-page): The two extras Figma draws after the pages, here with the state kept in the parent. Below 768px only the page size stays, under the pages.
- [Truncation](https://atomize-react-explorer.vercel.app/?path=molecules-pagination--truncation): siblingCount pages on each side of the current one, boundaryCount at each end, an ellipsis wherever pages are skipped.
- [As links](https://atomize-react-explorer.vercel.app/?path=molecules-pagination--as-links): With getPageHref every control is an anchor; the one to a page that does not exist is disabled.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Pagination/Pagination.stories.tsx
