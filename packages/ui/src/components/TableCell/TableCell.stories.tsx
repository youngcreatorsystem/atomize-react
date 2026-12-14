import type { CSSProperties, ReactNode } from 'react';
import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { IconArrowUpDown, IconCalendar, IconInfo, IconMoreVertical, IconUser } from '../../icons';
import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { IconButton } from '../IconButton';
import { listItemLeadSizes } from '../ListItem';
import { Select } from '../Select';
import { Tag } from '../Tag';
import { Token } from '../Token';
import {
  TableCell,
  tableCellScopes,
  tableCellSizes,
  tableCellTypes,
  type TableCellProps,
  type TableCellSize,
} from './TableCell';

const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const table: CSSProperties = {
  inlineSize: '100%',
  borderCollapse: 'collapse',
  borderSpacing: 0,
};

/** A cell lives in a row of a table: the fixture every story puts around it. */
function Table({
  caption,
  head,
  children,
  style,
}: {
  caption: string;
  head?: ReactNode;
  children?: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <table style={{ ...table, ...style }}>
      <caption
        style={{
          position: 'absolute',
          inlineSize: 1,
          blockSize: 1,
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          whiteSpace: 'nowrap',
        }}
      >
        {caption}
      </caption>
      {head ? <thead>{head}</thead> : null}
      {children ? <tbody>{children}</tbody> : null}
    </table>
  );
}

const roles = (
  <>
    <Select.Item value="admin">Admin</Select.Item>
    <Select.Item value="editor">Editor</Select.Item>
    <Select.Item value="viewer">Viewer</Select.Item>
  </>
);

const members = [
  { name: 'Ada Lovelace', email: 'ada@example.com', role: 'admin', amount: '$1,200', status: 'Paid' },
  { name: 'Grace Hopper', email: 'grace@example.com', role: 'editor', amount: '$860', status: 'Paid' },
  { name: 'Alan Turing', email: 'alan@example.com', role: 'viewer', amount: '$0', status: 'Due' },
] as const;

/** One body size with the content Figma draws in it. */
function BodySheet({ size }: { size: TableCellSize }) {
  const control = size === 'md' ? 'sm' : 'md';
  return (
    <Stack>
      <Labeled label="Text">
        <Table caption={`Text cells, ${size}`}>
          <tr>
            <TableCell size={size}>Primary</TableCell>
            <TableCell size={size} secondaryText="• Secondary">
              Primary
            </TableCell>
            <TableCell size={size} secondaryText="• Secondary" description="Description">
              Primary
            </TableCell>
          </tr>
        </Table>
      </Labeled>
      <Labeled label="Lead control, icon, image and description icon">
        <Table caption={`Leading content, ${size}`}>
          <tr>
            <TableCell size={size} leadAction={<Checkbox size={control} aria-label="Select the row" />}>
              Primary
            </TableCell>
            <TableCell size={size} leftIcon={<IconUser />}>
              Primary
            </TableCell>
            <TableCell size={size} imageSrc={avatar} description="Description" descriptionIcon={<IconInfo />}>
              Primary
            </TableCell>
          </tr>
        </Table>
      </Labeled>
      <Labeled label="Trailing text group">
        <Table caption={`Trailing text, ${size}`}>
          <tr>
            <TableCell
              size={size}
              trailPrimaryText="Trail"
              trailSecondaryText="• Secondary"
              trailDescription="Description"
              trailDescriptionIcon={<IconInfo />}
            >
              Primary
            </TableCell>
          </tr>
        </Table>
      </Labeled>
      <Labeled label="Icons, tags and actions at the end">
        <Table caption={`Trailing content, ${size}`}>
          <tr>
            <TableCell
              size={size}
              rightIcon={
                <>
                  <IconInfo />
                  <IconCalendar />
                </>
              }
            >
              Primary
            </TableCell>
            <TableCell
              size={size}
              right={
                <>
                  <Tag variant="secondary" size="sm">
                    Label
                  </Tag>
                  <Tag variant="info" size="sm">
                    Label
                  </Tag>
                </>
              }
            >
              Primary
            </TableCell>
            <TableCell
              size={size}
              right={
                <>
                  <IconButton variant="secondary" size="sm" aria-label="More actions">
                    <IconMoreVertical />
                  </IconButton>
                  <Select size="sm" aria-label="Role" defaultValue="admin">
                    {roles}
                  </Select>
                  <Button variant="secondary" size="sm">
                    Button
                  </Button>
                  <Button variant="tertiary" size="sm">
                    Button
                  </Button>
                </>
              }
            >
              Primary
            </TableCell>
          </tr>
        </Table>
      </Labeled>
    </Stack>
  );
}

