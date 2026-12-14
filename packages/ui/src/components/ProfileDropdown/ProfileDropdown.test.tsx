import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Menu } from '../Menu';
import { ProfileDropdown } from './ProfileDropdown';

const picture = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';

describe('ProfileDropdown', () => {
  it('renders one button named by the name and the secondary text', () => {
    render(
      <ProfileDropdown imageSrc={picture} secondaryText="0xd...e38">
        @akash
      </ProfileDropdown>,
    );
    const buttons = screen.getAllByRole('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveAccessibleName('@akash 0xd...e38');
    expect(buttons[0]).toHaveAttribute('type', 'button');
    expect(buttons[0]).toHaveClass('root');
  });

  it('draws the chevron badge as decoration by default', () => {
    const { container } = render(<ProfileDropdown>@akash</ProfileDropdown>);
    const badge = container.querySelector('.badge');
    expect(badge).toHaveAttribute('aria-hidden', 'true');
    expect(badge?.querySelector('svg')).toBeInTheDocument();
  });

  it('changes and removes the badge icon', () => {
    const { container, rerender } = render(
      <ProfileDropdown icon={<i data-testid="icon" />}>@akash</ProfileDropdown>,
    );
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    rerender(<ProfileDropdown icon={null}>@akash</ProfileDropdown>);
    expect(container.querySelector('.badge')).not.toBeInTheDocument();
  });

  it('leaves out the picture and the secondary text when they are not given', () => {
    const { container } = render(<ProfileDropdown>@akash</ProfileDropdown>);
    expect(container.querySelector('.left')).not.toBeInTheDocument();
    expect(container.querySelector('.secondary')).not.toBeInTheDocument();
  });

  it('prefers a custom lead over the picture', () => {
    const { container } = render(
      <ProfileDropdown imageSrc={picture} lead={<span data-testid="lead" />}>
        @akash
      </ProfileDropdown>,
    );
    expect(screen.getByTestId('lead')).toBeInTheDocument();
    expect(container.querySelector('.left')?.children).toHaveLength(1);
  });

  it('is pressed with the pointer and the keyboard, and not when disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(<ProfileDropdown onClick={onClick}>@akash</ProfileDropdown>);
    await user.click(screen.getByRole('button'));
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(2);

    rerender(
      <ProfileDropdown onClick={onClick} disabled>
        @akash
      </ProfileDropdown>,
    );
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('forwards the ref, the class and the attributes to the button', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <ProfileDropdown ref={ref} className="mine" data-testid="trigger" aria-haspopup="menu">
        @akash
      </ProfileDropdown>,
    );
    const button = screen.getByTestId('trigger');
    expect(ref.current).toBe(button);
    expect(button).toHaveClass('root', 'mine');
    expect(button).toHaveAttribute('aria-haspopup', 'menu');
  });

  it('opens a menu as its trigger', async () => {
    const user = userEvent.setup();
    render(
      <Menu>
        <Menu.Trigger>
          <ProfileDropdown secondaryText="0xd...e38">@akash</ProfileDropdown>
        </Menu.Trigger>
        <Menu.Content>
          <Menu.Item>Profile</Menu.Item>
        </Menu.Content>
      </Menu>,
    );
    const trigger = screen.getByRole('button', { name: '@akash 0xd...e38' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await user.click(trigger);
    expect(await screen.findByRole('menuitem', { name: 'Profile' })).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <ProfileDropdown imageSrc={picture} secondaryText="0xd...e38">
        @akash
      </ProfileDropdown>,
    );
    await expectNoA11yViolations(container);
  });
});
