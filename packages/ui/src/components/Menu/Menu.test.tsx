import { createRef, useState } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { IconSearch, IconUser } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Button } from '../Button';
import { Input } from '../Input';
import { Tag } from '../Tag';
import { ListItem } from '../ListItem';
import { Menu, MenuPanel, menuAligns, menuSides, type MenuContentProps, type MenuProps } from './Menu';

/**
 * jsdom has no ResizeObserver and no layout. Radix needs the first to position
 * the menu and to mount the scrollbar; this stand-in reports once, on observe.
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

interface FixtureProps extends MenuProps {
  content?: Partial<MenuContentProps>;
  onProfile?: (event: Event) => void;
  onLogout?: (event: Event) => void;
  onBilling?: (event: Event) => void;
}

function Fixture({ content, onProfile, onLogout, onBilling, ...menu }: FixtureProps) {
  return (
    <Menu {...menu}>
      <Menu.Trigger>
        <Button>Account</Button>
      </Menu.Trigger>
      <Menu.Content {...content}>
        <Menu.Item leftIcon={<IconUser />} onSelect={onProfile}>
          Profile
        </Menu.Item>
        <Menu.Item right={<Tag size="sm">02</Tag>}>Activity</Menu.Item>
        <Menu.Item disabled onSelect={onBilling}>
          Billing
        </Menu.Item>
        <Menu.Separator />
        <Menu.Item onSelect={onLogout}>Logout</Menu.Item>
      </Menu.Content>
    </Menu>
  );
}

// While the menu is open Radix hides the rest of the page, the trigger included, from assistive technology.
const trigger = () => screen.getByRole('button', { name: 'Account', hidden: true });
const item = (name: string | RegExp) => screen.getByRole('menuitem', { name });

describe('Menu', () => {
  it('renders only the trigger while closed', () => {
    render(<Fixture />);
    expect(trigger()).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger()).toHaveAttribute('aria-expanded', 'false');
    expect(trigger()).toHaveClass('root', 'primary');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('opens on click, in a portal, labelled by the trigger', async () => {
    const user = userEvent.setup();
    const { container } = render(<Fixture />);
    await user.click(trigger());
    const menu = screen.getByRole('menu', { name: 'Account' });
    expect(container).not.toContainElement(menu);
    expect(menu).toHaveClass('surface', 'content');
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getAllByRole('menuitem')).toHaveLength(4);
    expect(screen.getByRole('separator')).toHaveClass('rounded');
  });

  it('draws the items as list rows', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    await user.click(trigger());
    expect(item('Profile')).toHaveClass('root', 'md', 'menu', 'interactive');
    expect(item(/Activity/)).toHaveTextContent('02');
  });

  it.each(['{Enter}', ' ', '{ArrowDown}'])('opens with %s and focuses the first item', async (key) => {
    const user = userEvent.setup();
    render(<Fixture />);
    await user.tab();
    expect(trigger()).toHaveFocus();
    await user.keyboard(key);
    await waitFor(() => expect(item('Profile')).toHaveFocus());
  });

  it('moves through the items with the arrow keys, skipping disabled ones', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(item('Profile')).toHaveFocus());
    await user.keyboard('{ArrowDown}');
    expect(item(/Activity/)).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(item('Logout')).toHaveFocus();
    // Radix does not wrap around unless asked.
    await user.keyboard('{ArrowDown}');
    expect(item('Logout')).toHaveFocus();
    await user.keyboard('{ArrowUp}');
    expect(item(/Activity/)).toHaveFocus();
    await user.keyboard('{End}');
    expect(item('Logout')).toHaveFocus();
    await user.keyboard('{Home}');
    expect(item('Profile')).toHaveFocus();
  });

  it('wraps around with loop', async () => {
    const user = userEvent.setup();
    render(<Fixture content={{ loop: true }} />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(item('Profile')).toHaveFocus());
    await user.keyboard('{ArrowUp}');
    expect(item('Logout')).toHaveFocus();
    await user.keyboard('{ArrowDown}');
    expect(item('Profile')).toHaveFocus();
  });

  it('jumps to the item that starts with the typed letters', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(item('Profile')).toHaveFocus());
    await user.keyboard('l');
    await waitFor(() => expect(item('Logout')).toHaveFocus());
  });

  it('selects with Enter, closes and gives focus back to the trigger', async () => {
    const user = userEvent.setup();
    const onProfile = vi.fn();
    render(<Fixture onProfile={onProfile} />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(item('Profile')).toHaveFocus());
    await user.keyboard('{Enter}');
    expect(onProfile).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(trigger()).toHaveFocus();
  });

  it('selects with a click', async () => {
    const user = userEvent.setup();
    const onLogout = vi.fn();
    render(<Fixture onLogout={onLogout} />);
    await user.click(trigger());
    await user.click(item('Logout'));
    expect(onLogout).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('stays open when onSelect prevents the default', async () => {
    const user = userEvent.setup();
    render(<Fixture onLogout={(event) => event.preventDefault()} />);
    await user.click(trigger());
    await user.click(item('Logout'));
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('does not select a disabled item', async () => {
    const user = userEvent.setup();
    const onBilling = vi.fn();
    render(<Fixture onBilling={onBilling} />);
    await user.click(trigger());
    expect(item('Billing')).toHaveAttribute('aria-disabled', 'true');
    await user.click(item('Billing'));
    expect(onBilling).not.toHaveBeenCalled();
    expect(screen.getByRole('menu')).toBeInTheDocument();
  });

  it('closes with Escape and gives focus back to the trigger', async () => {
    const user = userEvent.setup();
    render(<Fixture />);
    await user.click(trigger());
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
    expect(trigger()).toHaveFocus();
  });

  it('does not open from a disabled trigger', async () => {
    const user = userEvent.setup();
    render(
      <Menu>
        <Menu.Trigger disabled>
          <Button>Account</Button>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Profile</Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    expect(trigger()).toBeDisabled();
    await user.click(trigger());
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it('starts open with defaultOpen and reports changes', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(<Fixture defaultOpen onOpenChange={onOpenChange} />);
    expect(screen.getByRole('menu')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
    await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Fixture
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
          />
          <output data-testid="state">{open ? 'open' : 'closed'}</output>
        </>
      );
    }
    render(<Controlled />);
    await user.click(trigger());
    expect(onOpenChange).toHaveBeenLastCalledWith(true);
    expect(screen.getByTestId('state')).toHaveTextContent('open');
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    await waitFor(() => expect(screen.getByTestId('state')).toHaveTextContent('closed'));
  });

  it('ignores the trigger when the controlled state does not follow', async () => {
    const user = userEvent.setup();
    render(<Fixture open={false} />);
    await user.click(trigger());
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });

  it.each(menuSides)('opens on the %s side', (side) => {
    render(<Fixture defaultOpen content={{ side }} />);
    expect(screen.getByRole('menu')).toHaveAttribute('data-side', side);
  });

  it.each(menuAligns)('aligns to the %s', (align) => {
    render(<Fixture defaultOpen content={{ align }} />);
    expect(screen.getByRole('menu')).toHaveAttribute('data-align', align);
  });

  it('forwards refs, className and attributes to the parts', () => {
    const contentRef = createRef<HTMLDivElement>();
    const itemRef = createRef<HTMLDivElement>();
    const separatorRef = createRef<HTMLHRElement>();
    const triggerRef = createRef<HTMLButtonElement>();
    render(
      <Menu defaultOpen>
        <Menu.Trigger ref={triggerRef}>
          <Button>Account</Button>
        </Menu.Trigger>
        <Menu.Content ref={contentRef} className="panel" aria-label="Account menu" data-testid="content">
          <Menu.Item ref={itemRef} className="row" data-testid="profile">
            Profile
          </Menu.Item>
          <Menu.Separator ref={separatorRef} className="line" />
        </Menu.Content>
      </Menu>,
    );
    expect(triggerRef.current).toBe(trigger());
    expect(contentRef.current).toBe(screen.getByTestId('content'));
    expect(contentRef.current).toHaveClass('surface', 'panel');
    expect(contentRef.current).toHaveAttribute('aria-label', 'Account menu');
    expect(itemRef.current).toBe(screen.getByTestId('profile'));
    expect(itemRef.current).toHaveClass('root', 'row');
    expect(separatorRef.current?.tagName).toBe('HR');
    expect(separatorRef.current).toHaveClass('line');
  });

  it('renders a link item with asChild', async () => {
    const user = userEvent.setup();
    render(
      <Menu>
        <Menu.Trigger>
          <Button>Account</Button>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item asChild leftIcon={<IconUser />}>
            <a href="#profile">Profile</a>
          </Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    await user.click(trigger());
    const link = item('Profile');
    expect(link.tagName).toBe('A');
    expect(link).toHaveAttribute('href', '#profile');
    expect(link).toHaveClass('root', 'menu');
  });

  it('portals into the given container', () => {
    const host = document.createElement('div');
    document.body.append(host);
    render(<Fixture defaultOpen content={{ container: host }} />);
    expect(host).toContainElement(screen.getByRole('menu'));
    host.remove();
  });

  it('carries the theme of its provider into the portal', () => {
    render(
      <ThemeProvider theme="dark" radius="round">
        <Fixture defaultOpen />
      </ThemeProvider>,
    );
    const menu = screen.getByRole('menu');
    expect(menu).toHaveAttribute('data-az-theme', 'dark');
    expect(menu).toHaveAttribute('data-az-radius', 'round');
    expect(menu).toHaveAttribute('data-az-brand', 'piccoli-mondi');
  });

  it('adds no theme attributes outside a provider', () => {
    render(<Fixture defaultOpen />);
    expect(screen.getByRole('menu')).not.toHaveAttribute('data-az-theme');
  });

  describe('with a search field', () => {
    function Searchable() {
      const [query, setQuery] = useState('');
      const options = ['Profile', 'Plans', 'Logout'].filter((option) =>
        option.toLowerCase().includes(query.toLowerCase()),
      );
      return (
        <Menu>
          <Menu.Trigger>
            <Button>Account</Button>
          </Menu.Trigger>
          <Menu.Content
            search={
              <Input
                size="sm"
                aria-label="Search"
                placeholder="Search"
                leftIcon={<IconSearch />}
                value={query}
                onValueChange={setQuery}
              />
            }
          >
            {options.map((option) => (
              <Menu.Item key={option}>{option}</Menu.Item>
            ))}
          </Menu.Content>
        </Menu>
      );
    }

    it('keeps the typed keys in the field instead of running typeahead', async () => {
      const user = userEvent.setup();
      render(<Searchable />);
      await user.click(trigger());
      const field = screen.getByRole('textbox', { name: 'Search' });
      await user.click(field);
      await user.keyboard('pl');
      expect(field).toHaveFocus();
      expect(field).toHaveValue('pl');
      expect(screen.getAllByRole('menuitem')).toHaveLength(1);
      expect(item('Plans')).toBeInTheDocument();
    });

    it('moves between the field and the items with the arrow keys', async () => {
      const user = userEvent.setup();
      render(<Searchable />);
      await user.click(trigger());
      const field = screen.getByRole('textbox', { name: 'Search' });
      await user.click(field);
      await user.keyboard('{ArrowDown}');
      expect(item('Profile')).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(item('Plans')).toHaveFocus();
      await user.keyboard('{ArrowUp}');
      expect(item('Profile')).toHaveFocus();
      await user.keyboard('{ArrowUp}');
      expect(field).toHaveFocus();
    });

    it('still closes with Escape from the field', async () => {
      const user = userEvent.setup();
      render(<Searchable />);
      await user.click(trigger());
      await user.click(screen.getByRole('textbox', { name: 'Search' }));
      await user.keyboard('{Escape}');
      await waitFor(() => expect(screen.queryByRole('menu')).not.toBeInTheDocument());
      expect(trigger()).toHaveFocus();
    });

    it('has no accessibility violations', async () => {
      const user = userEvent.setup();
      render(<Searchable />);
      await user.click(trigger());
      await expectNoA11yViolations(screen.getByRole('menu'));
    });
  });

  it('has no accessibility violations while closed', async () => {
    const { container } = render(<Fixture />);
    await expectNoA11yViolations(container);
  });

  it('has no accessibility violations while open', async () => {
    const user = userEvent.setup();
    const { baseElement } = render(<Fixture />);
    await user.click(trigger());
    await expectNoA11yViolations(baseElement);
  });
});

describe('MenuPanel', () => {
  const panel = (search?: boolean) => (
    <MenuPanel
      data-testid="panel"
      search={
        search ? (
          <Input size="sm" aria-label="Search" placeholder="Search" leftIcon={<IconSearch />} />
        ) : undefined
      }
    >
      <ListItem asChild variant="menu" leftIcon={<IconUser />}>
        <a href="#profile">Profile</a>
      </ListItem>
      <ListItem asChild variant="menu">
        <button type="button">Logout</button>
      </ListItem>
    </MenuPanel>
  );

  it('draws the surface of a menu in the flow of the page, with no menu role', () => {
    render(panel());
    const root = screen.getByTestId('panel');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('surface', 'panel');
    expect(root).not.toHaveClass('content');
    expect(root).not.toHaveAttribute('role');
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Profile' })).toHaveClass('root', 'menu', 'interactive');
    expect(screen.getByRole('button', { name: 'Logout' })).toBeInTheDocument();
    expect(root.querySelector('.search')).toBeNull();
  });

  it('puts the search field above the rows', () => {
    render(panel(true));
    const root = screen.getByTestId('panel');
    const field = screen.getByRole('textbox', { name: 'Search' });
    expect(root.firstElementChild).toHaveClass('search');
    expect(root.firstElementChild).toContainElement(field);
    expect(root.lastElementChild).toHaveClass('list');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <MenuPanel ref={ref} className="mine" aria-label="Account">
        <ListItem variant="menu">Profile</ListItem>
      </MenuPanel>,
    );
    expect(ref.current).toHaveClass('surface', 'panel', 'mine');
    expect(ref.current).toHaveAttribute('aria-label', 'Account');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<nav aria-label="Account">{panel(true)}</nav>);
    await expectNoA11yViolations(container);
  });
});
