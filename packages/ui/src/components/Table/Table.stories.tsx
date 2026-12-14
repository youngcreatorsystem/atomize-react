import { useState, type ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import { IconArrowUpDown, IconMoreVertical, IconUsers } from '../../icons';
import { Avatar } from '../Avatar';
import { Checkbox } from '../Checkbox';
import { IconButton } from '../IconButton';
import { Pagination } from '../Pagination';
import { Select } from '../Select';
import { Status } from '../Status';
import { TableCell } from '../TableCell';
import { Tag } from '../Tag';
import { Table, tableSizes, type TableProps, type TableSize } from './Table';

interface Member {
  name: string;
  initials: string;
  email: string;
  invited: string;
  role: 'admin' | 'editor' | 'viewer';
  pending?: boolean;
}

/** The rows Figma draws, and a few more for the stories that scroll. */
const members: Member[] = [
  {
    name: 'Rosalie Brooks',
    initials: 'RB',
    email: 'rosaliebrooks@gmail.com',
    invited: '2 days ago',
    role: 'viewer',
    pending: true,
  },
  {
    name: 'Ashley Robinson',
    initials: 'AR',
    email: 'ashleyrobinson@gmail.com',
    invited: '4 days ago',
    role: 'admin',
  },
  {
    name: 'Jordan Blake',
    initials: 'JB',
    email: 'jordan97@gmail.com',
    invited: '29 Jan 2025',
    role: 'editor',
  },
  {
    name: 'Ryan Anscher',
    initials: 'RA',
    email: 'ryananscher@gmail.com',
    invited: '3 Jan 2025',
    role: 'editor',
  },
  {
    name: 'Emily Anderson',
    initials: 'EA',
    email: 'emilyanderson@gmail.com',
    invited: '2 days ago',
    role: 'editor',
  },
];

const moreMembers: Member[] = [
  ...members,
  {
    name: 'Noah Whitman',
    initials: 'NW',
    email: 'noah.whitman@gmail.com',
    invited: '18 Dec 2024',
    role: 'viewer',
  },
  {
    name: 'Priya Raman',
    initials: 'PR',
    email: 'priyaraman@gmail.com',
    invited: '2 Dec 2024',
    role: 'admin',
  },
  {
    name: 'Lucas Meyer',
    initials: 'LM',
    email: 'lucasmeyer@gmail.com',
    invited: '21 Nov 2024',
    role: 'editor',
  },
  { name: 'Hana Sato', initials: 'HS', email: 'hanasato@gmail.com', invited: '9 Nov 2024', role: 'viewer' },
  {
    name: 'Diego Alvarez',
    initials: 'DA',
    email: 'diegoalvarez@gmail.com',
    invited: '30 Oct 2024',
    role: 'editor',
  },
];

const roles = (
  <>
    <Select.Item value="admin">Admin</Select.Item>
    <Select.Item value="editor">Editor</Select.Item>
    <Select.Item value="viewer">Viewer</Select.Item>
  </>
);

/** The header Figma draws: five columns, the first with an icon, the last for the row actions. */
const head = (
  <Table.Head>
    <Table.Row>
      <TableCell leftIcon={<IconUsers />}>Members</TableCell>
      <TableCell>Email</TableCell>
      <TableCell>Invited</TableCell>
      <TableCell>Role</TableCell>
      <TableCell aria-label="Actions" />
    </Table.Row>
  </Table.Head>
);

/** One row of the table Figma draws: avatar and name, two texts, a select and the row menu. */
function MemberRow({ member, size = 'lg' }: { member: Member; size?: TableSize }) {
  const control = size === 'lg' ? 'sm' : 'xs';
  return (
    <Table.Row>
      <TableCell
        scope="row"
        leadSize="lg"
        lead={
          <Avatar status={member.pending ? undefined : <Status variant="success" />}>
            {member.initials}
          </Avatar>
        }
      >
        {member.name}
      </TableCell>
      <TableCell>{member.email}</TableCell>
      <TableCell>{member.invited}</TableCell>
      {member.pending ? (
        <TableCell
          right={
            <Tag variant="info" size="sm">
              Invite pending
            </Tag>
          }
        />
      ) : (
        <TableCell
          right={
            <Select size={control} aria-label={`Role of ${member.name}`} defaultValue={member.role}>
              {roles}
            </Select>
          }
        />
      )}
      <TableCell
        right={
          <IconButton variant="quaternary" size="sm" aria-label={`Actions for ${member.name}`}>
            <IconMoreVertical />
          </IconButton>
        }
      />
    </Table.Row>
  );
}

const rows = (list: Member[], size?: TableSize) =>
  list.map((member) => <MemberRow key={member.email} member={member} size={size} />);

const body: ReactNode = <Table.Body>{rows(members)}</Table.Body>;

/** The page is kept in the parent: the table shows the rows of the current page. */
function PaginatedExample() {
  const perPage = 4;
  const [page, setPage] = useState(1);
  const visible = moreMembers.slice((page - 1) * perPage, page * perPage);
  return (
    <Table
      caption="Members"
      pagination={
        <Pagination
          aria-label="Members pages"
          count={Math.ceil(moreMembers.length / perPage)}
          page={page}
          onPageChange={setPage}
        />
      }
    >
      {head}
      <Table.Body>{rows(visible)}</Table.Body>
    </Table>
  );
}

/** Row selection is the consumer's: a checkbox in the first cell of each row and of the header. */
function SelectableExample() {
  const [selected, setSelected] = useState<string[]>([members[1]!.email]);
  const all = selected.length === members.length;
  const toggle = (email: string) =>
    setSelected((current) =>
      current.includes(email) ? current.filter((entry) => entry !== email) : [...current, email],
    );
  return (
    <Table caption="Members, selectable">
      <Table.Head>
        <Table.Row>
          <TableCell
            leadAction={
              <Checkbox
                size="sm"
                aria-label="Select every member"
                checked={all}
                indeterminate={!all && selected.length > 0}
                onCheckedChange={() => setSelected(all ? [] : members.map((member) => member.email))}
              />
            }
            rightIcon={<IconArrowUpDown />}
          >
            Members
          </TableCell>
          <TableCell>Email</TableCell>
          <TableCell>Invited</TableCell>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {members.map((member) => (
          <Table.Row key={member.email}>
            <TableCell
              scope="row"
              leadAction={
                <Checkbox
                  aria-label={`Select ${member.name}`}
                  checked={selected.includes(member.email)}
                  onCheckedChange={() => toggle(member.email)}
                />
              }
            >
              {member.name}
            </TableCell>
            <TableCell>{member.email}</TableCell>
            <TableCell>{member.invited}</TableCell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}

const sizeNotes: Record<TableSize, string> = {
  md: 'Not drawn by Figma inside a table: the md cells keep their own paddings, and a row is as tall as its tallest cell.',
  lg: 'The table Figma draws: every row 56px tall, the content centred.',
};

export default defineStories<TableProps>({
  title: 'Table',
  level: 'organisms',
  component: Table,
  description:
    'A data table on a raised surface: a real <table> of TableCells that scrolls inside the surface when it does not fit, with a header that stays in place and an optional Pagination under it.',
  usage: [
    'Use it for sets of records that are compared column by column. Build it with Table.Head, Table.Body and Table.Row, and fill the rows with TableCell: the cells of Table.Head are column headers without being told; set scope="row" on the body cell that names its row.',
    'Name every table: caption renders a visually hidden <caption>, since Figma draws none; aria-label and aria-labelledby (a heading above the table) work too, and go to the <table>.',
    'size is the size of the body cells, which take it from the table; a size on a cell still wins. lg is the table Figma draws, with rows 56px tall. md is not drawn inside a table: its cells keep their own paddings.',
    'The table scrolls inside its surface. Columns that do not fit scroll sideways; give the surface a height or a max-height (className or style) and the rows scroll under the header. While it scrolls, the area is a named, focusable region, so it can be scrolled from the keyboard.',
    'pagination takes a Pagination and keeps it under the rows, outside the scrolling area. Sorting, selection and row actions are yours: the cells take the controls and the headers take aria-sort.',
  ],
  figma: { page: 'Tables', components: ['Table'] },
  args: {
    caption: 'Members',
    size: 'lg',
    children: (
      <>
        {head}
        {body}
      </>
    ),
    pagination: <Pagination count={10} defaultPage={1} />,
  },
  controls: {
    size: { type: 'radio', options: tableSizes },
    caption: { type: 'text', description: 'Names the table; visually hidden.' },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'The table Figma draws, with its pagination. Every prop is editable from the Controls panel.',
      layout: 'padded',
    },
    ...tableSizes.map((size) => ({
      name: `Size ${size}`,
      description: sizeNotes[size],
      layout: 'padded' as const,
      controls: false as const,
      render: () => (
        <Table caption={`Members, ${size}`} size={size}>
          {head}
          <Table.Body>{rows(members, size)}</Table.Body>
        </Table>
      ),
    })),
    {
      name: 'With pagination',
      description:
        'Figma Pagination=true: the pagination sits under the rows, outside the scrolling area, and drives the rows shown.',
      layout: 'padded',
      controls: false,
      render: () => <PaginatedExample />,
    },
    {
      name: 'Scrolling',
      description:
        'Figma Scroller=true. With a max-height the rows scroll under the header; columns that do not fit scroll sideways. While it scrolls, the area can be focused and scrolled with the arrow keys.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="A max-height: the rows scroll under the header">
            <Table caption="Members, scrolling rows" style={{ inlineSize: '100%', maxBlockSize: '20rem' }}>
              {head}
              <Table.Body>{rows(moreMembers)}</Table.Body>
            </Table>
          </Labeled>
          <Labeled label="A narrow container: the columns scroll sideways">
            <Table
              caption="Members, scrolling columns"
              style={{ inlineSize: '100%', maxInlineSize: '25rem' }}
              pagination={<Pagination aria-label="Narrow table pages" variant="less-pages" count={10} />}
            >
              {head}
              {body}
            </Table>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Loading',
      description:
        'TableCell draws the loading state: the table keeps its header and the height of its rows while the data arrives.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Table caption="Members, loading" aria-busy="true">
          {head}
          <Table.Body>
            {members.slice(0, 3).map((member) => (
              <Table.Row key={member.email}>
                <TableCell scope="row" loading>
                  {member.name}
                </TableCell>
                <TableCell loading />
                <TableCell loading />
                <TableCell loading />
                <TableCell loading />
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      ),
    },
    {
      name: 'Selectable rows',
      description:
        'A composition: a checkbox in the first cell of each row and in the header. Figma draws no selected look for a row.',
      layout: 'padded',
      controls: false,
      render: () => <SelectableExample />,
    },
  ],
});
