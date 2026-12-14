import {
  createRef,
  forwardRef,
  useState,
  type AnchorHTMLAttributes,
  type ComponentProps,
  type FormEvent,
} from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import {
  IconDarkTheme,
  IconHome,
  IconInfo,
  IconLightTheme,
  IconPlus,
  IconSettings,
  IconSystemTheme,
  IconUsers,
} from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Avatar } from '../Avatar';
import { buttonVariants } from '../Button';
import { sidebarNavActiveVariants } from '../SidebarNav';
import { Switcher } from '../Switcher';
import { Sidebar, SidebarAction, SidebarItem, SidebarSection, SidebarTheme, useSidebar } from './Sidebar';

/** jsdom has no ResizeObserver; Radix ScrollArea, inside Scroller, needs one to mount. */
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

/** Takes everything `Sidebar.Theme` does, `ref` included. */
function Theme(props: ComponentProps<typeof Sidebar.Theme>) {
  return (
    <Sidebar.Theme defaultValue="system" {...props}>
      <Switcher.Item value="system" aria-label="System" leftIcon={<IconSystemTheme />} />
      <Switcher.Item value="light" aria-label="Light" leftIcon={<IconLightTheme />} />
      <Switcher.Item value="dark" aria-label="Dark" leftIcon={<IconDarkTheme />} />
    </Sidebar.Theme>
  );
}

/** The sidebar Figma draws: brand, one action, two headed sections, a footer and the profile. */
function App(props: ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      logo={<span data-testid="logo" />}
      title="Atomize Design"
      actions={<Sidebar.Action icon={<IconPlus />}>Create new item</Sidebar.Action>}
      footer={
        <>
          <Sidebar.Section aria-label="Support">
            <Sidebar.Item href="#help" leftIcon={<IconInfo />}>
              Help
            </Sidebar.Item>
          </Sidebar.Section>
          <Theme />
        </>
      }
      profile={<Avatar alt="Ada Lovelace">AL</Avatar>}
      {...props}
    >
      <Sidebar.Section heading="General">
        <Sidebar.Item href="#home" current leftIcon={<IconHome />} tag="3">
          Home
        </Sidebar.Item>
        <Sidebar.Item href="#team" leftIcon={<IconUsers />} secondaryText="12">
          Team
        </Sidebar.Item>
      </Sidebar.Section>
      <Sidebar.Section heading="Admin">
        <Sidebar.Item href="#settings" leftIcon={<IconSettings />}>
          Settings
        </Sidebar.Item>
      </Sidebar.Section>
    </Sidebar>
  );
}

/** Stands in for a router link, which renders its own anchor. */
const RouterLink = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement> & { to: string }>(
  function RouterLink({ to, children, ...rest }, ref) {
    return (
      <a ref={ref} href={to} data-router="" {...rest}>
        {children}
      </a>
    );
  },
);

const sidebar = () => screen.getByRole('complementary');

