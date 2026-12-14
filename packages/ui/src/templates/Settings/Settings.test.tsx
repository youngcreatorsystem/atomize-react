import { createRef } from 'react';
import { createEvent, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { members } from './data';
import { Settings } from './Settings';

/**
 * jsdom has no layout, no ResizeObserver and no pointer capture. Radix needs
 * the first two to place the account menu and the scrolling areas, and the
 * last for the selects.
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

/**
 * Presses an arrow key the way a person does: the selection follows focus
 * while the key is still down, so the release comes in a second step.
 */
async function press(user: ReturnType<typeof userEvent.setup>, key: 'ArrowLeft' | 'ArrowRight') {
  await user.keyboard(`{${key}>}`);
  await user.keyboard(`{/${key}}`);
}

const rail = () => screen.getByRole('complementary', { name: 'Sidebar' });
const accountTrigger = () => screen.getByRole('button', { name: 'Account' });
const accountMenu = () => screen.getByRole('dialog', { name: 'Account' });
const table = () => screen.getByRole('table', { name: 'Team members' });
const row = (name: string) => within(table()).getByRole('row', { name: new RegExp(`^${name}`) });

describe('Settings', () => {
  describe('structure', () => {
    it('renders the landmarks of the screen: the rail, four navigations, main and the pagination', () => {
      render(<Settings />);
      expect(screen.getAllByRole('main')).toHaveLength(1);
      expect(screen.getAllByRole('complementary')).toHaveLength(1);
      expect(rail()).toHaveAttribute('data-state', 'collapsed');
      const names = screen
        .getAllByRole('navigation')
        .map(
          (nav) =>
            nav.getAttribute('aria-label') ??
            document.getElementById(nav.getAttribute('aria-labelledby') ?? '')?.textContent,
        );
      expect(names).toEqual(['Main', 'Support', 'General', 'WORKSPACE', 'Team members pages']);
      // Testing Library reports the `<header>` of the page as a banner, although inside `<main>` it is not a landmark.
      expect(screen.getByRole('banner').closest('main')).toBe(screen.getByRole('main'));
    });

    it('has the headings in order: the title of the page, then the card', () => {
      render(<Settings />);
      const headings = screen.getAllByRole('heading');
      expect(headings.map((heading) => [heading.tagName, heading.textContent])).toEqual([
        ['H1', 'Team settings'],
        ['H2', 'Invite members'],
      ]);
      expect(screen.getByText('Manage and view your coworkers')).toBeInTheDocument();
      expect(screen.getByRole('main')).toContainElement(headings[0]!);
    });

    it('forwards the ref, className and other attributes to the root', () => {
      const ref = createRef<HTMLDivElement>();
      render(<Settings ref={ref} className="custom" data-testid="screen" />);
      const root = screen.getByTestId('screen');
      expect(ref.current).toBe(root);
      expect(root).toHaveClass('root', 'custom');
      expect(root).toContainElement(screen.getByRole('main'));
    });
  });

  describe('rail', () => {
    it('lists the destinations of the app by name, the icons being all it draws', () => {
      render(<Settings />);
      const main = within(rail()).getByRole('navigation', { name: 'Main' });
      const links = within(main).getAllByRole('link');
      expect(links.map((link) => link.textContent)).toEqual([
        'Activity',
        'All',
        'Line chart',
        'Folder',
        'User',
      ]);
      const current = within(main).getByRole('link', { current: 'page' });
      expect(current).toHaveTextContent('User');
      expect(current).toHaveClass('secondary', 'md');

      const support = within(rail()).getByRole('navigation', { name: 'Support' });
      expect(
        within(support)
          .getAllByRole('link')
          .map((link) => link.textContent),
      ).toEqual(['Doc', 'Help']);
    });

    it('draws the main action as a primary-flat icon button', () => {
      render(<Settings />);
      const action = within(rail()).getByRole('button', { name: 'Create new item' });
      expect(action).toHaveClass('primaryFlat', 'md', 'iconOnly');
    });

    it('expands into the full sidebar from its header, and collapses again', async () => {
      const user = userEvent.setup();
      render(<Settings />);
      expect(within(rail()).queryByText('Atomize Design')).not.toBeInTheDocument();
      await user.click(within(rail()).getByRole('button', { name: 'Expand sidebar' }));
      expect(rail()).toHaveAttribute('data-state', 'expanded');
      expect(within(rail()).getByText('Atomize Design')).toBeInTheDocument();
      expect(within(rail()).getByRole('button', { name: 'Create new item' })).not.toHaveClass('iconOnly');
      await user.click(within(rail()).getByRole('button', { name: 'Collapse sidebar' }));
      expect(rail()).toHaveAttribute('data-state', 'collapsed');
    });
  });

  describe('settings navigation', () => {
    it('groups the pages under the two headings Figma writes', () => {
      render(<Settings />);
      const general = screen.getByRole('navigation', { name: 'General' });
      expect(
        within(general)
          .getAllByRole('link')
          .map((link) => link.textContent),
      ).toEqual(['Edit profile', 'Account settings']);
      const workspace = screen.getByRole('navigation', { name: 'WORKSPACE' });
      expect(
        within(workspace)
          .getAllByRole('link')
          .map((link) => link.textContent),
      ).toEqual(['Plans & Billing', 'Personalization', 'Team']);
      expect(rail()).not.toContainElement(general);
    });

    it('marks Team as the current page, painted as active-secondary', () => {
      render(<Settings />);
      const workspace = screen.getByRole('navigation', { name: 'WORKSPACE' });
      const current = within(workspace).getByRole('link', { current: 'page' });
      expect(current).toHaveTextContent('Team');
      expect(current).toHaveClass('secondary', 'md');
      const general = screen.getByRole('navigation', { name: 'General' });
      expect(within(general).queryByRole('link', { current: 'page' })).not.toBeInTheDocument();
    });
  });

  describe('invite card', () => {
    it('is a region named by its heading, with the field, the permission button and the action', () => {
      render(<Settings />);
      const card = screen.getByRole('region', { name: 'Invite members' });
      const field = within(card).getByRole('textbox', { name: 'Invite other team members by email' });
      expect(field).toHaveAttribute('type', 'email');
      expect(field).toHaveAttribute('placeholder', 'Invite other team members by email');
      expect(within(card).getByRole('button', { name: 'Can edit' })).toHaveClass('flat', 'sm');
      const send = within(card).getByRole('button', { name: 'Send Invite (1)' });
      expect(send).toHaveClass('primary', 'md');
      expect(send).toHaveAttribute('type', 'submit');
    });

    it('takes an address and keeps the page when the form is sent', async () => {
      const user = userEvent.setup();
      render(<Settings />);
      const field = screen.getByRole('textbox', { name: 'Invite other team members by email' });
      await user.type(field, 'ada@example.com');
      expect(field).toHaveValue('ada@example.com');
      const form = field.closest('form');
      if (!form) throw new Error('No form');
      const submit = createEvent.submit(form);
      fireEvent(form, submit);
      expect(submit.defaultPrevented).toBe(true);
    });
  });

  describe('table', () => {
    it('is a table named by its caption, with the five columns Figma writes', () => {
      render(<Settings />);
      const headers = within(table()).getAllByRole('columnheader');
      expect(headers.map((header) => header.textContent)).toEqual([
        'Members',
        'Email',
        'Invited',
        'Invitation',
        'Role',
      ]);
      expect(table().closest('.root.lg')).not.toBeNull();
    });

    it('lists the five members, each row named by the member', () => {
      render(<Settings />);
      const names = ['Rosalie Brooks', 'Ashley Robinson', 'Jordan Blake', 'Ryan Anscher', 'Emily Anderson'];
      expect(members.map((member) => member.name)).toEqual(names);
      const headers = within(table()).getAllByRole('rowheader');
      expect(headers).toHaveLength(names.length);
      // The marks before the names are decorative: the name alone names the row.
      names.forEach((name, index) => expect(headers[index]).toHaveAccessibleName(name));
      const ashley = within(row('Ashley Robinson')).getAllByRole('cell');
      expect(ashley[0]).toHaveTextContent('ashleyrobinson@gmail.com');
      expect(ashley[1]).toHaveTextContent('4 days ago');
    });

    it('shows the pending invitation of the first member in the place of a role', () => {
      render(<Settings />);
      const rosalie = row('Rosalie Brooks');
      expect(within(rosalie).getByText('Invite Pending')).toHaveClass('pending');
      expect(within(rosalie).queryByRole('combobox')).not.toBeInTheDocument();
    });

    it.each([
      ['Ashley Robinson', 'Admin'],
      ['Jordan Blake', 'Editor'],
      ['Ryan Anscher', 'Editor'],
      ['Emily Anderson', 'Editor'],
    ])('gives %s a role select showing %s', (name, role) => {
      render(<Settings />);
      const select = within(row(name)).getByRole('combobox', { name: `Role of ${name}` });
      expect(select).toHaveTextContent(role);
      expect(select).toHaveClass('focus', 'sm');
    });

    it('changes a role with the keyboard', async () => {
      const user = userEvent.setup();
      render(<Settings />);
      const select = screen.getByRole('combobox', { name: 'Role of Jordan Blake' });
      select.focus();
      await user.keyboard('{Enter}');
      await user.click(await screen.findByRole('option', { name: 'Admin' }));
      expect(screen.getByRole('combobox', { name: 'Role of Jordan Blake' })).toHaveTextContent('Admin');
    });

    it('ends every row with its actions button', () => {
      render(<Settings />);
      for (const member of members) {
        const actions = within(row(member.name)).getByRole('button', { name: `Actions for ${member.name}` });
        expect(actions).toHaveClass('quaternary', 'sm', 'iconOnly');
      }
    });

    it('draws initials for the member Figma draws with them, and no status dot', () => {
      render(<Settings />);
      expect(within(row('Ashley Robinson')).getByText('AR')).toBeInTheDocument();
      expect(within(row('Rosalie Brooks')).queryByText('RB')).not.toBeInTheDocument();
    });
  });

  describe('pagination', () => {
    const pages = () => screen.getByRole('navigation', { name: 'Team members pages' });

    it('sits under the table with ten pages, the go-to field and five results per page', () => {
      render(<Settings />);
      expect(within(pages()).getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
      expect(within(pages()).getByRole('button', { name: 'Page 10' })).toBeInTheDocument();
      expect(within(pages()).getByRole('textbox', { name: 'Go to page:' })).toHaveAttribute(
        'placeholder',
        'Number',
      );
      expect(within(pages()).getByRole('button', { name: 'Go' })).toBeInTheDocument();
      expect(within(pages()).getByRole('combobox', { name: 'Results per page:' })).toHaveTextContent('5');
    });

    it('moves to the next page', async () => {
      const user = userEvent.setup();
      render(<Settings />);
      await user.click(within(pages()).getByRole('button', { name: 'Next page' }));
      expect(within(pages()).getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
      // Figma draws one page of members: the rows do not change.
      expect(within(table()).getAllByRole('rowheader')).toHaveLength(5);
    });
  });

  describe('account menu', () => {
    it('is closed at first, behind the avatar of the rail', () => {
      render(<Settings />);
      expect(rail()).toContainElement(accountTrigger());
      expect(accountTrigger()).toHaveAttribute('aria-expanded', 'false');
      expect(accountTrigger()).toHaveAttribute('aria-haspopup', 'dialog');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('opens with the mouse: the profile, the theme switcher and the three entries', async () => {
      const user = userEvent.setup();
      render(<Settings />);
      await user.click(accountTrigger());
      expect(accountTrigger()).toHaveAttribute('aria-expanded', 'true');
      const menu = accountMenu();
      expect(within(menu).getByText('Akash Tyagi')).toBeInTheDocument();
      expect(within(menu).getByText('@akashtyagi')).toBeInTheDocument();

      const theme = within(menu).getByRole('radiogroup', { name: 'Theme' });
      expect(theme).toHaveClass('secondary', 'sm');
      expect(within(theme).getAllByRole('radio')).toHaveLength(3);
      expect(within(theme).getByRole('radio', { name: 'System' })).toBeChecked();

      const entries = within(menu).getAllByRole('listitem');
      expect(entries.map((entry) => entry.textContent)).toEqual(['Profile', 'Settings', 'Logout']);
      expect(within(menu).getByRole('link', { name: 'Profile' })).toHaveAttribute('href', '#profile');
      expect(within(menu).getByRole('link', { name: 'Settings' })).toHaveAttribute('href', '#settings');
      expect(within(menu).getByRole('button', { name: 'Logout' })).toHaveAttribute('type', 'button');
    });

    it('opens with the keyboard, closes with Escape and gives the focus back', async () => {
      const user = userEvent.setup();
      render(<Settings />);
      accountTrigger().focus();
      await user.keyboard('{Enter}');
      const menu = accountMenu();
      expect(menu).toContainElement(document.activeElement as HTMLElement);
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(accountTrigger()).toHaveFocus();
    });

    it('starts open when asked, as Figma draws it, and reports when it closes', async () => {
      const user = userEvent.setup();
      const onAccountMenuOpenChange = vi.fn();
      render(<Settings defaultAccountMenuOpen onAccountMenuOpenChange={onAccountMenuOpenChange} />);
      expect(accountMenu()).toBeInTheDocument();
      await user.keyboard('{Escape}');
      expect(onAccountMenuOpenChange).toHaveBeenCalledWith(false);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('follows the caller when controlled', async () => {
      const user = userEvent.setup();
      const onAccountMenuOpenChange = vi.fn();
      render(<Settings accountMenuOpen={false} onAccountMenuOpenChange={onAccountMenuOpenChange} />);
      await user.click(accountTrigger());
      expect(onAccountMenuOpenChange).toHaveBeenCalledWith(true);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('selects a theme with the mouse, reports it and keeps it while the menu is closed', async () => {
      const user = userEvent.setup();
      const onThemeChange = vi.fn();
      render(<Settings defaultAccountMenuOpen onThemeChange={onThemeChange} />);
      await user.click(screen.getByRole('radio', { name: 'Dark' }));
      expect(onThemeChange).toHaveBeenCalledWith('dark');
      expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      await user.click(accountTrigger());
      expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
    });

    it('selects a theme with the keyboard', async () => {
      const user = userEvent.setup();
      const onThemeChange = vi.fn();
      render(<Settings defaultAccountMenuOpen onThemeChange={onThemeChange} />);
      screen.getByRole('radio', { name: 'System' }).focus();
      await press(user, 'ArrowRight');
      expect(onThemeChange).toHaveBeenCalledWith('light');
      expect(screen.getByRole('radio', { name: 'Light' })).toBeChecked();
    });

    it('starts on the theme asked for, and keeps the selection of the caller when controlled', async () => {
      const user = userEvent.setup();
      const onThemeChange = vi.fn();
      const { unmount } = render(<Settings defaultAccountMenuOpen defaultTheme="light" />);
      expect(screen.getByRole('radio', { name: 'Light' })).toBeChecked();
      unmount();
      render(<Settings defaultAccountMenuOpen theme="dark" onThemeChange={onThemeChange} />);
      await user.click(screen.getByRole('radio', { name: 'Light' }));
      expect(onThemeChange).toHaveBeenCalledWith('light');
      expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
    });

    it('carries the theme of the screen into its portal', () => {
      render(
        <ThemeProvider theme="dark" brand="project-y" accent="quaternary" radius="round" asChild>
          <Settings defaultAccountMenuOpen />
        </ThemeProvider>,
      );
      const menu = accountMenu();
      expect(menu).toHaveAttribute('data-az-theme', 'dark');
      expect(menu).toHaveAttribute('data-az-brand', 'project-y');
      expect(menu).toHaveAttribute('data-az-accent', 'quaternary');
      expect(menu).toHaveAttribute('data-az-radius', 'round');
    });
  });

  describe('accessibility', () => {
    it('has no violations', async () => {
      const { container } = render(<Settings />);
      await expectNoA11yViolations(container);
    });

    it('has no violations with the rail expanded', async () => {
      const user = userEvent.setup();
      const { container } = render(<Settings />);
      await user.click(within(rail()).getByRole('button', { name: 'Expand sidebar' }));
      await expectNoA11yViolations(container);
    });

    it('has no violations with the account menu open', async () => {
      render(<Settings defaultAccountMenuOpen />);
      expect(accountMenu()).toBeInTheDocument();
      // The menu is portalled next to the screen: check the whole document.
      await expectNoA11yViolations(document.body);
    });
  });
});
