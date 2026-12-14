import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Avatar } from '../Avatar';
import { AvatarGroup } from '../AvatarGroup';
import { Logomark } from '../Logo';
import { ProjectStatus } from '../ProjectStatus';
import { FileCover, fileCoverVariants } from './FileCover';

const people = (
  <AvatarGroup size="xl" aria-label="Team">
    <Avatar alt="Ada" />
    <Avatar alt="Grace" />
  </AvatarGroup>
);

describe('FileCover', () => {
  it('renders the cover Figma draws: the project name, its stage, the website and the mark', () => {
    render(<FileCover data-testid="cover" />);
    const root = screen.getByTestId('cover');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('root', 'project');
    expect(root).toHaveAttribute('data-variant', '1');
    expect(root).not.toHaveAttribute('role');
    expect(root.querySelector('.title')).toHaveTextContent('Project name');
    expect(root.querySelector('.status')).toHaveTextContent('Experimental');
    expect(root.querySelector('.website')).toHaveTextContent('atomizedesign.com');
    expect(root.querySelector('.logo svg')).toBeInTheDocument();
    // Nothing stands for the people until they are passed.
    expect(root.querySelector('.avatars')).not.toBeInTheDocument();
  });

  it.each(fileCoverVariants)('applies variant %s', (variant) => {
    render(<FileCover variant={variant} data-testid="cover" />);
    const root = screen.getByTestId('cover');
    expect(root).toHaveAttribute('data-variant', variant);
    expect(root).toHaveClass(variant === '1' ? 'project' : 'page');
    expect(root).not.toHaveClass(variant === '1' ? 'page' : 'project');
  });

  it('lays out variant 1 as a row with the status, the title, then the website and the mark', () => {
    render(<FileCover variant="1" avatars={people} data-testid="cover" />);
    const stage = screen.getByTestId('cover').querySelector('.stage') as HTMLElement;
    expect([...stage.children].map((child) => child.className)).toEqual(['band', 'center', 'band']);
    const [header, center, footer] = [...stage.children] as HTMLElement[];
    expect([...(header?.children ?? [])].map((child) => child.className)).toEqual(['status', 'avatars']);
    expect(center?.querySelector('.title')).toHaveTextContent('Project name');
    expect(center?.querySelector('.overline')).not.toBeInTheDocument();
    expect([...(footer?.children ?? [])].map((child) => child.className)).toEqual(['website', 'logo']);
  });

  it('lays out variant 2 as the mark, the project name over the page name, then the status', () => {
    render(<FileCover variant="2" avatars={people} data-testid="cover" />);
    const stage = screen.getByTestId('cover').querySelector('.stage') as HTMLElement;
    expect([...stage.children].map((child) => child.className)).toEqual(['center', 'band']);
    const [center, footer] = [...stage.children] as HTMLElement[];
    expect([...(center?.children ?? [])].map((child) => child.className)).toEqual(['logo', 'text']);
    expect(center?.querySelector('.overline')).toHaveTextContent('Project name');
    expect(center?.querySelector('.title')).toHaveTextContent('Homepage');
    expect([...(footer?.children ?? [])].map((child) => child.className)).toEqual(['status', 'avatars']);
    // The website pill belongs to variant 1 only.
    expect(stage.querySelector('.website')).not.toBeInTheDocument();
  });

  it('draws the default mark at 80px on variant 1 and at its own 192px on variant 2', () => {
    const { rerender } = render(<FileCover variant="1" data-testid="cover" />);
    const mark = () => screen.getByTestId('cover').querySelector('.logo > *') as HTMLElement;
    expect(mark().style.getPropertyValue('--_size')).toBe('5rem');
    rerender(<FileCover variant="2" data-testid="cover" />);
    expect(mark().style.getPropertyValue('--_size')).toBe('');
  });

  it('writes the texts it is given', () => {
    const { rerender } = render(
      <FileCover projectName="Atomize" website="atomize.design" data-testid="cover" />,
    );
    const root = screen.getByTestId('cover');
    expect(root.querySelector('.title')).toHaveTextContent('Atomize');
    expect(root.querySelector('.website')).toHaveTextContent('atomize.design');
    // Variant 1 has no line for the page.
    expect(root).not.toHaveTextContent('Homepage');
    rerender(<FileCover variant="2" projectName="Atomize" pageName="Pricing" data-testid="cover" />);
    expect(root.querySelector('.overline')).toHaveTextContent('Atomize');
    expect(root.querySelector('.title')).toHaveTextContent('Pricing');
  });

  it('takes another status, the people and another mark', () => {
    render(
      <FileCover
        status={<ProjectStatus status="completed" />}
        avatars={people}
        logo={<Logomark label="Atomize" />}
        data-testid="cover"
      />,
    );
    const root = screen.getByTestId('cover');
    expect(root.querySelector('.status')).toHaveTextContent('Completed');
    expect(within(root).getByRole('group', { name: 'Team' })).toBeInTheDocument();
    expect(within(root).getByRole('img', { name: 'Ada' })).toBeInTheDocument();
    expect(
      within(root.querySelector('.logo') as HTMLElement).getByRole('img', { name: 'Atomize' }),
    ).toBeInTheDocument();
  });

  it.each([null, false, ''])('leaves out the slots given as %j', (empty) => {
    render(<FileCover status={empty} website={empty} logo={empty} avatars={empty} data-testid="cover" />);
    const root = screen.getByTestId('cover');
    expect(root.querySelector('.status')).not.toBeInTheDocument();
    expect(root.querySelector('.website')).not.toBeInTheDocument();
    expect(root.querySelector('.logo')).not.toBeInTheDocument();
    expect(root.querySelector('.avatars')).not.toBeInTheDocument();
    expect(root.querySelector('.title')).toHaveTextContent('Project name');
  });

  it('falls back to variant 1 for a variant that does not exist', () => {
    render(<FileCover variant={'3' as never} data-testid="cover" />);
    const root = screen.getByTestId('cover');
    expect(root).toHaveClass('project');
    expect(root).toHaveAttribute('data-variant', '1');
  });

  it('is not interactive itself and keeps what it is given operable', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <>
        <FileCover
          avatars={
            <AvatarGroup size="xl" max={1} moreProps={{ onClick, 'aria-label': 'Show everyone' }}>
              <Avatar alt="Ada" />
              <Avatar alt="Grace" />
            </AvatarGroup>
          }
        />
        <button type="button">After</button>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Show everyone' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onClick).toHaveBeenCalledTimes(1);
    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('forwards ref, className and native attributes to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<FileCover ref={ref} className="custom" id="cover" aria-label="Cover" role="group" />);
    const root = screen.getByRole('group', { name: 'Cover' });
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('custom', 'root');
    expect(root).toHaveAttribute('id', 'cover');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        {fileCoverVariants.map((variant) => (
          <FileCover key={variant} variant={variant} avatars={people} />
        ))}
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