const sizeNotes: Record<TableCellSize, string> = {
  md: 'Figma Size=md: 13px text, 18px icons, images of 20, 28 and 36px, 10px vertical padding. Checkboxes are sm.',
  lg: 'Figma Size=lg: 15px text, 20px icons, images of 24, 32 and 40px, 12px vertical padding. Checkboxes are md.',
};

const sizeStories: Story<TableCellProps>[] = tableCellSizes.map((size) => ({
  name: `Size ${size}`,
  description: sizeNotes[size],
  layout: 'padded',
  controls: false,
  render: () => <BodySheet size={size} />,
}));

export default defineStories<TableCellProps>({
  title: 'TableCell',
  level: 'molecules',
  component: TableCell,
  description:
    'A cell of a table: the content of a ListItem in a <td>, or a <th> for headers, with the line under it. Two body sizes, a header type and a loading state.',
  usage: [
    'Use it inside a <tr> of a <table>: it renders the cell element itself. Inside a Table it takes its size from the table, and the cells of Table.Head are headers without being told; in a <table> of your own, set size and type on each cell.',
    'type="header" is a column header: a <th scope="col"> with quieter text. For the cell that names its row, keep the default type and set scope="row": it becomes a <th scope="row"> that looks like a body cell.',
    'The content slots are the ones of ListItem: a lead control, an icon or image, the text group, a trailing text group aligned to the end, then icons, tags and actions. A header draws only the first line of text, without the trailing group.',
    'Figma defines no alignment for a cell: the content starts at the start of the cell, and the text group pushes the trailing text group to the end.',
    'loading swaps the content for the placeholder and sets aria-busy; keep passing the primary text so assistive technology still reads it.',
    'Every native cell attribute (colSpan, rowSpan, headers, aria-sort…) and the ref go to the <td> or <th>.',
  ],
  figma: { page: 'Tables', components: ['Table_cell'] },
  args: {
    children: 'Primary',
    type: 'default',
    size: 'md',
    leadSize: 'md',
    loading: false,
    secondaryText: '• Secondary',
    description: 'Description',
  },
  controls: {
    type: { type: 'radio', options: tableCellTypes },
    size: { type: 'radio', options: tableCellSizes },
    loading: { type: 'boolean' },
    scope: { type: 'select', options: tableCellScopes },
    leadSize: { type: 'radio', options: listItemLeadSizes },
    children: { type: 'text', description: 'Primary text.' },
    secondaryText: { type: 'text' },
    description: { type: 'text' },
    trailPrimaryText: { type: 'text' },
    trailSecondaryText: { type: 'text' },
    trailDescription: { type: 'text' },
    leftIcon: { type: 'icon' },
    descriptionIcon: { type: 'icon' },
    trailDescriptionIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    imageSrc: { type: 'text' },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'Every prop, editable from the Controls panel. The cell is rendered in a one-row table, where it is valid.',
      layout: 'padded',
      render: (args) => (
        <Table caption="Playground" style={{ maxInlineSize: 520 }}>
          <tr>
            <TableCell {...args} />
          </tr>
        </Table>
      ),
    },
    {
      name: 'Type default',
      description: 'Figma Type=default: a cell of the body, a <td>, in the two sizes.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {tableCellSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Table caption={`Body cell, ${size}`} style={{ maxInlineSize: 520 }}>
                <tr>
                  <TableCell
                    size={size}
                    imageSrc={avatar}
                    secondaryText="• Secondary"
                    description="Description"
                    trailPrimaryText="Trail"
                    trailDescription="Description"
                  >
                    Primary
                  </TableCell>
                </tr>
              </Table>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Type header',
      description:
        'Figma Type=header: a <th scope="col"> in one size, with low-emphasis text, 14px icons at the end and extra-small controls.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Text, icon and sorting icon">
            <Table
              caption="Header cells"
              head={
                <tr>
                  <TableCell type="header">Primary</TableCell>
                  <TableCell type="header" secondaryText="• Secondary" leftIcon={<IconUser />}>
                    Primary
                  </TableCell>
                  <TableCell type="header" rightIcon={<IconArrowUpDown />}>
                    Primary
                  </TableCell>
                </tr>
              }
            />
          </Labeled>
          <Labeled label="Select all, image and controls">
            <Table
              caption="Header cells with controls"
              head={
                <tr>
                  <TableCell
                    type="header"
                    leadAction={<Checkbox aria-label="Select every row" />}
                    imageSrc={avatar}
                  >
                    Primary
                  </TableCell>
                  <TableCell
                    type="header"
                    right={
                      <>
                        <IconButton variant="secondary" size="xs" aria-label="Column options">
                          <IconMoreVertical />
                        </IconButton>
                        <Select size="xs" aria-label="Period" defaultValue="month">
                          <Select.Item value="week">This week</Select.Item>
                          <Select.Item value="month">This month</Select.Item>
                          <Select.Item value="year">This year</Select.Item>
                        </Select>
                      </>
                    }
                  >
                    Primary
                  </TableCell>
                </tr>
              }
            />
          </Labeled>
        </Stack>
      ),
    },
    ...sizeStories,
    {
      name: 'Loading',
      description:
        'Figma State=loading: two round placeholders and a bar take the place of the content, in the header and in the two body sizes. The cell is marked busy.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Header">
            <Table
              caption="Loading header"
              style={{ maxInlineSize: 520 }}
              head={
                <tr>
                  <TableCell type="header" loading>
                    Member
                  </TableCell>
                </tr>
              }
            />
          </Labeled>
          {tableCellSizes.map((size) => (
            <Labeled key={size} label={`Body, ${size}`}>
              <Table caption={`Loading cell, ${size}`} style={{ maxInlineSize: 520 }}>
                <tr>
                  <TableCell size={size} loading />
                </tr>
              </Table>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Lead items',
      description:
        'The image comes in three sizes that scale with the cell; lead takes any other mark and sizes Token, Network and Wallet the same way.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Table caption="Lead items">
          <tr>
            <TableCell leadSize="sm" imageSrc={avatar}>
              Small image
            </TableCell>
            <TableCell leadSize="md" imageSrc={avatar} description="ada@example.com">
              Medium image
            </TableCell>
            <TableCell leadSize="lg" imageSrc={avatar} description="ada@example.com">
              Large image
            </TableCell>
          </tr>
          <tr>
            <TableCell leadSize="sm" lead={<Token name="btc" />}>
              Bitcoin
            </TableCell>
            <TableCell lead={<Token name="eth" />} description="ETH">
              Ethereum
            </TableCell>
            <TableCell lead={<Avatar size="sm">AR</Avatar>} description="An Avatar is sized by the cell">
              Ashley Robinson
            </TableCell>
          </tr>
        </Table>
      ),
    },
    {
      name: 'In a table',
      description:
        'Header and body cells together: a select-all column, row headers, a select, an amount, a tag, row actions and a loading row.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Table
          caption="Team members"
          head={
            <tr>
              <TableCell type="header" leadAction={<Checkbox aria-label="Select every member" />}>
                Member
              </TableCell>
              <TableCell type="header">Role</TableCell>
              <TableCell type="header" rightIcon={<IconArrowUpDown />}>
                Billed
              </TableCell>
              <TableCell type="header">Status</TableCell>
              <TableCell type="header">Actions</TableCell>
            </tr>
          }
        >
          {members.map(({ name, email, role, amount, status }) => (
            <tr key={email}>
              <TableCell
                scope="row"
                leadAction={<Checkbox size="sm" aria-label={`Select ${name}`} />}
                imageSrc={avatar}
                description={email}
              >
                {name}
              </TableCell>
              <TableCell
                right={
                  <Select size="sm" aria-label={`Role of ${name}`} defaultValue={role}>
                    {roles}
                  </Select>
                }
              />
              <TableCell trailPrimaryText={amount} trailSecondaryText="USD" />
              <TableCell
                right={
                  <Tag variant={status === 'Paid' ? 'success' : 'warning'} size="sm">
                    {status}
                  </Tag>
                }
              />
              <TableCell
                right={
                  <>
                    <Button variant="secondary" size="sm">
                      Edit
                    </Button>
                    <IconButton variant="secondary" size="sm" aria-label={`More actions for ${name}`}>
                      <IconMoreVertical />
                    </IconButton>
                  </>
                }
              />
            </tr>
          ))}
          <tr>
            <TableCell loading />
            <TableCell loading />
            <TableCell loading />
            <TableCell loading />
            <TableCell loading />
          </tr>
        </Table>
      ),
    },
  ],
});
