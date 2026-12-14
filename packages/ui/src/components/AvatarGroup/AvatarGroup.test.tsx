import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Avatar } from '../Avatar';
import { AvatarGroup, avatarGroupSizes } from './AvatarGroup';

const people = ['Ada', 'Brian', 'Chen', 'Dalia', 'Emre', 'Farah'];

/** jsdom never loads pictures, so every avatar shows its fallback: an image named by `alt`. */
const avatars = (count = people.length) =>
  people.slice(0, count).map((name) => (
    <Avatar key={name} alt={name}>
      {name[0]}
    </Avatar>
  ));

describe('AvatarGroup', () => {
  it('renders a div with every avatar, and no group role without a name', () => {
    render(<AvatarGroup data-testid="group">{avatars()}</AvatarGroup>);
    const group = screen.getByTestId('group');
    expect(group.tagName).toBe('DIV');
    expect(group).not.toHaveAttribute('role');
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('aria-label'))).toEqual(people);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('is a group when it is labelled', () => {
    const { rerender } = render(<AvatarGroup aria-label="Project members">{avatars(2)}</AvatarGroup>);
    expect(screen.getByRole('group', { name: 'Project members' })).toBeInTheDocument();

    rerender(
      <>
        <span id="members">Members</span>
        <AvatarGroup aria-labelledby="members">{avatars(2)}</AvatarGroup>
      </>,
    );
    expect(screen.getByRole('group', { name: 'Members' })).toBeInTheDocument();
  });

  it('applies the default size, md, to the group and its avatars', () => {
    render(<AvatarGroup data-testid="group">{avatars(2)}</AvatarGroup>);
    expect(screen.getByTestId('group')).toHaveClass('root', 'md');
    for (const avatar of screen.getByTestId('group').children) expect(avatar).toHaveClass('md');
  });

  it.each(avatarGroupSizes)('renders the %s size and sizes its avatars', (size) => {
    render(
      <AvatarGroup data-testid="group" size={size}>
        {avatars(3)}
      </AvatarGroup>,
    );
    const group = screen.getByTestId('group');
    expect(group).toHaveClass(size);
    // Figma draws the xs group with the 20px avatar, which Avatar calls xxs.
    const avatarSize = size === 'xs' ? 'xxs' : size;
    expect(group.children).toHaveLength(3);
    for (const avatar of group.children) expect(avatar).toHaveClass(avatarSize);
  });

  it('overrides the size set on an avatar', () => {
    render(
      <AvatarGroup data-testid="group" size="lg">
        <Avatar size="xs" alt="Ada" />
      </AvatarGroup>,
    );
    const avatar = screen.getByTestId('group').firstElementChild;
    expect(avatar).toHaveClass('lg');
    expect(avatar).not.toHaveClass('xs');
  });

  it('draws at most `max` avatars and counts the rest in a "+N" button', () => {
    render(<AvatarGroup max={4}>{avatars()}</AvatarGroup>);
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('aria-label'))).toEqual(
      people.slice(0, 4),
    );
    const more = screen.getByRole('button', { name: '+2' });
    expect(more.tagName).toBe('BUTTON');
    expect(more).toHaveClass('more', 'secondary', 'md');
  });

  it('shows no button when `max` leaves nothing out', () => {
    render(<AvatarGroup max={6}>{avatars()}</AvatarGroup>);
    expect(screen.getAllByRole('img')).toHaveLength(6);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('counts up to `total` when the group stands for more people than avatars', () => {
    const { rerender } = render(<AvatarGroup total={48}>{avatars(3)}</AvatarGroup>);
    expect(screen.getAllByRole('img')).toHaveLength(3);
    expect(screen.getByRole('button', { name: '+45' })).toBeInTheDocument();

    rerender(
      <AvatarGroup total={48} max={2}>
        {avatars(3)}
      </AvatarGroup>,
    );
    expect(screen.getAllByRole('img')).toHaveLength(2);
    expect(screen.getByRole('button', { name: '+46' })).toBeInTheDocument();

    // A total below the avatars passed cannot hide people that are there.
    rerender(<AvatarGroup total={1}>{avatars(3)}</AvatarGroup>);
    expect(screen.getAllByRole('img')).toHaveLength(3);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it.each(['sm', 'md', 'lg', 'xl'] as const)('gives the "+N" button the %s size', (size) => {
    render(
      <AvatarGroup size={size} max={1}>
        {avatars(3)}
      </AvatarGroup>,
    );
    expect(screen.getByRole('button', { name: '+2' })).toHaveClass(size);
  });

  it('draws no "+N" button at xs, where Figma has none', () => {
    render(
      <AvatarGroup size="xs" max={2} total={20}>
        {avatars()}
      </AvatarGroup>,
    );
    expect(screen.getAllByRole('img')).toHaveLength(2);
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('passes `moreProps` to the "+N" button, keeping its look', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <AvatarGroup
        max={2}
        moreProps={{ onClick, 'aria-label': '4 more members', 'aria-expanded': false, className: 'custom' }}
      >
        {avatars()}
      </AvatarGroup>,
    );
    const more = screen.getByRole('button', { name: '4 more members' });
    expect(more).toHaveTextContent('+4');
    expect(more).toHaveAttribute('aria-expanded', 'false');
    expect(more).toHaveClass('more', 'secondary', 'custom');

    await user.click(more);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('operates the "+N" button with the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <AvatarGroup max={2} moreProps={{ onClick }}>
        {avatars()}
      </AvatarGroup>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: '+4' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('does nothing when the "+N" button is disabled', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <AvatarGroup max={2} moreProps={{ onClick, disabled: true }}>
        {avatars()}
      </AvatarGroup>,
    );
    await user.click(screen.getByRole('button', { name: '+4' }));
    await user.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('button', { name: '+4' })).not.toHaveFocus();
  });

  it('skips empty children and keeps other content as it is', () => {
    render(
      <AvatarGroup data-testid="group">
        {null}
        {false}
        <Avatar alt="Ada" />
        text
      </AvatarGroup>,
    );
    const group = screen.getByTestId('group');
    expect(group.children).toHaveLength(1);
    expect(group).toHaveTextContent('text');
  });

  it('opens fragments, so their avatars are sized and counted one by one', () => {
    render(
      <AvatarGroup data-testid="group" size="lg" max={3}>
        <Avatar alt="Ada" />
        <>
          <Avatar alt="Brian" />
          <>
            <Avatar alt="Chen" />
            <Avatar alt="Dalia" />
          </>
        </>
      </AvatarGroup>,
    );
    expect(screen.getAllByRole('img').map((img) => img.getAttribute('aria-label'))).toEqual([
      'Ada',
      'Brian',
      'Chen',
    ]);
    for (const img of screen.getAllByRole('img')) expect(img.parentElement).toHaveClass('lg');
    expect(screen.getByRole('button', { name: '+1' })).toBeInTheDocument();
  });

  it('merges className, forwards other props and the ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <AvatarGroup ref={ref} className="custom" id="members" data-testid="group">
        {avatars(2)}
      </AvatarGroup>,
    );
    const group = screen.getByTestId('group');
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('root', 'custom');
    expect(group).toHaveAttribute('id', 'members');
  });

  it('lets an explicit role win', () => {
    render(
      <AvatarGroup role="list" aria-label="Members">
        <Avatar role="listitem" alt="Ada" />
      </AvatarGroup>,
    );
    expect(screen.getByRole('list', { name: 'Members' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <AvatarGroup aria-label="Project members" max={3} moreProps={{ 'aria-label': '3 more members' }}>
          {avatars()}
        </AvatarGroup>
        <AvatarGroup size="xs">{avatars(2)}</AvatarGroup>
        <AvatarGroup total={12}>
          <Avatar />
          <Avatar />
        </AvatarGroup>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
