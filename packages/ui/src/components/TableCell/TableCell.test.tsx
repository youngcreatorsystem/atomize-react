import { createRef, type ReactNode } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconInfo, IconMoreVertical, IconUser } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { Tag } from '../Tag';
import { TableCell, tableCellScopes, tableCellSizes, tableCellTypes } from './TableCell';

/** A cell is only valid inside a row of a table. */
function Table({ children, head = false }: { children: ReactNode; head?: boolean }) {
  const Section = head ? 'thead' : 'tbody';
  return (
    <table>
      <Section>
        <tr>{children}</tr>
      </Section>
    </table>
  );
}

describe('TableCell', () => {
  it('renders a body cell by default', () => {
    render(
      <Table>
        <TableCell>Ada Lovelace</TableCell>
      </Table>,
    );
    const cell = screen.getByRole('cell', { name: 'Ada Lovelace' });
    expect(cell.tagName).toBe('TD');
    expect(cell).toHaveClass('root', 'md');
    expect(cell).not.toHaveClass('header', 'loading');
    expect(cell).not.toHaveAttribute('scope');
    expect(cell).not.toHaveAttribute('aria-busy');
  });

  it.each(tableCellSizes)('applies the %s size', (size) => {
    render(
      <Table>
        <TableCell size={size}>Ada</TableCell>
      </Table>,
    );
    expect(screen.getByRole('cell')).toHaveClass(size);
  });

  it.each(tableCellTypes)('renders the %s type with the right element', (type) => {
    render(
      <Table head={type === 'header'}>
        <TableCell type={type}>Name</TableCell>
      </Table>,
    );
    if (type === 'header') {
      const header = screen.getByRole('columnheader', { name: 'Name' });
      expect(header.tagName).toBe('TH');
      expect(header).toHaveAttribute('scope', 'col');
      expect(header).toHaveClass('root', 'header');
    } else {
      expect(screen.getByRole('cell', { name: 'Name' }).tagName).toBe('TD');
    }
  });

  it('has one header size', () => {
    render(
      <Table head>
        <TableCell type="header" size="lg">
          Name
        </TableCell>
      </Table>,
    );
    expect(screen.getByRole('columnheader')).toHaveClass('header');
    expect(screen.getByRole('columnheader')).not.toHaveClass('md', 'lg');
  });

  it.each(tableCellScopes)('sets the %s scope on a header', (scope) => {
    render(
      <Table head>
        <TableCell type="header" scope={scope}>
          Name
        </TableCell>
      </Table>,
    );
    expect(screen.getByText('Name').closest('th')).toHaveAttribute('scope', scope);
  });

  it('turns a body cell with a row scope into a row header that keeps the body look', () => {
    render(
      <Table>
        <TableCell scope="row" size="lg">
          Ada Lovelace
        </TableCell>
        <TableCell>Admin</TableCell>
      </Table>,
    );
    const header = screen.getByRole('rowheader', { name: 'Ada Lovelace' });
    expect(header.tagName).toBe('TH');
    expect(header).toHaveAttribute('scope', 'row');
    expect(header).toHaveClass('root', 'lg');
    expect(header).not.toHaveClass('header');
  });

  it('renders every content slot of a body cell', () => {
    render(
      <Table>
        <TableCell
          leadAction={<Checkbox size="sm" aria-label="Select Ada" />}
          leftIcon={<IconUser data-testid="left" />}
          imageSrc="/ada.png"
          leadSize="lg"
          secondaryText="Admin"
          description="ada@example.com"
          descriptionIcon={<IconInfo data-testid="description-icon" />}
          trailPrimaryText="$1,200"
          trailSecondaryText="USD"
          trailDescription="Paid"
          trailDescriptionIcon={<IconInfo data-testid="trail-icon" />}
          rightIcon={<IconMoreVertical data-testid="right" />}
          right={<Tag size="sm">New</Tag>}
        >
          Ada Lovelace
        </TableCell>
      </Table>,
    );
    const cell = screen.getByRole('cell');
    expect(cell).toHaveTextContent('Ada Lovelace Admin ada@example.com $1,200 USD Paid New');
    expect(screen.getByRole('checkbox', { name: 'Select Ada' })).toBeInTheDocument();
    expect(screen.getByTestId('left').parentElement).toHaveClass('icon');
    expect(cell.querySelector('img')).toHaveAttribute('src', '/ada.png');
    expect(cell.querySelector('img')).toHaveAttribute('alt', '');
    expect(cell.querySelector('img')?.parentElement).toHaveClass('left', 'leadLg');
    expect(screen.getByText('Ada Lovelace')).toHaveClass('primary');
    expect(screen.getByText('Admin')).toHaveClass('secondary');
    expect(screen.getByText('ada@example.com')).toHaveClass('description');
    expect(screen.getByTestId('description-icon').parentElement).toHaveClass('descriptionIcon');
    expect(screen.getByText('$1,200')).toHaveClass('trailPrimary');
    expect(screen.getByText('Paid')).toHaveClass('trailDescription');
    expect(screen.getByTestId('trail-icon').parentElement).toHaveClass('descriptionIcon');
    expect(screen.getByTestId('right').parentElement).toHaveClass('rightIcon');
    expect(screen.getByText('New').closest('.right')).toBeInTheDocument();
  });

  it('uses the md lead size by default', () => {
    render(
      <Table>
        <TableCell imageSrc="/ada.png">Ada</TableCell>
      </Table>,
    );
    expect(screen.getByRole('cell').querySelector('img')?.parentElement).toHaveClass('leadMd');
  });

  it('draws only the slots Figma gives a header', () => {
    render(
      <Table head>
        <TableCell
          type="header"
          leadAction={<Checkbox aria-label="Select all" />}
          leftIcon={<IconUser data-testid="left" />}
          imageSrc="/team.png"
          leadSize="lg"
          secondaryText="(12)"
          description="Not drawn"
          trailPrimaryText="Not drawn either"
          trailDescription="Nor this"
          rightIcon={<IconInfo data-testid="right" />}
          right={<Tag size="sm">New</Tag>}
        >
          Member
        </TableCell>
      </Table>,
    );
    const header = screen.getByRole('columnheader');
    expect(header).toHaveTextContent('Member (12) New');
    expect(screen.queryByText('Not drawn')).not.toBeInTheDocument();
    expect(screen.queryByText('Not drawn either')).not.toBeInTheDocument();
    expect(screen.queryByText('Nor this')).not.toBeInTheDocument();
    expect(screen.getByRole('checkbox', { name: 'Select all' })).toBeInTheDocument();
    expect(screen.getByTestId('left')).toBeInTheDocument();
    expect(screen.getByTestId('right')).toBeInTheDocument();
    expect(header.querySelector('img')?.parentElement).toHaveClass('leadSm');
  });

  it('renders an empty cell without content', () => {
    render(
      <Table>
        <TableCell data-testid="cell" />
      </Table>,
    );
    expect(screen.getByTestId('cell')).toHaveTextContent('');
    expect(screen.getByTestId('cell').firstElementChild).toBeEmptyDOMElement();
  });

  it.each(tableCellSizes)('shows the placeholder instead of the content while loading (%s)', (size) => {
    render(
      <Table>
        <TableCell loading size={size} data-testid="cell" description="ada@example.com">
          Ada Lovelace
        </TableCell>
      </Table>,
    );
    const cell = screen.getByTestId('cell');
    expect(cell.tagName).toBe('TD');
    expect(cell).toHaveClass('root', size, 'loading');
    expect(cell).toHaveAttribute('aria-busy', 'true');
    // Only the primary text is kept, hidden from sight, so the cell still has a name.
    expect(cell).toHaveTextContent(/^Ada Lovelace$/);
    expect(screen.getByText('Ada Lovelace')).toHaveClass('srOnly');
    expect(screen.queryByText('ada@example.com')).not.toBeInTheDocument();
    expect(cell.querySelector('.dots')).toHaveAttribute('aria-hidden', 'true');
    expect(cell.querySelector('.dots')?.children).toHaveLength(2);
    expect(cell.querySelector('.bar')).toHaveAttribute('aria-hidden', 'true');
  });

  it('shows the placeholder in a loading header', () => {
    render(
      <Table head>
        <TableCell type="header" loading data-testid="cell">
          Name
        </TableCell>
      </Table>,
    );
    const header = screen.getByTestId('cell');
    expect(header.tagName).toBe('TH');
    expect(header).toHaveAttribute('scope', 'col');
    expect(header).toHaveClass('header', 'loading');
    expect(header).toHaveAttribute('aria-busy', 'true');
    expect(header.querySelector('.bar')).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Name' })).toBe(header);
  });

  it('renders only the placeholder in a loading cell without text', () => {
    render(
      <Table>
        <TableCell loading data-testid="cell" />
      </Table>,
    );
    expect(screen.getByTestId('cell')).toHaveTextContent('');
    expect(screen.getByTestId('cell').querySelector('.srOnly')).not.toBeInTheDocument();
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLTableCellElement>();
    render(
      <Table>
        <TableCell
          ref={ref}
          className="wide"
          colSpan={2}
          rowSpan={3}
          headers="name"
          data-testid="cell"
          style={{ width: 120 }}
        >
          Ada
        </TableCell>
      </Table>,
    );
    const cell = screen.getByTestId('cell');
    expect(ref.current).toBe(cell);
    expect(ref.current).toBeInstanceOf(HTMLTableCellElement);
    expect(cell).toHaveClass('root', 'wide');
    expect(cell).toHaveAttribute('colspan', '2');
    expect(cell).toHaveAttribute('rowspan', '3');
    expect(cell).toHaveAttribute('headers', 'name');
    expect(cell).toHaveStyle({ width: '120px' });
  });

  it('passes aria-sort to a header', () => {
    render(
      <Table head>
        <TableCell type="header" aria-sort="ascending">
          Name
        </TableCell>
      </Table>,
    );
    expect(screen.getByRole('columnheader')).toHaveAttribute('aria-sort', 'ascending');
  });

  it('keeps the controls in its slots operable with mouse and keyboard', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const onClick = vi.fn();
    render(
      <Table>
        <TableCell
          leadAction={<Checkbox size="sm" aria-label="Select Ada" onCheckedChange={onCheckedChange} />}
          right={
            <Button variant="secondary" size="sm" onClick={onClick}>
              Edit
            </Button>
          }
        >
          Ada
        </TableCell>
      </Table>,
    );
    await user.click(screen.getByRole('checkbox', { name: 'Select Ada' }));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Edit' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <table>
        <caption>Team</caption>
        <thead>
          <tr>
            <TableCell type="header" leadAction={<Checkbox aria-label="Select all" />}>
              Member
            </TableCell>
            <TableCell type="header" rightIcon={<IconInfo />}>
              Role
            </TableCell>
            <TableCell type="header" loading>
              Status
            </TableCell>
          </tr>
        </thead>
        <tbody>
          <tr>
            <TableCell
              scope="row"
              leadAction={<Checkbox size="sm" aria-label="Select Ada" />}
              imageSrc="/ada.png"
              description="ada@example.com"
            >
              Ada Lovelace
            </TableCell>
            <TableCell right={<Tag size="sm">New</Tag>} trailPrimaryText="$1,200">
              Admin
            </TableCell>
            <TableCell loading />
          </tr>
          <tr>
            <TableCell size="lg" loading />
            <TableCell size="lg" loading />
            <TableCell size="lg" loading />
          </tr>
        </tbody>
      </table>,
    );
    await expectNoA11yViolations(container);
  });
});
