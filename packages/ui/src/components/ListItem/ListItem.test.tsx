import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconChevronRight, IconInfo, IconUser } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { Tag } from '../Tag';
import { Token } from '../Token';
import { listItemLeadSizes } from './content';
import { ListItem, listItemSizes } from './ListItem';

describe('ListItem', () => {
  it('renders a div with the primary text', () => {
    render(<ListItem data-testid="row">Profile</ListItem>);
    const row = screen.getByTestId('row');
    expect(row.tagName).toBe('DIV');
    expect(row).toHaveTextContent('Profile');
  });

  it('applies defaults: md, not interactive, not active', () => {
    render(<ListItem data-testid="row">Profile</ListItem>);
    const row = screen.getByTestId('row');
    expect(row).toHaveClass('root', 'md');
    expect(row).not.toHaveClass('menu');
    expect(row).not.toHaveClass('interactive');
    expect(row).not.toHaveClass('active');
  });

  it('takes the look of a menu row with variant="menu", at any size', () => {
    render(
      <ListItem variant="menu" size="lg" data-testid="row">
        Profile
      </ListItem>,
    );
    expect(screen.getByTestId('row')).toHaveClass('root', 'lg', 'menu');
  });

  it.each(listItemSizes)('renders the %s size', (size) => {
    render(
      <ListItem size={size} data-testid="row">
        Profile
      </ListItem>,
    );
    expect(screen.getByTestId('row')).toHaveClass(size);
  });

  it.each(listItemLeadSizes)('renders the image at the %s lead size', (leadSize) => {
    render(
      <ListItem leadSize={leadSize} imageSrc="/avatar.png" data-testid="row">
        Profile
      </ListItem>,
    );
    const image = screen.getByTestId('row').querySelector('img') as HTMLImageElement;
    expect(image).toHaveAttribute('src', '/avatar.png');
    expect(image).toHaveAttribute('alt', '');
    const expected = `lead${leadSize.charAt(0).toUpperCase()}${leadSize.slice(1)}`;
    expect(image.parentElement).toHaveClass('left', expected);
  });

  it('renders every content slot in reading order', () => {
    render(
      <ListItem
        data-testid="row"
        leadAction={<Checkbox aria-label="Select Ada" />}
        leftIcon={<IconUser data-testid="left-icon" />}
        lead={<Token name="btc" data-testid="lead" />}
        secondaryText="Admin"
        description="ada@example.com"
        descriptionIcon={<IconInfo data-testid="description-icon" />}
        trailPrimaryText="$1,200"
        trailSecondaryText="USD"
        trailDescription="Paid"
        trailDescriptionIcon={<IconInfo data-testid="trail-icon" />}
        rightIcon={<IconChevronRight data-testid="right-icon" />}
        right={<Tag>New</Tag>}
      >
        Ada Lovelace
      </ListItem>,
    );
    const row = screen.getByTestId('row');
    expect(screen.getByRole('checkbox', { name: 'Select Ada' })).toBeInTheDocument();
    for (const id of ['left-icon', 'lead', 'description-icon', 'trail-icon', 'right-icon']) {
      expect(row).toContainElement(screen.getByTestId(id));
    }
    expect(screen.getByTestId('left-icon')).toHaveAttribute('aria-hidden', 'true');
    // The groups stay apart when the row is read as one string.
    expect(row.textContent).toBe('Ada Lovelace Admin ada@example.com $1,200 USD Paid New');
  });

  it('renders nothing for the groups that have no content', () => {
    render(<ListItem data-testid="row">Profile</ListItem>);
    const row = screen.getByTestId('row');
    expect(row.children).toHaveLength(1);
    expect(row.firstElementChild).toHaveClass('text');
  });

  it('paints the current row with active', () => {
    render(
      <ListItem active aria-current="page" data-testid="row">
        Profile
      </ListItem>,
    );
    expect(screen.getByTestId('row')).toHaveClass('active');
    expect(screen.getByTestId('row')).toHaveAttribute('aria-current', 'page');
  });

  it('paints the interactive states on request', () => {
    render(
      <ListItem interactive data-testid="row">
        Profile
      </ListItem>,
    );
    expect(screen.getByTestId('row')).toHaveClass('interactive');
  });

  it('forwards ref, className and native attributes to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <ListItem ref={ref} className="custom" id="row-1" title="Row">
        Profile
      </ListItem>,
    );
    expect(ref.current?.tagName).toBe('DIV');
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'row-1');
    expect(ref.current).toHaveAttribute('title', 'Row');
  });

  it('renders the child element with asChild, keeping structure and styles', () => {
    render(
      <ListItem asChild size="lg" leftIcon={<IconUser data-testid="icon" />} description="Your account">
        <a href="/profile">Profile</a>
      </ListItem>,
    );
    const link = screen.getByRole('link', { name: 'Profile Your account' });
    expect(link).toHaveAttribute('href', '/profile');
    expect(link).toHaveClass('root', 'lg', 'interactive');
    expect(link).toContainElement(screen.getByTestId('icon'));
  });

  it('is not interactive as a list item unless asked', () => {
    render(
      <ul>
        <ListItem asChild interactive={false}>
          <li>Profile</li>
        </ListItem>
      </ul>,
    );
    const item = screen.getByRole('listitem');
    expect(item).toHaveClass('root');
    expect(item).not.toHaveClass('interactive');
  });

  it('works as a button with the mouse and the keyboard', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const ref = createRef<HTMLDivElement>();
    render(
      <ListItem asChild ref={ref} onClick={onClick}>
        <button type="button">Sign out</button>
      </ListItem>,
    );
    const button = screen.getByRole('button', { name: 'Sign out' });
    expect(ref.current).toBe(button);
    await user.click(button);
    await user.tab();
    await user.tab({ shift: true });
    expect(button).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.keyboard(' ');
    expect(onClick).toHaveBeenCalledTimes(3);
  });

  it('does nothing as a disabled button', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <ListItem asChild onClick={onClick}>
        <button type="button" disabled>
          Sign out
        </button>
      </ListItem>,
    );
    await user.click(screen.getByRole('button'));
    await user.tab();
    expect(onClick).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).not.toHaveFocus();
  });

  it('keeps the controls in its slots operable', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const onAction = vi.fn();
    render(
      <ListItem
        leadAction={<Checkbox aria-label="Select Ada" onCheckedChange={onCheckedChange} />}
        right={
          <Button size="sm" variant="secondary" onClick={onAction}>
            Invite
          </Button>
        }
      >
        Ada Lovelace
      </ListItem>,
    );
    await user.click(screen.getByRole('checkbox', { name: 'Select Ada' }));
    await user.click(screen.getByRole('button', { name: 'Invite' }));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(onAction).toHaveBeenCalledTimes(1);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <ListItem description="Your account" leftIcon={<IconUser />}>
          Profile
        </ListItem>
        <ListItem
          leadAction={<Checkbox aria-label="Select Ada" />}
          imageSrc="/avatar.png"
          secondaryText="Admin"
          trailPrimaryText="$1,200"
          right={<Tag>New</Tag>}
        >
          Ada Lovelace
        </ListItem>
        <ListItem asChild active aria-current="page" rightIcon={<IconChevronRight />}>
          <a href="/settings">Settings</a>
        </ListItem>
        <ListItem asChild>
          <button type="button">Sign out</button>
        </ListItem>
        <ul>
          <ListItem asChild interactive={false}>
            <li>Static row</li>
          </ListItem>
        </ul>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