describe('Sidebar', () => {
  it('renders an aside landmark named "Sidebar", expanded by default', () => {
    render(<App />);
    const root = sidebar();
    expect(root.tagName).toBe('ASIDE');
    expect(root).toHaveAccessibleName('Sidebar');
    expect(root).toHaveClass('root');
    expect(root).not.toHaveClass('collapsed');
    expect(root).toHaveAttribute('data-state', 'expanded');
  });

  it('takes another name with aria-label', () => {
    render(<App aria-label="Workspace" />);
    expect(screen.getByRole('complementary', { name: 'Workspace' })).toBeInTheDocument();
  });

  it('renders the logo and the title in the header', () => {
    render(<App />);
    expect(screen.getByTestId('logo').parentElement).toHaveClass('logo');
    expect(screen.getByText('Atomize Design')).toBeInTheDocument();
  });

  it('renders the actions, the sections, the footer and the profile', () => {
    render(<App />);
    const root = sidebar();
    expect(within(root).getByRole('button', { name: 'Create new item' })).toBeInTheDocument();
    expect(within(root).getByRole('navigation', { name: 'General' })).toBeInTheDocument();
    expect(within(root).getByRole('navigation', { name: 'Admin' })).toBeInTheDocument();
    expect(within(root).getByRole('navigation', { name: 'Support' })).toBeInTheDocument();
    expect(within(root).getByRole('radiogroup', { name: 'Theme' })).toBeInTheDocument();
    expect(within(root).getByRole('img', { name: 'Ada Lovelace' })).toBeInTheDocument();
  });

  it('renders no actions and no bottom area when their slots are empty', () => {
    render(
      <Sidebar>
        <Sidebar.Section aria-label="Main">
          <Sidebar.Item href="#home">Home</Sidebar.Item>
        </Sidebar.Section>
      </Sidebar>,
    );
    const root = sidebar();
    expect(root.querySelector('.actions')).toBeNull();
    expect(root.querySelector('.bottom')).toBeNull();
  });

  it('merges className and forwards other props and the ref to the aside', () => {
    const ref = createRef<HTMLElement>();
    render(<App ref={ref} className="custom" data-testid="panel" id="app-sidebar" />);
    const root = screen.getByTestId('panel');
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveAttribute('id', 'app-sidebar');
    expect(ref.current).toBe(root);
  });

  describe('collapsing', () => {
    it('has a real button that says it is expanded and what it controls', () => {
      render(<App id="app-sidebar" />);
      const toggle = screen.getByRole('button', { name: 'Collapse sidebar' });
      expect(toggle.tagName).toBe('BUTTON');
      expect(toggle).toHaveAttribute('type', 'button');
      expect(toggle).toHaveAttribute('aria-expanded', 'true');
      expect(toggle).toHaveAttribute('aria-controls', 'app-sidebar');
    });

    it('points aria-controls at a generated id when none is given', () => {
      render(<App />);
      const id = sidebar().getAttribute('id');
      expect(id).toBeTruthy();
      expect(screen.getByRole('button', { name: 'Collapse sidebar' })).toHaveAttribute('aria-controls', id);
    });

    it('collapses and expands with the mouse (uncontrolled)', async () => {
      const user = userEvent.setup();
      const onCollapsedChange = vi.fn();
      render(<App onCollapsedChange={onCollapsedChange} />);

      await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
      expect(onCollapsedChange).toHaveBeenLastCalledWith(true);
      expect(sidebar()).toHaveClass('collapsed');
      expect(sidebar()).toHaveAttribute('data-state', 'collapsed');
      expect(screen.queryByRole('button', { name: 'Collapse sidebar' })).toBeNull();
      expect(screen.queryByText('Atomize Design')).toBeNull();

      const expand = screen.getByRole('button', { name: 'Expand sidebar' });
      expect(expand.tagName).toBe('BUTTON');
      expect(expand).toHaveAttribute('aria-expanded', 'false');
      expect(expand).toHaveAttribute('aria-controls', sidebar().getAttribute('id'));
      expect(expand).toContainElement(screen.getByTestId('logo'));

      await user.click(expand);
      expect(onCollapsedChange).toHaveBeenLastCalledWith(false);
      expect(sidebar()).not.toHaveClass('collapsed');
      expect(screen.getByText('Atomize Design')).toBeInTheDocument();
      expect(onCollapsedChange).toHaveBeenCalledTimes(2);
    });

    it('collapses and expands with the keyboard, and keeps the focus on the control', async () => {
      const user = userEvent.setup();
      render(<App />);

      await user.tab();
      const collapse = screen.getByRole('button', { name: 'Collapse sidebar' });
      expect(collapse).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(sidebar()).toHaveClass('collapsed');
      const expand = screen.getByRole('button', { name: 'Expand sidebar' });
      expect(expand).toHaveFocus();

      await user.keyboard(' ');
      expect(sidebar()).not.toHaveClass('collapsed');
      expect(screen.getByRole('button', { name: 'Collapse sidebar' })).toHaveFocus();
    });

    it('starts collapsed with defaultCollapsed', () => {
      render(<App defaultCollapsed />);
      expect(sidebar()).toHaveClass('collapsed');
      expect(screen.getByRole('button', { name: 'Expand sidebar' })).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    });

    it('follows the collapsed prop when controlled', async () => {
      const user = userEvent.setup();
      const onCollapsedChange = vi.fn();
      const { rerender } = render(<App collapsed onCollapsedChange={onCollapsedChange} />);
      expect(sidebar()).toHaveClass('collapsed');

      await user.click(screen.getByRole('button', { name: 'Expand sidebar' }));
      expect(onCollapsedChange).toHaveBeenCalledWith(false);
      // The parent has not answered: nothing changes.
      expect(sidebar()).toHaveClass('collapsed');

      rerender(<App collapsed={false} onCollapsedChange={onCollapsedChange} />);
      expect(sidebar()).not.toHaveClass('collapsed');
      expect(screen.getByRole('button', { name: 'Collapse sidebar' })).toBeInTheDocument();
    });

    it('works controlled from a parent state', async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [collapsed, setCollapsed] = useState(false);
        return <App collapsed={collapsed} onCollapsedChange={setCollapsed} />;
      }
      render(<Controlled />);
      await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
      expect(sidebar()).toHaveClass('collapsed');
      await user.click(screen.getByRole('button', { name: 'Expand sidebar' }));
      expect(sidebar()).not.toHaveClass('collapsed');
    });

    it('takes the names of the control from collapseLabel and expandLabel', async () => {
      const user = userEvent.setup();
      render(<App collapseLabel="Riduci" expandLabel="Espandi" />);
      await user.click(screen.getByRole('button', { name: 'Riduci' }));
      expect(screen.getByRole('button', { name: 'Espandi' })).toBeInTheDocument();
    });

    it('draws collapseIcon in the control, and in the place of a missing logo on the rail', async () => {
      const user = userEvent.setup();
      render(<App logo={undefined} collapseIcon={<svg data-testid="collapse-icon" />} />);
      const collapse = screen.getByRole('button', { name: 'Collapse sidebar' });
      expect(collapse).toContainElement(screen.getByTestId('collapse-icon'));
      await user.click(collapse);
      expect(screen.getByRole('button', { name: 'Expand sidebar' })).toContainElement(
        screen.getByTestId('collapse-icon'),
      );
    });

    it('does not steal the focus when it is collapsed from outside', () => {
      const { rerender } = render(
        <>
          <button type="button">Outside</button>
          <App collapsed={false} />
        </>,
      );
      const outside = screen.getByRole('button', { name: 'Outside' });
      outside.focus();
      rerender(
        <>
          <button type="button">Outside</button>
          <App collapsed />
        </>,
      );
      expect(sidebar()).toHaveClass('collapsed');
      expect(outside).toHaveFocus();
    });
  });

  describe('Sidebar.Section', () => {
    it('is a navigation landmark named by its heading', () => {
      render(<App />);
      const nav = screen.getByRole('navigation', { name: 'General' });
      expect(nav.tagName).toBe('NAV');
      expect(within(nav).getAllByRole('link')).toHaveLength(2);
      expect(screen.getByText('General')).toHaveClass('headingText');
    });

    it('keeps the heading as the name of the navigation on the rail, hidden visually', () => {
      render(<App defaultCollapsed />);
      expect(screen.getByRole('navigation', { name: 'General' })).toBeInTheDocument();
      const heading = screen.getByText('General');
      expect(heading).toHaveClass('srOnly');
      expect(heading.parentElement).toHaveClass('heading');
    });

    it('is named by aria-label when it has no heading', () => {
      render(<App />);
      const nav = screen.getByRole('navigation', { name: 'Support' });
      expect(nav.parentElement?.querySelector('.heading')).toBeNull();
    });

    it('prefers aria-label and aria-labelledby over the heading', () => {
      render(
        <Sidebar>
          <span id="outside">Outside name</span>
          <Sidebar.Section heading="Visible" aria-label="Labelled">
            <Sidebar.Item href="#a">A</Sidebar.Item>
          </Sidebar.Section>
          <Sidebar.Section heading="Other" aria-labelledby="outside">
            <Sidebar.Item href="#b">B</Sidebar.Item>
          </Sidebar.Section>
        </Sidebar>,
      );
      expect(screen.getByRole('navigation', { name: 'Labelled' })).toBeInTheDocument();
      expect(screen.getByRole('navigation', { name: 'Outside name' })).toBeInTheDocument();
    });

    it('merges className and forwards other props and the ref to its wrapper', () => {
      const ref = createRef<HTMLDivElement>();
      render(
        <Sidebar>
          <Sidebar.Section ref={ref} heading="General" className="custom" data-testid="section">
            <Sidebar.Item href="#home">Home</Sidebar.Item>
          </Sidebar.Section>
        </Sidebar>,
      );
      const section = screen.getByTestId('section');
      expect(section.tagName).toBe('DIV');
      expect(section).toHaveClass('section', 'custom');
      expect(ref.current).toBe(section);
    });

    it('paints the current item with the tertiary look by default', () => {
      render(<App />);
      expect(screen.getByRole('link', { name: 'Home 3' })).toHaveClass('tertiary');
    });

    it.each(sidebarNavActiveVariants)('paints the current item with activeVariant %s', (variant) => {
      render(<App activeVariant={variant} />);
      const expected =
        variant === 'default' ? 'active' : variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
      expect(screen.getByRole('link', { name: 'Home 3' })).toHaveClass(expected);
    });
  });

  describe('Sidebar.Item', () => {
    it('is a link with its label, secondary text and tag when expanded', () => {
      render(<App />);
      const home = screen.getByRole('link', { name: 'Home 3' });
      expect(home).toHaveAttribute('href', '#home');
      expect(home).toHaveAttribute('aria-current', 'page');
      expect(within(home).getByText('Home')).toHaveClass('primaryText');
      expect(screen.getByRole('link', { name: 'Team 12' })).not.toHaveAttribute('aria-current');
    });

    it('draws only the icon on the rail and keeps the whole name', () => {
      render(<App defaultCollapsed />);
      const home = screen.getByRole('link', { name: 'Home 3' });
      expect(home).toHaveAttribute('href', '#home');
      expect(home).toHaveAttribute('aria-current', 'page');
      expect(home.querySelector('svg')).not.toBeNull();
      expect(home.querySelector('.text')).toBeNull();
      expect(home.querySelector('.tag')).toBeNull();
      expect(within(home).getByText('Home 3')).toHaveClass('srOnly');
      expect(screen.getByRole('link', { name: 'Team 12' })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: 'Settings' })).toBeInTheDocument();
    });

    it('drops the right icon on the rail', () => {
      render(
        <Sidebar defaultCollapsed>
          <Sidebar.Section aria-label="Main">
            <Sidebar.Item href="#home" leftIcon={<IconHome />} rightIcon={<svg data-testid="right" />}>
              Home
            </Sidebar.Item>
          </Sidebar.Section>
        </Sidebar>,
      );
      expect(screen.queryByTestId('right')).toBeNull();
    });

    it('keeps the label of an item without an icon on the rail', () => {
      render(
        <Sidebar defaultCollapsed>
          <Sidebar.Section aria-label="Main">
            <Sidebar.Item href="#home" tag="3">
              Home
            </Sidebar.Item>
          </Sidebar.Section>
        </Sidebar>,
      );
      const home = screen.getByRole('link', { name: 'Home 3' });
      expect(within(home).getByText('Home')).toHaveClass('primaryText');
      expect(within(home).getByText('3')).toHaveClass('srOnly');
      expect(home.querySelector('.tag')).toBeNull();
    });

    it.each([false, true])('keeps a router link through asChild (collapsed: %s)', (collapsed) => {
      render(
        <Sidebar defaultCollapsed={collapsed}>
          <Sidebar.Section aria-label="Main">
            <Sidebar.Item asChild current leftIcon={<IconHome />} tag="3">
              <RouterLink to="#home">Home</RouterLink>
            </Sidebar.Item>
          </Sidebar.Section>
        </Sidebar>,
      );
      const home = screen.getByRole('link', { name: 'Home 3' });
      expect(home).toHaveAttribute('data-router');
      expect(home).toHaveAttribute('href', '#home');
      expect(home).toHaveAttribute('aria-current', 'page');
      expect(home).toHaveClass('link');
      expect(home.querySelector('.text') === null).toBe(collapsed);
    });

    it.each([false, true])(
      'forwards className, props and the ref to the link (collapsed: %s)',
      (collapsed) => {
        const ref = createRef<HTMLAnchorElement>();
        render(
          <Sidebar defaultCollapsed={collapsed}>
            <Sidebar.Section aria-label="Main">
              <Sidebar.Item
                ref={ref}
                href="#home"
                className="custom"
                data-testid="item"
                leftIcon={<IconHome />}
              >
                Home
              </Sidebar.Item>
            </Sidebar.Section>
          </Sidebar>,
        );
        const item = screen.getByTestId('item');
        expect(item.tagName).toBe('A');
        expect(item).toHaveClass('link', 'custom');
        expect(ref.current).toBe(item);
      },
    );

    it('is followed with the keyboard in the order of the page', async () => {
      const user = userEvent.setup();
      render(<App />);
      await user.tab();
      expect(screen.getByRole('button', { name: 'Collapse sidebar' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('button', { name: 'Create new item' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Home 3' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Team 12' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Settings' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('link', { name: 'Help' })).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('radio', { name: 'System' })).toHaveFocus();
    });
  });

  describe('Sidebar.Action', () => {
    it('is a full-width primary button with its icon when expanded', () => {
      render(<App />);
      const action = screen.getByRole('button', { name: 'Create new item' });
      expect(action).toHaveClass('primary', 'md', 'fullWidth');
      expect(action).not.toHaveClass('iconOnly');
      expect(action.querySelector('svg')).not.toBeNull();
    });

    it('is an icon button with the same name on the rail', () => {
      render(<App defaultCollapsed />);
      const action = screen.getByRole('button', { name: 'Create new item' });
      expect(action).toHaveClass('primary', 'md', 'iconOnly');
      expect(action).not.toHaveClass('fullWidth');
      expect(action).not.toHaveTextContent('Create new item');
      expect(action.querySelector('svg')).not.toBeNull();
    });

    it('takes aria-label as its name on the rail when the label is not a string', () => {
      render(
        <Sidebar
          defaultCollapsed
          actions={
            <Sidebar.Action icon={<IconPlus />} aria-label="New item">
              <strong>New</strong> item
            </Sidebar.Action>
          }
        />,
      );
      expect(screen.getByRole('button', { name: 'New item' })).toHaveClass('iconOnly');
    });

    it('keeps the visible label as its name when expanded, whatever aria-label says', () => {
      render(
        <Sidebar
          actions={
            <Sidebar.Action icon={<IconPlus />} aria-label="New">
              Create new item
            </Sidebar.Action>
          }
        />,
      );
      expect(screen.getByRole('button', { name: 'Create new item' })).not.toHaveAttribute('aria-label');
    });

    it.each(buttonVariants)('renders the %s variant', (variant) => {
      render(
        <Sidebar
          actions={
            <Sidebar.Action icon={<IconPlus />} variant={variant}>
              Create
            </Sidebar.Action>
          }
        />,
      );
      const expected = variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
      expect(screen.getByRole('button', { name: 'Create' })).toHaveClass(expected);
    });

    it.each([false, true])(
      'is pressed with the mouse and the keyboard (collapsed: %s)',
      async (collapsed) => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        render(
          <Sidebar
            defaultCollapsed={collapsed}
            actions={
              <Sidebar.Action icon={<IconPlus />} onClick={onClick}>
                Create
              </Sidebar.Action>
            }
          />,
        );
        const action = screen.getByRole('button', { name: 'Create' });
        await user.click(action);
        action.focus();
        await user.keyboard('{Enter}');
        await user.keyboard(' ');
        expect(onClick).toHaveBeenCalledTimes(3);
      },
    );

    it.each([false, true])('does nothing when disabled (collapsed: %s)', async (collapsed) => {
      const user = userEvent.setup();
      const onClick = vi.fn();
      render(
        <Sidebar
          defaultCollapsed={collapsed}
          actions={
            <Sidebar.Action icon={<IconPlus />} onClick={onClick} disabled>
              Create
            </Sidebar.Action>
          }
        />,
      );
      const action = screen.getByRole('button', { name: 'Create' });
      expect(action).toBeDisabled();
      await user.click(action);
      expect(onClick).not.toHaveBeenCalled();
    });

    it.each([false, true])('forwards props and the ref to the button (collapsed: %s)', (collapsed) => {
      const ref = createRef<HTMLButtonElement>();
      render(
        <Sidebar
          defaultCollapsed={collapsed}
          actions={
            <Sidebar.Action ref={ref} icon={<IconPlus />} className="custom" data-testid="action">
              Create
            </Sidebar.Action>
          }
        />,
      );
      const action = screen.getByTestId('action');
      expect(action.tagName).toBe('BUTTON');
      expect(action).toHaveClass('custom');
      expect(ref.current).toBe(action);
    });
  });

  describe('Sidebar.Theme', () => {
    it('is a radio group named by its label, with every option when expanded', () => {
      render(<Sidebar footer={<Theme />} />);
      const group = screen.getByRole('radiogroup', { name: 'Theme' });
      expect(group).toHaveClass('default', 'sm');
      expect(screen.getByText('Theme')).toHaveClass('themeLabel');
      expect(within(group).getAllByRole('radio')).toHaveLength(3);
      expect(screen.getByRole('radio', { name: 'System' })).toBeChecked();
    });

    it('takes another label', () => {
      render(<Sidebar footer={<Theme label="Aspetto" />} />);
      expect(screen.getByRole('radiogroup', { name: 'Aspetto' })).toBeInTheDocument();
    });

    it('selects with the mouse (uncontrolled)', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Sidebar footer={<Theme onValueChange={onValueChange} />} />);
      await user.click(screen.getByRole('radio', { name: 'Dark' }));
      expect(onValueChange).toHaveBeenCalledWith('dark');
      expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'System' })).not.toBeChecked();
    });

    it('selects with the arrow keys', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Sidebar footer={<Theme onValueChange={onValueChange} />} />);
      await user.click(screen.getByRole('radio', { name: 'System' }));
      expect(screen.getByRole('radio', { name: 'System' })).toHaveFocus();
      // The selection follows focus while the key is still down: the release comes in a second step.
      await user.keyboard('{ArrowRight>}');
      await user.keyboard('{/ArrowRight}');
      expect(screen.getByRole('radio', { name: 'Light' })).toHaveFocus();
      expect(screen.getByRole('radio', { name: 'Light' })).toBeChecked();
      expect(onValueChange).toHaveBeenLastCalledWith('light');
    });

    it('follows value when controlled', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const { rerender } = render(
        <Sidebar footer={<Theme defaultValue={undefined} value="light" onValueChange={onValueChange} />} />,
      );
      expect(screen.getByRole('radio', { name: 'Light' })).toBeChecked();
      await user.click(screen.getByRole('radio', { name: 'Dark' }));
      expect(onValueChange).toHaveBeenCalledWith('dark');
      expect(screen.getByRole('radio', { name: 'Light' })).toBeChecked();
      rerender(
        <Sidebar footer={<Theme defaultValue={undefined} value="dark" onValueChange={onValueChange} />} />,
      );
      expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
    });

    it('draws only the selected option on the rail, still named by its label', () => {
      render(<Sidebar defaultCollapsed footer={<Theme defaultValue="light" />} />);
      const group = screen.getByRole('radiogroup', { name: 'Theme' });
      expect(screen.getByText('Theme')).toHaveClass('srOnly');
      const radios = within(group).getAllByRole('radio');
      expect(radios).toHaveLength(1);
      expect(radios[0]).toHaveAccessibleName('Light');
      expect(radios[0]).toBeChecked();
    });

    it('shows on the rail the option selected while it was expanded', async () => {
      const user = userEvent.setup();
      render(<Sidebar footer={<Theme />} />);
      await user.click(screen.getByRole('radio', { name: 'Dark' }));
      await user.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
      const radios = screen.getAllByRole('radio');
      expect(radios).toHaveLength(1);
      expect(radios[0]).toHaveAccessibleName('Dark');
      expect(radios[0]).toBeChecked();

      await user.click(screen.getByRole('button', { name: 'Expand sidebar' }));
      expect(screen.getAllByRole('radio')).toHaveLength(3);
      expect(screen.getByRole('radio', { name: 'Dark' })).toBeChecked();
    });

    it('shows the first option on the rail when none is selected', () => {
      render(<Sidebar defaultCollapsed footer={<Theme defaultValue={undefined} />} />);
      const radios = screen.getAllByRole('radio');
      expect(radios).toHaveLength(1);
      expect(radios[0]).toHaveAccessibleName('System');
      expect(radios[0]).not.toBeChecked();
    });

    it('submits name and the selected value with a form', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        return new FormData(event.currentTarget).get('theme');
      });
      render(
        <form onSubmit={onSubmit}>
          <Sidebar footer={<Theme name="theme" />} />
          <button type="submit">Save</button>
        </form>,
      );
      await user.click(screen.getByRole('radio', { name: 'Light' }));
      await user.click(screen.getByRole('button', { name: 'Save' }));
      expect(onSubmit).toHaveReturnedWith('light');
    });

    it('disables every option', () => {
      render(<Sidebar footer={<Theme disabled />} />);
      screen.getAllByRole('radio').forEach((radio) => expect(radio).toBeDisabled());
    });

    it('merges className and forwards other props and the ref to its wrapper', () => {
      const ref = createRef<HTMLDivElement>();
      render(<Sidebar footer={<Theme ref={ref} className="custom" data-testid="theme" />} />);
      const theme = screen.getByTestId('theme');
      expect(theme.tagName).toBe('DIV');
      expect(theme).toHaveClass('theme', 'custom');
      expect(ref.current).toBe(theme);
    });
  });

  describe('useSidebar', () => {
    function Profile() {
      const { collapsed, setCollapsed } = useSidebar();
      return (
        <button type="button" onClick={() => setCollapsed(!collapsed)}>
          {collapsed ? 'AL' : 'Ada Lovelace'}
        </button>
      );
    }

    it('reports the state of the sidebar to the content of its slots, and changes it', async () => {
      const user = userEvent.setup();
      const onCollapsedChange = vi.fn();
      render(<Sidebar profile={<Profile />} onCollapsedChange={onCollapsedChange} />);
      await user.click(screen.getByRole('button', { name: 'Ada Lovelace' }));
      expect(onCollapsedChange).toHaveBeenCalledWith(true);
      expect(sidebar()).toHaveClass('collapsed');
      await user.click(screen.getByRole('button', { name: 'AL' }));
      expect(sidebar()).not.toHaveClass('collapsed');
    });

    it('reports an expanded sidebar outside of one', () => {
      render(<Profile />);
      expect(screen.getByRole('button', { name: 'Ada Lovelace' })).toBeInTheDocument();
    });
  });

  it('exposes the parts as static members and as named exports', () => {
    expect(Sidebar.Section).toBe(SidebarSection);
    expect(Sidebar.Item).toBe(SidebarItem);
    expect(Sidebar.Action).toBe(SidebarAction);
    expect(Sidebar.Theme).toBe(SidebarTheme);
  });

  describe('accessibility', () => {
    it('has no violations when expanded', async () => {
      const { container } = render(<App />);
      await expectNoA11yViolations(container);
    });

    it('has no violations when collapsed', async () => {
      const { container } = render(<App defaultCollapsed />);
      await expectNoA11yViolations(container);
    });

    it('has no violations without a logo, actions, footer or profile', async () => {
      const { container } = render(
        <Sidebar defaultCollapsed>
          <Sidebar.Section heading="General">
            <Sidebar.Item href="#home" leftIcon={<IconHome />}>
              Home
            </Sidebar.Item>
          </Sidebar.Section>
        </Sidebar>,
      );
      await expectNoA11yViolations(container);
    });
  });
});
