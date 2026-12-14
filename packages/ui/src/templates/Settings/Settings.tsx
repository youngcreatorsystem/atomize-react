import { forwardRef, useId, useState, type FormEvent, type HTMLAttributes } from 'react';
import { Popover } from 'radix-ui';
import clsx from 'clsx';
import { Avatar } from '../../components/Avatar';
import { Button } from '../../components/Button';
import { IconButton } from '../../components/IconButton';
import { Input } from '../../components/Input';
import { ListItem } from '../../components/ListItem';
import { Logomark } from '../../components/Logo';
import { Pagination } from '../../components/Pagination';
import { Select } from '../../components/Select';
import { Sidebar } from '../../components/Sidebar';
import { SidebarNav } from '../../components/SidebarNav';
import { Switcher } from '../../components/Switcher';
import { Table } from '../../components/Table';
import { TableCell } from '../../components/TableCell';
import {
  IconChevronDown,
  IconDarkTheme,
  IconEditNote,
  IconFilter,
  IconLightTheme,
  IconLogout,
  IconMoreVertical,
  IconPlus,
  IconPlusCircle,
  IconSend,
  IconSettings,
  IconSystemTheme,
  IconUser,
} from '../../icons';
import { usePortalTheme } from '../../theme/usePortalTheme';
import {
  account,
  appNav,
  members,
  pagination,
  roles,
  settingsNav,
  supportNav,
  type Member,
  type NavItem,
} from './data';
import { profile } from './images';
import styles from './Settings.module.css';

/** The three options of the theme switcher in the account menu. */
export const settingsThemes = ['system', 'light', 'dark'] as const;

export type SettingsTheme = (typeof settingsThemes)[number];

export interface SettingsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Option selected in the theme switcher of the account menu, when controlled. Use with `onThemeChange`. */
  theme?: SettingsTheme;
  /** Option selected in the theme switcher at first, when uncontrolled. Figma draws `system`. */
  defaultTheme?: SettingsTheme;
  /**
   * Called with the option the user picks in the theme switcher. The screen
   * does not change theme by itself: apply the value to your `ThemeProvider`.
   */
  onThemeChange?: (theme: SettingsTheme) => void;
  /** Whether the account menu is open, when controlled. Use with `onAccountMenuOpenChange`. */
  accountMenuOpen?: boolean;
  /**
   * Whether the account menu starts open, when uncontrolled. Figma draws it
   * open; the screen starts with it closed, as a page does.
   */
  defaultAccountMenuOpen?: boolean;
  /** Called when the account menu opens or closes. */
  onAccountMenuOpenChange?: (open: boolean) => void;
}

/** The links of a navigation of the rail: the icon is all the rail draws, the label is the name. */
const railItems = (items: readonly NavItem[]) =>
  items.map(({ label, href, icon: ItemIcon, current }) => (
    <Sidebar.Item key={href} href={href} current={current} leftIcon={<ItemIcon />}>
      {label}
    </Sidebar.Item>
  ));

/**
 * The mark before a name. A photograph is the round image of the row; without
 * a source, and for the members Figma draws without one, it is an `Avatar`.
 */
function leadOf(picture: Member['picture']) {
  if (picture.type === 'image' && picture.src) return { imageSrc: picture.src };
  return { lead: <Avatar>{picture.type === 'initials' ? picture.text : undefined}</Avatar> };
}

