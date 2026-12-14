import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Tabs, TabsList, TabsPanel, TabsTab, tabsSizes, type TabsProps } from './Tabs';

function Account(props: TabsProps) {
  return (
    <Tabs defaultValue="profile" {...props}>
      <Tabs.List aria-label="Account">
        <Tabs.Tab value="profile">Profile</Tabs.Tab>
        <Tabs.Tab value="security">Security</Tabs.Tab>
        <Tabs.Tab value="billing">Billing</Tabs.Tab>
      </Tabs.List>
      <Tabs.Panel value="profile">Profile settings</Tabs.Panel>
      <Tabs.Panel value="security">Security settings</Tabs.Panel>
      <Tabs.Panel value="billing">Billing settings</Tabs.Panel>
    </Tabs>
  );
}

describe('Tabs', () => {
  it('renders a tab list, its tabs and the panel of the selected tab', () => {
    render(<Account />);
    expect(screen.getByRole('tablist', { name: 'Account' })).toBeInTheDocument();
    const tabs = screen.getAllByRole('tab');
    expect(tabs).toHaveLength(3);
    expect(tabs[0]!.tagName).toBe('BUTTON');
    expect(tabs[0]).toHaveAttribute('type', 'button');
    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveAttribute('aria-selected', 'false');
    // The panel is named by its tab.
    expect(screen.getByRole('tabpanel', { name: 'Profile' })).toHaveTextContent('Profile settings');
    expect(screen.queryByText('Security settings')).not.toBeInTheDocument();
  });

  it('applies defaults: md', () => {
    render(<Account data-testid="tabs" />);
    expect(screen.getByTestId('tabs')).toHaveClass('root', 'md');
    expect(screen.getByRole('tablist')).toHaveClass('list');
    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveClass('tab');
    expect(screen.getByRole('tabpanel')).toHaveClass('panel');
  });

  it.each(tabsSizes)('renders the %s size', (size) => {
    render(<Account size={size} data-testid="tabs" />);
    expect(screen.getByTestId('tabs')).toHaveClass(size);
  });

  it('renders secondary text, icons and image in a tab', () => {
    render(
      <Tabs defaultValue="inbox">
        <Tabs.List aria-label="Mail">
          <Tabs.Tab
            value="inbox"
            secondaryText="12"
            leftIcon={<IconPlus data-testid="left" />}
            rightIcon={<IconPlus data-testid="right" />}
            imageSrc="/avatar.png"
          >
            Inbox
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="inbox">Messages</Tabs.Panel>
      </Tabs>,
    );
    const tab = screen.getByRole('tab', { name: 'Inbox 12' });
    expect(tab).toContainElement(screen.getByTestId('left'));
    expect(tab).toContainElement(screen.getByTestId('right'));
    expect(screen.getByTestId('left')).toHaveAttribute('aria-hidden', 'true');
    expect(tab.querySelector('img')).toHaveAttribute('src', '/avatar.png');
    expect(tab.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('exposes the parts as static members and as named exports', () => {
    expect(Tabs.List).toBe(TabsList);
    expect(Tabs.Tab).toBe(TabsTab);
    expect(Tabs.Panel).toBe(TabsPanel);
  });

  it('selects a tab on click when uncontrolled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Account onValueChange={onValueChange} />);
    await user.click(screen.getByRole('tab', { name: 'Billing' }));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('billing');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel', { name: 'Billing' })).toHaveTextContent('Billing settings');
    expect(screen.queryByText('Profile settings')).not.toBeInTheDocument();
  });

  it('follows the value prop when controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(<Account value="profile" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('tab', { name: 'Security' }));
    // Radix asks on press and again on focus while the parent has not answered yet.
    expect(onValueChange).toHaveBeenCalledWith('security');
    expect(new Set(onValueChange.mock.calls.flat())).toEqual(new Set(['security']));
    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveAttribute('aria-selected', 'true');
    rerender(<Account value="security" onValueChange={onValueChange} />);
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Security settings');
  });

  it('works as a controlled component with state', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState('profile');
      return <Account value={value} onValueChange={setValue} />;
    }
    render(<Controlled />);
    await user.click(screen.getByRole('tab', { name: 'Billing' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Billing settings');
  });

  it('moves between tabs with the arrow keys, Home and End, and into the panel with Tab', async () => {
    const user = userEvent.setup();
    render(<Account />);
    await user.tab();
    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveFocus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{End}');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true');
    // Wraps from the last tab to the first.
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowLeft}');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{Home}');
    expect(screen.getByRole('tab', { name: 'Profile' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('tabpanel', { name: 'Profile' })).toHaveFocus();
  });

  it('does not wrap when the list has loop off', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="b">
        <Tabs.List aria-label="Letters" loop={false}>
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b">Panel B</Tabs.Panel>
      </Tabs>,
    );
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'B' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'B' })).toHaveAttribute('aria-selected', 'true');
  });

  it('waits for Enter or Space in manual activation mode', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Account activationMode="manual" onValueChange={onValueChange} />);
    await user.tab();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveFocus();
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveAttribute('aria-selected', 'false');
    expect(onValueChange).not.toHaveBeenCalled();
    await user.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('security');
    expect(screen.getByRole('tab', { name: 'Security' })).toHaveAttribute('aria-selected', 'true');
    await user.keyboard('{ArrowRight}');
    await user.keyboard(' ');
    expect(screen.getByRole('tab', { name: 'Billing' })).toHaveAttribute('aria-selected', 'true');
  });

  describe('with a disabled tab', () => {
    function WithDisabled({ onValueChange }: { onValueChange?: (value: string) => void }) {
      return (
        <Tabs defaultValue="profile" onValueChange={onValueChange}>
          <Tabs.List aria-label="Account">
            <Tabs.Tab value="profile">Profile</Tabs.Tab>
            <Tabs.Tab value="security" disabled>
              Security
            </Tabs.Tab>
            <Tabs.Tab value="billing">Billing</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="profile">Profile settings</Tabs.Panel>
          <Tabs.Panel value="security">Security settings</Tabs.Panel>
          <Tabs.Panel value="billing">Billing settings</Tabs.Panel>
        </Tabs>
      );
    }

    it('does not select it on click', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<WithDisabled onValueChange={onValueChange} />);
      expect(screen.getByRole('tab', { name: 'Security' })).toBeDisabled();
      await user.click(screen.getByRole('tab', { name: 'Security' }));
      expect(onValueChange).not.toHaveBeenCalled();
      expect(screen.getByRole('tabpanel')).toHaveTextContent('Profile settings');
    });

    it('skips it with the arrow keys', async () => {
      const user = userEvent.setup();
      render(<WithDisabled />);
      await user.tab();
      await user.keyboard('{ArrowRight}');
      expect(screen.getByRole('tab', { name: 'Billing' })).toHaveFocus();
      expect(screen.getByRole('tabpanel')).toHaveTextContent('Billing settings');
    });
  });

  it('keeps a force-mounted panel in the DOM, marked inactive, while its tab is not selected', async () => {
    const user = userEvent.setup();
    render(
      <Tabs defaultValue="a">
        <Tabs.List aria-label="Letters">
          <Tabs.Tab value="a">A</Tabs.Tab>
          <Tabs.Tab value="b">B</Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel value="a">Panel A</Tabs.Panel>
        <Tabs.Panel value="b" forceMount>
          Panel B
        </Tabs.Panel>
      </Tabs>,
    );
    // The stylesheet hides `.panel[data-state='inactive']`; jsdom does not load it.
    expect(screen.getByText('Panel B')).toHaveAttribute('data-state', 'inactive');
    expect(screen.getByText('Panel B')).toHaveClass('panel');
    expect(screen.getByText('Panel A')).toHaveAttribute('data-state', 'active');
    await user.click(screen.getByRole('tab', { name: 'B' }));
    expect(screen.getByText('Panel B')).toHaveAttribute('data-state', 'active');
    expect(screen.queryByText('Panel A')).not.toBeInTheDocument();
  });

  it('forwards ref, className and native attributes on every part', async () => {
    const user = userEvent.setup();
    const rootRef = createRef<HTMLDivElement>();
    const listRef = createRef<HTMLDivElement>();
    const tabRef = createRef<HTMLButtonElement>();
    const panelRef = createRef<HTMLDivElement>();
    const onClick = vi.fn();
    render(
      <Tabs ref={rootRef} defaultValue="a" className="custom-root" data-testid="root" id="tabs">
        <Tabs.List ref={listRef} aria-label="Letters" className="custom-list" data-testid="list">
          <Tabs.Tab ref={tabRef} value="a" className="custom-tab" data-testid="tab" onClick={onClick}>
            A
          </Tabs.Tab>
        </Tabs.List>
        <Tabs.Panel ref={panelRef} value="a" className="custom-panel" data-testid="panel">
          Panel A
        </Tabs.Panel>
      </Tabs>,
    );
    expect(rootRef.current).toBe(screen.getByTestId('root'));
    expect(rootRef.current).toHaveClass('custom-root', 'root');
    expect(rootRef.current).toHaveAttribute('id', 'tabs');
    expect(listRef.current).toBe(screen.getByRole('tablist'));
    expect(listRef.current).toHaveClass('custom-list', 'list');
    expect(listRef.current).toHaveAttribute('data-testid', 'list');
    expect(tabRef.current).toBe(screen.getByRole('tab'));
    expect(tabRef.current).toHaveClass('custom-tab', 'tab');
    expect(tabRef.current).toHaveAttribute('data-testid', 'tab');
    expect(panelRef.current).toBe(screen.getByRole('tabpanel'));
    expect(panelRef.current).toHaveClass('custom-panel', 'panel');
    expect(panelRef.current).toHaveAttribute('data-testid', 'panel');
    await user.click(screen.getByRole('tab'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Account />
        <Tabs defaultValue="inbox" size="xs">
          <Tabs.List aria-label="Mail">
            <Tabs.Tab value="inbox" secondaryText="12" leftIcon={<IconPlus />}>
              Inbox
            </Tabs.Tab>
            <Tabs.Tab value="sent" aria-label="Sent" rightIcon={<IconPlus />} />
            <Tabs.Tab value="spam" disabled>
              Spam
            </Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="inbox">Messages</Tabs.Panel>
          <Tabs.Panel value="sent">Sent messages</Tabs.Panel>
          <Tabs.Panel value="spam">Spam</Tabs.Panel>
        </Tabs>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
