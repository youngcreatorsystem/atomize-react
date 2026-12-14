import { createRef, useState, type ComponentProps } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Pagination } from '../Pagination';
import { TableCell } from '../TableCell';
import { Table, TableBody, TableHead, TableRow, tableSizes } from './Table';

/**
 * jsdom has no ResizeObserver and no layout. This stand-in reports once, on
 * observe, like the real one does; the sizes it "sees" are mocked per test.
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
});

afterEach(() => {
  vi.restoreAllMocks();
});

/** Makes every element look 100px wide and tall with 400px of content: overflowing on both axes. */
function mockOverflow() {
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(100);
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(100);
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(100);
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(400);
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(400);
}

const viewportOf = (root: HTMLElement) =>
  root.querySelector<HTMLElement>('[data-radix-scroll-area-viewport]') as HTMLElement;

const members = [
  { name: 'Rosalie Brooks', email: 'rosaliebrooks@gmail.com' },
  { name: 'Ashley Robinson', email: 'ashleyrobinson@gmail.com' },
  { name: 'Jordan Blake', email: 'jordan97@gmail.com' },
];

/** Takes everything `Table` does, `ref` included. */
function Members(props: ComponentProps<typeof Table>) {
  return (
    <Table caption="Members" data-testid="table" {...props}>
      <Table.Head>
        <Table.Row>
          <TableCell>Member</TableCell>
          <TableCell>Email</TableCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {members.map((member) => (
          <Table.Row key={member.email}>
            <TableCell scope="row">{member.name}</TableCell>
            <TableCell>{member.email}</TableCell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}

describe('Table', () => {
  it('renders a table inside the surface', () => {
    render(<Members />);
    const root = screen.getByTestId('table');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('root', 'lg');
    const table = screen.getByRole('table', { name: 'Members' });
    expect(table.tagName).toBe('TABLE');
    expect(root).toContainElement(table);
    expect(viewportOf(root)).toContainElement(table);
  });

  it('names the table with a visually hidden caption', () => {
    render(<Members caption="Team members" />);
    const caption = screen.getByText('Team members');
    expect(caption.tagName).toBe('CAPTION');
    expect(caption).toHaveClass('caption');
    expect(screen.getByRole('table', { name: 'Team members' })).toContainElement(caption);
  });

  it('gives aria-label to the table, not to the surface', () => {
    render(<Members caption={undefined} aria-label="People" />);
    expect(screen.getByRole('table', { name: 'People' })).toBeInTheDocument();
    expect(screen.getByTestId('table')).not.toHaveAttribute('aria-label');
    expect(screen.getByTestId('table').querySelector('caption')).toBeNull();
  });

  it('gives aria-labelledby to the table', () => {
    render(
      <>
        <h2 id="heading">Workspace members</h2>
        <Members caption={undefined} aria-labelledby="heading" />
      </>,
    );
    expect(screen.getByRole('table', { name: 'Workspace members' })).toBeInTheDocument();
    expect(screen.getByTestId('table')).not.toHaveAttribute('aria-labelledby');
  });

  it.each(tableSizes)('renders the %s size', (size) => {
    render(<Members size={size} />);
    expect(screen.getByTestId('table')).toHaveClass(size);
  });

  it('gives its cells their size, and the cells of the head their type', () => {
    render(<Members size="lg" />);
    const [member] = screen.getAllByRole('columnheader');
    expect(member).toHaveClass('header');
    expect(screen.getByRole('rowheader', { name: 'Rosalie Brooks' })).toHaveClass('lg');
    expect(screen.getByRole('cell', { name: 'rosaliebrooks@gmail.com' })).toHaveClass('lg');
  });

  it('lets a cell keep a size and a type of its own', () => {
    render(
      <Table caption="Members" size="lg">
        <Table.Head>
          <Table.Row>
            <TableCell>Member</TableCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row>
            <TableCell size="md">Rosalie Brooks</TableCell>
            <TableCell type="header" scope="row">
              Owner
            </TableCell>
          </Table.Row>
        </Table.Body>
      </Table>,
    );
    expect(screen.getByRole('cell', { name: 'Rosalie Brooks' })).toHaveClass('md');
    expect(screen.getByRole('rowheader', { name: 'Owner' })).toHaveClass('header');
  });

  it('builds real table semantics from its parts', () => {
    render(<Members />);
    const table = screen.getByRole('table');
    const [head, body] = within(table).getAllByRole('rowgroup');
    expect(head?.tagName).toBe('THEAD');
    expect(head).toHaveClass('head');
    expect(body?.tagName).toBe('TBODY');
    expect(body).toHaveClass('body');
    const rows = within(table).getAllByRole('row');
    expect(rows).toHaveLength(4);
    rows.forEach((row) => {
      expect(row.tagName).toBe('TR');
      expect(row).toHaveClass('row');
    });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual(['Member', 'Email']);
    expect(within(table).getByRole('rowheader', { name: 'Ashley Robinson' })).toBeInTheDocument();
    expect(within(table).getByRole('cell', { name: 'jordan97@gmail.com' })).toBeInTheDocument();
  });

  it('exposes the parts as static members and as named exports', () => {
    expect(Table.Head).toBe(TableHead);
    expect(Table.Body).toBe(TableBody);
    expect(Table.Row).toBe(TableRow);
  });

  it('renders the pagination under the table, outside the scrolling area', () => {
    render(<Members pagination={<Pagination count={10} />} />);
    const root = screen.getByTestId('table');
    const pagination = screen.getByRole('navigation', { name: 'Pagination' });
    expect(root).toContainElement(pagination);
    expect(viewportOf(root)).not.toContainElement(pagination);
    expect(screen.getByRole('table')).not.toContainElement(pagination);
    expect(pagination.parentElement).toHaveClass('footer');
  });

  it('renders no footer without a pagination', () => {
    render(<Members />);
    expect(screen.getByTestId('table').querySelector('.footer')).toBeNull();
  });

  it('merges className and forwards other props and the ref to the surface', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Members ref={ref} className="custom" id="members" style={{ maxBlockSize: 320 }} />);
    const root = screen.getByTestId('table');
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveAttribute('id', 'members');
    expect(root).toHaveStyle({ maxBlockSize: '320px' });
    expect(ref.current).toBe(root);
  });

  it('merges className and forwards props and refs on the parts', () => {
    const head = createRef<HTMLTableSectionElement>();
    const body = createRef<HTMLTableSectionElement>();
    const row = createRef<HTMLTableRowElement>();
    render(
      <Table aria-label="Parts">
        <Table.Head ref={head} className="custom-head" data-part="head">
          <Table.Row>
            <TableCell>Name</TableCell>
          </Table.Row>
        </Table.Head>
        <Table.Body ref={body} className="custom-body" data-part="body">
          <Table.Row ref={row} className="custom-row" data-part="row">
            <TableCell>Ada</TableCell>
          </Table.Row>
        </Table.Body>
      </Table>,
    );
    expect(head.current?.tagName).toBe('THEAD');
    expect(head.current).toHaveClass('head', 'custom-head');
    expect(head.current).toHaveAttribute('data-part', 'head');
    expect(body.current?.tagName).toBe('TBODY');
    expect(body.current).toHaveClass('body', 'custom-body');
    expect(body.current).toHaveAttribute('data-part', 'body');
    expect(row.current?.tagName).toBe('TR');
    expect(row.current).toHaveClass('row', 'custom-row');
    expect(row.current).toHaveAttribute('data-part', 'row');
  });

  describe('scrolling', () => {
    it('is not a tab stop nor a region while everything fits', () => {
      render(<Members />);
      const viewport = viewportOf(screen.getByTestId('table'));
      expect(viewport).not.toHaveAttribute('tabindex');
      expect(viewport).not.toHaveAttribute('role');
      expect(screen.queryByRole('region')).toBeNull();
    });

    it('becomes a focusable region named like the table when it overflows', () => {
      mockOverflow();
      render(<Members />);
      const region = screen.getByRole('region', { name: 'Members' });
      expect(region).toBe(viewportOf(screen.getByTestId('table')));
      expect(region).toHaveAttribute('tabindex', '0');
      expect(region).toContainElement(screen.getByRole('table', { name: 'Members' }));
    });

    it('names the region with aria-label when there is no caption', () => {
      mockOverflow();
      render(<Members caption={undefined} aria-label="People" />);
      expect(screen.getByRole('region', { name: 'People' })).toHaveAttribute('tabindex', '0');
    });

    it('names the region with aria-labelledby when there is no caption', () => {
      mockOverflow();
      render(
        <>
          <h2 id="heading">Workspace members</h2>
          <Members caption={undefined} aria-labelledby="heading" />
        </>,
      );
      expect(screen.getByRole('region', { name: 'Workspace members' })).toHaveAttribute('tabindex', '0');
    });

    it('scrolls on both axes inside the surface', () => {
      render(<Members />);
      expect(viewportOf(screen.getByTestId('table'))).toHaveStyle({
        overflowX: 'scroll',
        overflowY: 'scroll',
      });
    });

    it('is reached with Tab before the controls it holds, when it overflows', async () => {
      mockOverflow();
      const user = userEvent.setup();
      render(
        <Table caption="Members">
          <Table.Body>
            <Table.Row>
              <TableCell right={<button type="button">Edit</button>}>Ada</TableCell>
            </Table.Row>
          </Table.Body>
        </Table>,
      );
      await user.tab();
      expect(screen.getByRole('region', { name: 'Members' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Edit' })).toHaveFocus();
    });

    it('lets Tab go straight to the controls while everything fits', async () => {
      const user = userEvent.setup();
      render(
        <Table caption="Members">
          <Table.Body>
            <Table.Row>
              <TableCell right={<button type="button">Edit</button>}>Ada</TableCell>
            </Table.Row>
          </Table.Body>
        </Table>,
      );
      await user.tab();
      expect(screen.getByRole('button', { name: 'Edit' })).toHaveFocus();
    });
  });

  describe('interactions', () => {
    function Paginated({ onPageChange }: { onPageChange?: (page: number) => void }) {
      const [page, setPage] = useState(1);
      const member = members[page - 1]!;
      return (
        <Table
          caption="Members"
          pagination={
            <Pagination
              count={members.length}
              page={page}
              onPageChange={(next) => {
                setPage(next);
                onPageChange?.(next);
              }}
            />
          }
        >
          <Table.Body>
            <Table.Row>
              <TableCell scope="row">{member.name}</TableCell>
            </Table.Row>
          </Table.Body>
        </Table>
      );
    }

    it('changes the rows from the pagination with the mouse', async () => {
      const user = userEvent.setup();
      const onPageChange = vi.fn();
      render(<Paginated onPageChange={onPageChange} />);
      expect(screen.getByRole('rowheader', { name: 'Rosalie Brooks' })).toBeInTheDocument();
      await user.click(screen.getByRole('button', { name: 'Next page' }));
      expect(onPageChange).toHaveBeenCalledWith(2);
      expect(screen.getByRole('rowheader', { name: 'Ashley Robinson' })).toBeInTheDocument();
      expect(screen.queryByRole('rowheader', { name: 'Rosalie Brooks' })).toBeNull();
    });

    it('changes the rows from the pagination with the keyboard', async () => {
      const user = userEvent.setup();
      render(<Paginated />);
      const third = screen.getByRole('button', { name: 'Page 3' });
      third.focus();
      await user.keyboard('{Enter}');
      expect(screen.getByRole('rowheader', { name: 'Jordan Blake' })).toBeInTheDocument();
    });

    it('keeps the controls inside the cells operable', async () => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      render(
        <Table caption="Members">
          <Table.Body>
            <Table.Row>
              <TableCell
                scope="row"
                right={
                  <button type="button" onClick={onClick}>
                    Remove
                  </button>
                }
              >
                Ada
              </TableCell>
            </Table.Row>
          </Table.Body>
        </Table>,
      );
      const remove = screen.getByRole('button', { name: 'Remove' });
      await user.click(remove);
      expect(remove).toHaveFocus();
      await user.keyboard(' ');
      expect(onClick).toHaveBeenCalledTimes(2);
    });
  });

  describe('accessibility', () => {
    it('has no violations', async () => {
      const { container } = render(<Members />);
      await expectNoA11yViolations(container);
    });

    it('has no violations with a pagination', async () => {
      const { container } = render(<Members pagination={<Pagination count={10} />} />);
      await expectNoA11yViolations(container);
    });

    it('has no violations while it overflows', async () => {
      mockOverflow();
      const { container } = render(<Members />);
      await expectNoA11yViolations(container);
    });

    it('has no violations when named with aria-label', async () => {
      const { container } = render(<Members caption={undefined} aria-label="People" />);
      await expectNoA11yViolations(container);
    });
  });
});
