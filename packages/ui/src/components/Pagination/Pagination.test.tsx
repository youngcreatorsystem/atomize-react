import { createRef, useState } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Pagination, getPaginationItems, paginationVariants, type PaginationProps } from './Pagination';

/**
 * jsdom has no layout, no ResizeObserver and no pointer capture. The Radix
 * select behind "Results per page" needs them to open and place its list.
 */
class ResizeObserverStub implements ResizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {}
  observe() {
    this.callback([], this);
  }
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.releasePointerCapture = () => {};
  Element.prototype.scrollIntoView = () => {};
});

/** The numbered list as text, the way it reads from the tablet breakpoint up. */
const wide = (page: number, count: number, siblingCount?: number, boundaryCount?: number) =>
  getPaginationItems(page, count, siblingCount, boundaryCount)
    .filter((item) => item.type === 'page' || !item.narrowOnly)
    .map((item) => (item.type === 'page' ? item.page : '…'));
/** The same list below the tablet breakpoint. */
const narrow = (page: number, count: number, siblingCount?: number, boundaryCount?: number) =>
  getPaginationItems(page, count, siblingCount, boundaryCount)
    .filter((item) => item.type === 'ellipsis' || !item.wideOnly)
    .map((item) => (item.type === 'page' ? item.page : '…'));

const pageButton = (page: number) => screen.getByRole('button', { name: `Page ${page}` });
const previous = () => screen.getByRole('button', { name: 'Previous page' });
const next = () => screen.getByRole('button', { name: 'Next page' });

