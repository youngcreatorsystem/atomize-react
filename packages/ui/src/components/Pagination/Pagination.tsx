import {
  forwardRef,
  useId,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import { IconChevronLeft, IconChevronRight } from '../../icons';
import { Button } from '../Button';
import { Divider } from '../Divider';
import { IconButton } from '../IconButton';
import { Input } from '../Input';
import { Select } from '../Select';
import styles from './Pagination.module.css';

/**
 * Layouts Figma draws (axis "Page"). `first`, `center` and `last` are states
 * of `pages` and `mobile` is the same layout on a narrow viewport, so neither
 * is a value here.
 */
export const paginationVariants = ['pages', 'less-pages', 'load-more'] as const;

export type PaginationVariant = (typeof paginationVariants)[number];

/** One entry of the numbered list. */
export type PaginationItem =
  | {
      type: 'page';
      page: number;
      /** Shown from the tablet breakpoint up only: the narrow layout keeps one sibling fewer. */
      wideOnly: boolean;
    }
  | {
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

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);
const whole = (value: number, min: number) =>
  Number.isFinite(value) ? Math.max(Math.floor(value), min) : min;

/** Pages shown for one sibling count: both ends of the range and a window around the current page. */
function visiblePages(page: number, count: number, siblingCount: number, boundaryCount: number) {
  const size = Math.min(count, siblingCount * 2 + 1);
  // At the ends of the range the window slides instead of shrinking (Figma "first" and "last").
  const start = clamp(page - siblingCount, 1, count - size + 1);
  const pages = new Set<number>();
  for (let p = 1; p <= Math.min(boundaryCount, count); p++) pages.add(p);
  for (let p = start; p < start + size; p++) pages.add(p);
  for (let p = Math.max(count - boundaryCount + 1, 1); p <= count; p++) pages.add(p);
  return [...pages].sort((a, b) => a - b);
}

/**
 * The numbered list of `pages`: page numbers with an ellipsis wherever pages
 * are skipped. It holds the wide and the narrow layout at once — pages and
 * ellipses that belong to one of them only are flagged, and the stylesheet
 * shows the right set for the viewport.
 */
export function getPaginationItems(
  page: number,
  count: number,
  siblingCount = 2,
  boundaryCount = 1,
): PaginationItem[] {
  const total = whole(count, 1);
  const current = clamp(whole(page, 1), 1, total);
  const siblings = whole(siblingCount, 0);
  const boundaries = whole(boundaryCount, 0);
  const wide = visiblePages(current, total, siblings, boundaries);
  const narrow = visiblePages(current, total, Math.max(siblings - 1, 0), boundaries);

  const items: PaginationItem[] = [];
  // Walk the gaps between the pages of the narrow layout; 0 and total + 1 close the range.
  const stops = [0, ...narrow, total + 1];
  for (let i = 1; i < stops.length; i++) {
    const from = stops[i - 1]!;
    const to = stops[i]!;
    const between = wide.filter((p) => p > from && p < to);
    const gap: PaginationItem[] = [];
    let skipped = false;
    let previous = from;
    for (const p of [...between, to]) {
      if (p - previous > 1) {
        gap.push({ type: 'ellipsis', key: `ellipsis-${previous}`, narrowOnly: false });
        skipped = true;
      }
      if (p !== to) gap.push({ type: 'page', page: p, wideOnly: true });
      previous = p;
    }
    // The wide layout shows every page of this gap: only the narrow one needs an ellipsis here.
    if (!skipped && between.length > 0) {
      gap.unshift({ type: 'ellipsis', key: `ellipsis-${from}`, narrowOnly: true });
    }
    items.push(...gap);
    if (to <= total) items.push({ type: 'page', page: to, wideOnly: false });
  }
  return items;
}

const variantClass: Record<PaginationVariant, string | undefined> = {
  pages: styles.pages,
  'less-pages': styles.lessPages,
  'load-more': styles.loadMore,
};

const defaultPageLabel = (page: number) => `Page ${page}`;

/**
 * Moves through a list split into pages. Three layouts: numbered pages with
 * previous and next, a compact "Prev 1 / 10 Next", and a "Load more" button.
 * It is a navigation landmark named "Pagination"; rename it with `aria-label`.
 */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  {
    variant = 'pages',
    count,
    page: pageProp,
    defaultPage = 1,
    onPageChange,
    siblingCount = 2,
    boundaryCount = 1,
    getPageHref,
    getPageLabel = defaultPageLabel,
    previousLabel,
    nextLabel,
    loadMoreLabel = 'Load more',
    goToPage = false,
    goToPageLabel = 'Go to page:',
    goToPagePlaceholder = 'Number',
    goToPageButtonLabel = 'Go',
    pageSizeOptions,
    pageSize: pageSizeProp,
    defaultPageSize,
    onPageSizeChange,
    pageSizeLabel = 'Results per page:',
    resultsCount,
    className,
    ...rest
  },
  ref,
) {
  const [uncontrolledPage, setUncontrolledPage] = useState(defaultPage);
  const [uncontrolledPageSize, setUncontrolledPageSize] = useState(defaultPageSize);
  const [goToValue, setGoToValue] = useState('');
  const id = useId();
  const total = whole(count, 1);
  const page = clamp(whole(pageProp ?? uncontrolledPage, 1), 1, total);
  const isFirst = page <= 1;
  const isLast = page >= total;

  const goTo = (target: number) => {
    const next = clamp(target, 1, total);
    if (next === page) return;
    if (pageProp === undefined) setUncontrolledPage(next);
    onPageChange?.(next);
  };
  /** A link keeps its native behaviour; a plain click also reports the page. */
  const followLink = (event: MouseEvent<HTMLAnchorElement>, target: number) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    goTo(target);
  };
  /**
   * The element a control renders with `getPageHref`: a link, or — when there
   * is no such page — a disabled one, which has no `href` to follow or focus.
   */
  const link = (target: number, disabled: boolean, content: ReactNode) =>
    disabled || !getPageHref ? (
      <span role="link" aria-disabled="true">
        {content}
      </span>
    ) : (
      <a href={getPageHref(target)} onClick={(event) => followLink(event, target)}>
        {content}
      </a>
    );
  const asLink = getPageHref !== undefined;

  /** "Go to page": a whole number inside the range asks for that page; anything else is left for the user to fix. */
  const submitGoTo = () => {
    const target = Number(goToValue.trim());
    if (goToValue.trim() === '' || !Number.isInteger(target) || target < 1 || target > total) return;
    setGoToValue('');
    goTo(target);
  };
  const submitGoToOnEnter = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    // Not a form of its own, so a pagination inside a form does not submit it.
    event.preventDefault();
    submitGoTo();
  };
  const changePageSize = (value: string) => {
    const next = Number(value);
    if (pageSizeProp === undefined) setUncontrolledPageSize(next);
    onPageSizeChange?.(next);
  };
  const pageSize = pageSizeProp ?? uncontrolledPageSize ?? pageSizeOptions?.[0];
  const hasPageSize = pageSizeOptions !== undefined && pageSizeOptions.length > 0;

  const root = {
    ref,
    // A name of its own, unless the caller labels the landmark.
    'aria-label': rest['aria-labelledby'] === undefined ? 'Pagination' : undefined,
    ...rest,
    className: clsx(styles.root, variantClass[variant], className),
  };

  if (variant === 'load-more') {
    return (
      <nav {...root}>
        {resultsCount ? <div className={styles.info}>{resultsCount}</div> : null}
        {asLink ? (
          <Button asChild variant="secondary" size="sm" disabled={isLast}>
            {link(page + 1, isLast, loadMoreLabel)}
          </Button>
        ) : (
          <Button variant="secondary" size="sm" disabled={isLast} onClick={() => goTo(page + 1)}>
            {loadMoreLabel}
          </Button>
        )}
      </nav>
    );
  }

  if (variant === 'less-pages') {
    const previous = previousLabel ?? 'Prev';
    const next = nextLabel ?? 'Next';
    return (
      <nav {...root}>
        <div className={styles.controls}>
          {asLink ? (
            <Button asChild variant="secondary" size="sm" leftIcon={<IconChevronLeft />} disabled={isFirst}>
              {link(page - 1, isFirst, previous)}
            </Button>
          ) : (
            <Button
              variant="secondary"
              size="sm"
              leftIcon={<IconChevronLeft />}
              disabled={isFirst}
              onClick={() => goTo(page - 1)}
            >
              {previous}
            </Button>
          )}
          <span className={styles.status}>
            <span className={styles.current} aria-current="page">
              {page}
            </span>
            <span className={styles.total}>/ {total}</span>
          </span>
          {asLink ? (
            <Button asChild variant="secondary" size="sm" rightIcon={<IconChevronRight />} disabled={isLast}>
              {link(page + 1, isLast, next)}
            </Button>
          ) : (
            <Button
              variant="secondary"
              size="sm"
              rightIcon={<IconChevronRight />}
              disabled={isLast}
              onClick={() => goTo(page + 1)}
            >
              {next}
            </Button>
          )}
        </div>
      </nav>
    );
  }

  const previous = previousLabel ?? 'Previous page';
  const next = nextLabel ?? 'Next page';
  const items = getPaginationItems(page, total, siblingCount, boundaryCount);
  return (
    <nav {...root}>
      <div className={styles.controls}>
        {asLink ? (
          <IconButton asChild variant="tertiary" size="sm" aria-label={previous} disabled={isFirst}>
            {link(page - 1, isFirst, <IconChevronLeft />)}
          </IconButton>
        ) : (
          <IconButton
            variant="tertiary"
            size="sm"
            aria-label={previous}
            disabled={isFirst}
            onClick={() => goTo(page - 1)}
          >
            <IconChevronLeft />
          </IconButton>
        )}
        <ul className={styles.numbers}>
          {items.map((item) =>
            item.type === 'ellipsis' ? (
              // Decorative: the numbered controls on either side already tell which pages are skipped.
              <li
                key={item.key}
                aria-hidden="true"
                className={clsx(styles.item, item.narrowOnly && styles.narrowOnly)}
              >
                <Button asChild variant="quaternary" size="sm" className={styles.ellipsis}>
                  <span>...</span>
                </Button>
              </li>
            ) : (
              <li key={item.page} className={clsx(styles.item, item.wideOnly && styles.wideOnly)}>
                {asLink ? (
                  <Button
                    asChild
                    variant={item.page === page ? 'secondary' : 'quaternary'}
                    size="sm"
                    className={styles.page}
                    aria-label={getPageLabel(item.page)}
                    aria-current={item.page === page ? 'page' : undefined}
                  >
                    {link(item.page, false, item.page)}
                  </Button>
                ) : (
                  <Button
                    variant={item.page === page ? 'secondary' : 'quaternary'}
                    size="sm"
                    className={styles.page}
                    aria-label={getPageLabel(item.page)}
                    aria-current={item.page === page ? 'page' : undefined}
                    onClick={() => goTo(item.page)}
                  >
                    {item.page}
                  </Button>
                )}
              </li>
            ),
          )}
        </ul>
        {asLink ? (
          <IconButton asChild variant="tertiary" size="sm" aria-label={next} disabled={isLast}>
            {link(page + 1, isLast, <IconChevronRight />)}
          </IconButton>
        ) : (
          <IconButton
            variant="tertiary"
            size="sm"
            aria-label={next}
            disabled={isLast}
            onClick={() => goTo(page + 1)}
          >
            <IconChevronRight />
          </IconButton>
        )}
      </div>
      {goToPage || hasPageSize ? (
        // "Go to page" is dropped on a narrow viewport: without the page size there is nothing left to show.
        <div className={clsx(styles.extra, !hasPageSize && styles.wideOnly)}>
          {goToPage ? (
            <div className={styles.goToPage}>
              <label htmlFor={`${id}-go-to-page`}>{goToPageLabel}</label>
              <Input
                id={`${id}-go-to-page`}
                className={styles.goToField}
                size="sm"
                surface="dark"
                inputMode="numeric"
                autoComplete="off"
                enterKeyHint="go"
                htmlSize={6}
                placeholder={goToPagePlaceholder}
                value={goToValue}
                onValueChange={setGoToValue}
                onKeyDown={submitGoToOnEnter}
                button={<Button onClick={submitGoTo}>{goToPageButtonLabel}</Button>}
              />
            </div>
          ) : null}
          {goToPage && hasPageSize ? (
            <Divider orientation="vertical" decorative className={styles.divider} />
          ) : null}
          {hasPageSize ? (
            <div className={styles.resultsCount}>
              <span id={`${id}-page-size`}>{pageSizeLabel}</span>
              <Select
                variant="focus"
                size="sm"
                aria-labelledby={`${id}-page-size`}
                value={pageSize === undefined ? undefined : String(pageSize)}
                onValueChange={changePageSize}
              >
                {pageSizeOptions.map((option) => (
                  <Select.Item key={option} value={String(option)}>
                    {option}
                  </Select.Item>
                ))}
              </Select>
            </div>
          ) : null}
        </div>
      ) : null}
    </nav>
  );
});