/** One row of the table: the member, two texts, the role or the pending invitation, and the row actions. */
function memberRow(member: Member) {
  return (
    <Table.Row key={member.email}>
      <TableCell scope="row" leadSize="lg" {...leadOf(member.picture)}>
        {member.name}
      </TableCell>
      <TableCell>{member.email}</TableCell>
      <TableCell>{member.invited}</TableCell>
      {member.role ? (
        <TableCell
          right={
            <Select
              size="sm"
              variant="focus"
              aria-label={`Role of ${member.name}`}
              defaultValue={member.role}
            >
              {roles.map((role) => (
                <Select.Item key={role.value} value={role.value}>
                  {role.label}
                </Select.Item>
              ))}
            </Select>
          }
        />
      ) : (
        <TableCell>
          <span className={styles.pending}>Invite Pending</span>
        </TableCell>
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

/** The example sends nothing: the form only keeps the page from reloading. */
const keepPage = (event: FormEvent<HTMLFormElement>) => event.preventDefault();

/**
 * "Example 2 — Settings": the team page of an app's settings. The rail of the
 * app with the account menu, the navigation of the settings, and the page: a
 * title, a card to invite members and the table of the team.
 */
export const Settings = forwardRef<HTMLDivElement, SettingsProps>(function Settings(
  {
    theme,
    defaultTheme = 'system',
    onThemeChange,
    accountMenuOpen,
    defaultAccountMenuOpen = false,
    onAccountMenuOpenChange,
    className,
    ...rest
  },
  ref,
) {
  const id = useId();
  const portalTheme = usePortalTheme();
  // The switcher lives in the menu, which leaves the page when it closes: the selection is kept here.
  const [uncontrolledTheme, setUncontrolledTheme] = useState<SettingsTheme>(defaultTheme);
  const selectedTheme = theme ?? uncontrolledTheme;
  const handleThemeChange = (value: string) => {
    const next = value as SettingsTheme;
    setUncontrolledTheme(next);
    onThemeChange?.(next);
  };

  const accountMenu = (
    <Popover.Root
      open={accountMenuOpen}
      defaultOpen={defaultAccountMenuOpen}
      onOpenChange={onAccountMenuOpenChange}
    >
      <Popover.Trigger asChild>
        <button type="button" className={styles.accountTrigger} aria-label="Account">
          <Avatar src={profile} />
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        {/* Figma: 8px from the rail (20px from the avatar), its bottom edge 8px under the avatar's. */}
        <Popover.Content
          {...portalTheme}
          className={styles.account}
          aria-label="Account"
          side="right"
          align="end"
          sideOffset={20}
          alignOffset={-8}
          collisionPadding={8}
        >
          <ListItem
            size="md"
            leadSize="lg"
            {...(profile ? { imageSrc: profile } : { lead: <Avatar /> })}
            description={account.handle}
            rightIcon={<IconEditNote />}
          >
            {account.name}
          </ListItem>
          <div className={styles.theme}>
            <span id={`${id}-theme`} className={styles.themeLabel}>
              Theme
            </span>
            <Switcher
              variant="secondary"
              size="sm"
              aria-labelledby={`${id}-theme`}
              value={selectedTheme}
              onValueChange={handleThemeChange}
            >
              <Switcher.Item value="system" aria-label="System" leftIcon={<IconSystemTheme />} />
              <Switcher.Item value="light" aria-label="Light" leftIcon={<IconLightTheme />} />
              <Switcher.Item value="dark" aria-label="Dark" leftIcon={<IconDarkTheme />} />
            </Switcher>
          </div>
          <ul className={styles.accountLinks}>
            <li>
              <ListItem asChild variant="menu" leftIcon={<IconUser />}>
                <a href="#profile">Profile</a>
              </ListItem>
            </li>
            <li>
              <ListItem asChild variant="menu" leftIcon={<IconSettings />}>
                <a href="#settings">Settings</a>
              </ListItem>
            </li>
            <li>
              <ListItem asChild variant="menu" leftIcon={<IconLogout />}>
                <button type="button">Logout</button>
              </ListItem>
            </li>
          </ul>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );

  return (
    <div ref={ref} className={clsx(styles.root, className)} {...rest}>
      {/* Figma "Sidebar", State=collapsed: the rail of the app. Its header expands it. */}
      <div className={styles.rail}>
        <Sidebar
          defaultCollapsed
          activeVariant="secondary"
          logo={<Logomark variant="placeholder" size="100%" />}
          title="Atomize Design"
          actions={
            <Sidebar.Action variant="primary-flat" icon={<IconPlus />}>
              Create new item
            </Sidebar.Action>
          }
          footer={<Sidebar.Section aria-label="Support">{railItems(supportNav)}</Sidebar.Section>}
          profile={accountMenu}
        >
          {/* The heading keeps the room Figma leaves over the items of the rail, and shows once expanded. */}
          <Sidebar.Section heading="General" aria-label="Main">
            {railItems(appNav)}
          </Sidebar.Section>
        </Sidebar>
      </div>

      {/* Figma "Sidebar", State=expanded with its header, actions and footer hidden: the pages of the settings. */}
      <div className={styles.panel}>
        {settingsNav.map((section) => (
          <div key={section.id} className={styles.section}>
            <span id={`${id}-${section.id}`} className={styles.sectionHeading}>
              {section.heading}
            </span>
            <SidebarNav size="md" activeVariant="secondary" aria-labelledby={`${id}-${section.id}`}>
              {section.items.map(({ label, href, icon: ItemIcon, current }) => (
                <SidebarNav.Item key={href} href={href} current={current} leftIcon={<ItemIcon />}>
                  {label}
                </SidebarNav.Item>
              ))}
            </SidebarNav>
          </div>
        ))}
      </div>

      <main className={styles.content}>
        <header className={styles.header}>
          <h1 className={styles.title}>Team settings</h1>
          <p className={styles.subtitle}>Manage and view your coworkers</p>
        </header>
        <div className={styles.body}>
          <section className={styles.card} aria-labelledby={`${id}-invite`}>
            <h2 id={`${id}-invite`} className={styles.cardTitle}>
              Invite members
            </h2>
            <form className={styles.invite} onSubmit={keepPage}>
              <div className={styles.inviteField}>
                <Input
                  type="email"
                  name="email"
                  aria-label="Invite other team members by email"
                  placeholder="Invite other team members by email"
                  leftIcon={<IconPlusCircle />}
                  button={
                    <Button variant="flat" rightIcon={<IconChevronDown />}>
                      Can edit
                    </Button>
                  }
                />
              </div>
              <Button type="submit" leftIcon={<IconSend />} secondaryText="(1)">
                Send Invite
              </Button>
            </form>
          </section>
          <div className={styles.members}>
            <Table
              caption="Team members"
              pagination={
                <Pagination
                  aria-label="Team members pages"
                  count={pagination.pages}
                  defaultPage={1}
                  goToPage
                  pageSizeOptions={pagination.pageSizes}
                  defaultPageSize={pagination.pageSize}
                />
              }
            >
              <Table.Head>
                <Table.Row>
                  <TableCell leftIcon={<IconFilter />}>Members</TableCell>
                  <TableCell>Email</TableCell>
                  <TableCell>Invited</TableCell>
                  <TableCell>Invitation</TableCell>
                  <TableCell>Role</TableCell>
                </Table.Row>
              </Table.Head>
              <Table.Body>{members.map(memberRow)}</Table.Body>
            </Table>
          </div>
        </div>
      </main>
    </div>
  );
});