describe('getPaginationItems', () => {
  it('reproduces the three states Figma draws for ten pages', () => {
    expect(wide(1, 10)).toEqual([1, 2, 3, 4, 5, '…', 10]); // Page=first
    expect(wide(5, 10)).toEqual([1, '…', 3, 4, 5, 6, 7, '…', 10]); // Page=center
    expect(wide(10, 10)).toEqual([1, '…', 6, 7, 8, 9, 10]); // Page=last
  });

  it('shows one sibling fewer in the narrow layout', () => {
    expect(narrow(1, 10)).toEqual([1, 2, 3, '…', 10]);
    expect(narrow(5, 10)).toEqual([1, '…', 4, 5, 6, '…', 10]);
    expect(narrow(10, 10)).toEqual([1, '…', 8, 9, 10]);
  });

  it('adds an ellipsis for the narrow layout only where the wide one shows every page', () => {
    expect(wide(4, 10)).toEqual([1, 2, 3, 4, 5, 6, '…', 10]);
    expect(narrow(4, 10)).toEqual([1, '…', 3, 4, 5, '…', 10]);
    const items = getPaginationItems(4, 10);
    expect(items.filter((item) => item.type === 'ellipsis' && item.narrowOnly)).toHaveLength(1);
    expect(items.flatMap((item) => (item.type === 'page' && item.wideOnly ? [item.page] : []))).toEqual([
      2, 6,
    ]);
  });

  it('shows every page when the range fits', () => {
    expect(wide(1, 1)).toEqual([1]);
    expect(wide(2, 5)).toEqual([1, 2, 3, 4, 5]);
    expect(wide(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('puts an ellipsis in place of a single skipped page too, as Figma does in Page=center', () => {
    expect(wide(5, 10).slice(0, 3)).toEqual([1, '…', 3]);
    expect(wide(3, 7)).toEqual([1, 2, 3, 4, 5, '…', 7]);
  });

  it('follows siblingCount and boundaryCount', () => {
    expect(wide(10, 20, 1)).toEqual([1, '…', 9, 10, 11, '…', 20]);
    expect(wide(10, 20, 1, 2)).toEqual([1, 2, '…', 9, 10, 11, '…', 19, 20]);
    expect(wide(10, 20, 0, 0)).toEqual(['…', 10, '…']);
    // No sibling to drop: both layouts are the same.
    expect(narrow(10, 20, 0)).toEqual(wide(10, 20, 0));
  });

  it('clamps a page or a count out of range', () => {
    expect(wide(99, 10)).toEqual(wide(10, 10));
    expect(wide(0, 10)).toEqual(wide(1, 10));
    expect(wide(1, 0)).toEqual([1]);
  });
});

describe('Pagination', () => {
  it('renders a navigation landmark with a list of page buttons', () => {
    render(<Pagination count={10} />);
    const nav = screen.getByRole('navigation', { name: 'Pagination' });
    expect(nav.tagName).toBe('NAV');
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    // 1 2 3 4 5 … 10: the ellipsis is decorative and hidden from assistive tech.
    expect(items.map((item) => item.textContent)).toEqual(['1', '2', '3', '4', '5', '10']);
    expect(pageButton(1).tagName).toBe('BUTTON');
    expect(pageButton(1)).toHaveAttribute('aria-current', 'page');
    expect(pageButton(2)).not.toHaveAttribute('aria-current');
    expect(screen.getByText('...')).toBeInTheDocument();
  });

  it('applies defaults: pages, page 1', () => {
    render(<Pagination count={10} />);
    expect(screen.getByRole('navigation')).toHaveClass('root', 'pages');
    expect(pageButton(1)).toHaveClass('secondary', 'sm');
    expect(pageButton(2)).toHaveClass('quaternary', 'sm');
    expect(previous()).toHaveClass('tertiary', 'sm');
  });

  it.each(paginationVariants)('renders the %s variant', (variant) => {
    render(<Pagination variant={variant} count={10} />);
    const expected = variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    expect(screen.getByRole('navigation')).toHaveClass(expected);
  });

  it('flags the pages and ellipses that belong to one layout only', () => {
    render(<Pagination count={10} defaultPage={4} />);
    expect(pageButton(2).closest('li')).toHaveClass('wideOnly');
    expect(pageButton(6).closest('li')).toHaveClass('wideOnly');
    expect(pageButton(3).closest('li')).not.toHaveClass('wideOnly');
    const ellipses = screen.getAllByText('...').map((node) => node.closest('li'));
    expect(ellipses).toHaveLength(2);
    expect(ellipses[0]).toHaveClass('narrowOnly');
    expect(ellipses[1]).not.toHaveClass('narrowOnly');
    for (const ellipsis of ellipses) expect(ellipsis).toHaveAttribute('aria-hidden', 'true');
  });

  it('disables previous on the first page and next on the last', () => {
    const { rerender } = render(<Pagination count={3} page={1} />);
    expect(previous()).toBeDisabled();
    expect(next()).toBeEnabled();
    rerender(<Pagination count={3} page={2} />);
    expect(previous()).toBeEnabled();
    expect(next()).toBeEnabled();
    rerender(<Pagination count={3} page={3} />);
    expect(previous()).toBeEnabled();
    expect(next()).toBeDisabled();
  });

  it('changes page on click when uncontrolled', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination count={10} defaultPage={2} onPageChange={onPageChange} />);
    expect(pageButton(2)).toHaveAttribute('aria-current', 'page');
    await user.click(pageButton(4));
    expect(pageButton(4)).toHaveAttribute('aria-current', 'page');
    await user.click(next());
    expect(pageButton(5)).toHaveAttribute('aria-current', 'page');
    await user.click(previous());
    await user.click(previous());
    expect(pageButton(3)).toHaveAttribute('aria-current', 'page');
    expect(onPageChange.mock.calls.map(([page]) => page as number)).toEqual([4, 5, 4, 3]);
  });

  it('does nothing when the current page is clicked', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination count={10} defaultPage={2} onPageChange={onPageChange} />);
    await user.click(pageButton(2));
    expect(onPageChange).not.toHaveBeenCalled();
  });

  it('follows the page prop when controlled', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    const { rerender } = render(<Pagination count={10} page={1} onPageChange={onPageChange} />);
    await user.click(pageButton(3));
    expect(onPageChange).toHaveBeenCalledExactlyOnceWith(3);
    expect(pageButton(1)).toHaveAttribute('aria-current', 'page');
    rerender(<Pagination count={10} page={3} onPageChange={onPageChange} />);
    expect(pageButton(3)).toHaveAttribute('aria-current', 'page');
  });

  it('works as a controlled component with state', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [page, setPage] = useState(1);
      return <Pagination count={10} page={page} onPageChange={setPage} />;
    }
    render(<Controlled />);
    await user.click(pageButton(10));
    expect(pageButton(10)).toHaveAttribute('aria-current', 'page');
    expect(next()).toBeDisabled();
  });

  it('is operable with the keyboard', async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination count={10} defaultPage={2} onPageChange={onPageChange} />);
    await user.tab();
    expect(previous()).toHaveFocus();
    await user.tab();
    expect(pageButton(1)).toHaveFocus();
    await user.tab();
    await user.tab();
    expect(pageButton(3)).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onPageChange).toHaveBeenLastCalledWith(3);
    await user.tab();
    await user.keyboard(' ');
    expect(onPageChange).toHaveBeenLastCalledWith(4);
  });

  it('clamps a page out of range and a count below 1', () => {
    const { rerender } = render(<Pagination count={5} page={12} />);
    expect(pageButton(5)).toHaveAttribute('aria-current', 'page');
    rerender(<Pagination count={0} page={3} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(1);
    expect(pageButton(1)).toHaveAttribute('aria-current', 'page');
    expect(previous()).toBeDisabled();
    expect(next()).toBeDisabled();
  });

  it('follows siblingCount and boundaryCount', () => {
    render(<Pagination count={20} page={10} siblingCount={1} boundaryCount={2} />);
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(['1', '2', '9', '10', '11', '19', '20']);
  });

  it('takes custom names for the landmark and its controls', () => {
    render(
      <Pagination
        count={10}
        aria-label="Risultati"
        previousLabel="Pagina precedente"
        nextLabel="Pagina successiva"
        getPageLabel={(page) => `Pagina ${page}`}
      />,
    );
    expect(screen.getByRole('navigation', { name: 'Risultati' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pagina precedente' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pagina successiva' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pagina 2' })).toBeInTheDocument();
  });

  it('leaves the name to aria-labelledby when given', () => {
    render(
      <>
        <h2 id="heading">Orders</h2>
        <Pagination count={3} aria-labelledby="heading" />
      </>,
    );
    expect(screen.getByRole('navigation', { name: 'Orders' })).not.toHaveAttribute('aria-label');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLElement>();
    render(<Pagination ref={ref} count={3} className="custom" data-testid="pagination" id="pages" />);
    const nav = screen.getByRole('navigation');
    expect(ref.current).toBe(nav);
    expect(nav).toHaveClass('custom', 'root');
    expect(nav).toHaveAttribute('data-testid', 'pagination');
    expect(nav).toHaveAttribute('id', 'pages');
  });

  describe('less-pages', () => {
    const LessPages = (props: Partial<PaginationProps>) => (
      <Pagination variant="less-pages" count={10} {...props} />
    );

    it('renders Prev, the current page over the total, and Next', () => {
      render(<LessPages defaultPage={3} />);
      expect(screen.getByRole('button', { name: 'Prev' })).toHaveClass('secondary', 'sm');
      expect(screen.getByRole('button', { name: 'Next' })).toHaveClass('secondary', 'sm');
      expect(screen.getByText('3')).toHaveAttribute('aria-current', 'page');
      expect(screen.getByText('/ 10')).toBeInTheDocument();
      expect(screen.queryByRole('list')).not.toBeInTheDocument();
    });

    it('moves one page at a time and stops at the ends', async () => {
      const user = userEvent.setup();
      const onPageChange = vi.fn();
      render(<LessPages count={2} onPageChange={onPageChange} />);
      expect(screen.getByRole('button', { name: 'Prev' })).toBeDisabled();
      await user.click(screen.getByRole('button', { name: 'Next' }));
      expect(onPageChange).toHaveBeenCalledExactlyOnceWith(2);
      expect(screen.getByText('2')).toHaveAttribute('aria-current', 'page');
      expect(screen.getByRole('button', { name: 'Next' })).toBeDisabled();
      await user.click(screen.getByRole('button', { name: 'Prev' }));
      expect(onPageChange).toHaveBeenLastCalledWith(1);
    });

    it('takes custom texts', () => {
      render(<LessPages previousLabel="Indietro" nextLabel="Avanti" />);
      expect(screen.getByRole('button', { name: 'Indietro' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Avanti' })).toBeInTheDocument();
    });
  });

  describe('load-more', () => {
    it('renders the results text and a button that asks for the next page', async () => {
      const user = userEvent.setup();
      const onPageChange = vi.fn();
      render(
        <Pagination
          variant="load-more"
          count={3}
          defaultPage={2}
          onPageChange={onPageChange}
          resultsCount={
            <>
              Displaying <strong>35</strong> of 2979 results
            </>
          }
        />,
      );
      expect(screen.getByText(/Displaying/)).toHaveTextContent('Displaying 35 of 2979 results');
      const button = screen.getByRole('button', { name: 'Load more' });
      expect(button).toHaveClass('secondary', 'sm');
      await user.click(button);
      expect(onPageChange).toHaveBeenCalledExactlyOnceWith(3);
      // Nothing left to load on the last page.
      expect(button).toBeDisabled();
    });

    it('takes a custom label', () => {
      render(<Pagination variant="load-more" count={3} loadMoreLabel="Carica altri" />);
      expect(screen.getByRole('button', { name: 'Carica altri' })).toBeInTheDocument();
    });
  });

  describe('as links', () => {
    const href = (page: number) => `#page-${page}`;

    it('renders links with the given URLs and marks the current one', () => {
      render(<Pagination count={10} page={2} getPageHref={href} />);
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Page 3' })).toHaveAttribute('href', '#page-3');
      expect(screen.getByRole('link', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
      expect(screen.getByRole('link', { name: 'Previous page' })).toHaveAttribute('href', '#page-1');
      expect(screen.getByRole('link', { name: 'Next page' })).toHaveAttribute('href', '#page-3');
    });

    it('disables the link to a page that does not exist', async () => {
      const user = userEvent.setup();
      const onPageChange = vi.fn();
      render(<Pagination count={10} page={1} getPageHref={href} onPageChange={onPageChange} />);
      const link = screen.getByRole('link', { name: 'Previous page' });
      expect(link).toHaveAttribute('aria-disabled', 'true');
      expect(link).not.toHaveAttribute('href');
      await user.click(link);
      await user.tab();
      expect(onPageChange).not.toHaveBeenCalled();
      expect(link).not.toHaveFocus();
    });

    it('reports a plain click and leaves modified clicks to the browser', async () => {
      const user = userEvent.setup();
      const onPageChange = vi.fn();
      render(<Pagination count={10} defaultPage={1} getPageHref={href} onPageChange={onPageChange} />);
      fireEvent.click(screen.getByRole('link', { name: 'Page 4' }), { metaKey: true });
      fireEvent.click(screen.getByRole('link', { name: 'Page 4' }), { ctrlKey: true });
      expect(onPageChange).not.toHaveBeenCalled();
      await user.click(screen.getByRole('link', { name: 'Page 4' }));
      expect(onPageChange).toHaveBeenCalledExactlyOnceWith(4);
      expect(screen.getByRole('link', { name: 'Page 4' })).toHaveAttribute('aria-current', 'page');
    });

    it('renders links in less-pages and load-more too', () => {
      const { rerender } = render(<Pagination variant="less-pages" count={3} page={2} getPageHref={href} />);
      expect(screen.getByRole('link', { name: 'Prev' })).toHaveAttribute('href', '#page-1');
      expect(screen.getByRole('link', { name: 'Next' })).toHaveAttribute('href', '#page-3');
      rerender(<Pagination variant="load-more" count={3} page={2} getPageHref={href} />);
      expect(screen.getByRole('link', { name: 'Load more' })).toHaveAttribute('href', '#page-3');
      rerender(<Pagination variant="load-more" count={3} page={3} getPageHref={href} />);
      expect(screen.getByRole('link', { name: 'Load more' })).toHaveAttribute('aria-disabled', 'true');
    });
  });

  describe('go to page', () => {
    it('is not rendered by default', () => {
      render(<Pagination count={10} />);
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    });

    it('asks for the typed page on Enter and on Go, then empties the field', async () => {
      const user = userEvent.setup();
      const onPageChange = vi.fn();
      render(<Pagination count={10} goToPage onPageChange={onPageChange} />);
      const field = screen.getByRole('textbox', { name: 'Go to page:' });
      expect(field).toHaveAttribute('placeholder', 'Number');
      await user.type(field, '7{Enter}');
      expect(onPageChange).toHaveBeenLastCalledWith(7);
      expect(pageButton(7)).toHaveAttribute('aria-current', 'page');
      expect(field).toHaveValue('');
      await user.type(field, ' 3 ');
      await user.click(screen.getByRole('button', { name: 'Go' }));
      expect(onPageChange).toHaveBeenLastCalledWith(3);
      expect(field).toHaveValue('');
    });

    it.each(['0', '11', '2.5', 'abc', ''])('ignores %j', async (value) => {
      const user = userEvent.setup();
      const onPageChange = vi.fn();
      render(<Pagination count={10} goToPage onPageChange={onPageChange} />);
      const field = screen.getByRole('textbox', { name: 'Go to page:' });
      if (value) await user.type(field, value);
      await user.click(screen.getByRole('button', { name: 'Go' }));
      expect(onPageChange).not.toHaveBeenCalled();
      expect(field).toHaveValue(value);
    });

    it('does not submit a form around the pagination', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: React.FormEvent) => event.preventDefault());
      render(
        <form onSubmit={onSubmit}>
          <Pagination count={10} goToPage />
        </form>,
      );
      await user.type(screen.getByRole('textbox'), '4{Enter}');
      await user.click(screen.getByRole('button', { name: 'Go' }));
      await user.click(pageButton(2));
      expect(onSubmit).not.toHaveBeenCalled();
      expect(pageButton(2)).toHaveAttribute('aria-current', 'page');
    });

    it('takes custom texts', () => {
      render(
        <Pagination
          count={10}
          goToPage
          goToPageLabel="Vai a pagina:"
          goToPagePlaceholder="Numero"
          goToPageButtonLabel="Vai"
        />,
      );
      expect(screen.getByRole('textbox', { name: 'Vai a pagina:' })).toHaveAttribute('placeholder', 'Numero');
      expect(screen.getByRole('button', { name: 'Vai' })).toBeInTheDocument();
    });
  });

  describe('results per page', () => {
    it('is rendered only with pageSizeOptions, on the first option by default', () => {
      const { rerender } = render(<Pagination count={10} />);
      expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
      rerender(<Pagination count={10} pageSizeOptions={[10, 25, 50]} />);
      expect(screen.getByRole('combobox', { name: 'Results per page:' })).toHaveTextContent('10');
    });

    it('picks a page size when uncontrolled', async () => {
      const user = userEvent.setup();
      const onPageSizeChange = vi.fn();
      render(
        <Pagination
          count={10}
          pageSizeOptions={[10, 25, 50]}
          defaultPageSize={25}
          onPageSizeChange={onPageSizeChange}
        />,
      );
      const select = screen.getByRole('combobox', { name: 'Results per page:' });
      expect(select).toHaveTextContent('25');
      await user.click(select);
      await user.click(screen.getByRole('option', { name: '50' }));
      expect(onPageSizeChange).toHaveBeenCalledExactlyOnceWith(50);
      expect(screen.getByRole('combobox', { name: 'Results per page:' })).toHaveTextContent('50');
    });

    it('follows the pageSize prop when controlled', async () => {
      const user = userEvent.setup();
      const onPageSizeChange = vi.fn();
      const { rerender } = render(
        <Pagination
          count={10}
          pageSizeOptions={[10, 25, 50]}
          pageSize={10}
          onPageSizeChange={onPageSizeChange}
        />,
      );
      await user.click(screen.getByRole('combobox'));
      await user.click(screen.getByRole('option', { name: '25' }));
      expect(onPageSizeChange).toHaveBeenCalledExactlyOnceWith(25);
      expect(screen.getByRole('combobox')).toHaveTextContent('10');
      rerender(
        <Pagination
          count={4}
          pageSizeOptions={[10, 25, 50]}
          pageSize={25}
          onPageSizeChange={onPageSizeChange}
        />,
      );
      expect(screen.getByRole('combobox')).toHaveTextContent('25');
    });

    it('takes a custom label and separates the two extras with a divider', () => {
      const { container } = render(
        <Pagination count={10} goToPage pageSizeOptions={[10, 25]} pageSizeLabel="Risultati per pagina:" />,
      );
      expect(screen.getByRole('combobox', { name: 'Risultati per pagina:' })).toBeInTheDocument();
      expect(container.querySelectorAll('hr')).toHaveLength(1);
      // Decorative: not announced as a separator.
      expect(screen.queryByRole('separator')).not.toBeInTheDocument();
    });

    it('is not rendered in less-pages and load-more', () => {
      const { rerender } = render(
        <Pagination variant="less-pages" count={10} goToPage pageSizeOptions={[10, 25]} />,
      );
      expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
      rerender(<Pagination variant="load-more" count={10} goToPage pageSizeOptions={[10, 25]} />);
      expect(screen.queryByRole('combobox')).not.toBeInTheDocument();
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Pagination count={10} defaultPage={5} />
        <Pagination
          aria-label="Pagination with extras"
          count={10}
          defaultPage={10}
          goToPage
          pageSizeOptions={[10, 25, 50]}
        />
        <Pagination aria-label="Compact pagination" variant="less-pages" count={10} />
        <Pagination
          aria-label="More results"
          variant="load-more"
          count={10}
          resultsCount={
            <>
              Displaying <strong>35</strong> of 2979 results
            </>
          }
        />
        <Pagination aria-label="Linked pagination" count={10} getPageHref={(page) => `#page-${page}`} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
