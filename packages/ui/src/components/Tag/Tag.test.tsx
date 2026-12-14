import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Tag, tagAvatarSizes, tagSizes, tagVariants, type TagProps } from './Tag';

const avatar = <img src="/avatar.png" alt="" data-testid="avatar" />;

describe('Tag', () => {
  it('renders a static span with its label', () => {
    render(<Tag data-testid="tag">New</Tag>);
    const tag = screen.getByTestId('tag');
    expect(tag.tagName).toBe('SPAN');
    expect(tag).toHaveTextContent('New');
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('applies defaults: primary, md', () => {
    render(<Tag data-testid="tag">New</Tag>);
    expect(screen.getByTestId('tag')).toHaveClass('root', 'primary', 'md');
    expect(screen.getByTestId('tag')).not.toHaveAttribute('data-disabled');
  });

  it.each(tagVariants)('renders the %s variant', (variant) => {
    render(
      <Tag data-testid="tag" variant={variant}>
        Label
      </Tag>,
    );
    const expected = variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    expect(screen.getByTestId('tag')).toHaveClass(expected);
  });

  it.each(tagSizes)('renders the %s size', (size) => {
    render(
      <Tag data-testid="tag" size={size}>
        Label
      </Tag>,
    );
    expect(screen.getByTestId('tag')).toHaveClass(size);
  });

  it('renders secondary text, icons and image', () => {
    render(
      <Tag
        data-testid="tag"
        secondaryText="12"
        leftIcon={<IconPlus data-testid="left" />}
        rightIcon={<IconPlus data-testid="right" />}
        imageSrc="/logo.png"
      >
        Design
      </Tag>,
    );
    const tag = screen.getByTestId('tag');
    expect(tag).toHaveTextContent('Design 12');
    expect(screen.getByTestId('left')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('right')).toBeInTheDocument();
    // The image is decorative: empty alt, so it has no img role.
    expect(tag.querySelector('img')).toHaveAttribute('src', '/logo.png');
    expect(tag.querySelector('img')).toHaveAttribute('alt', '');
    expect(tag).not.toHaveClass('withAvatar');
  });

  it('renders nothing for empty slots', () => {
    render(<Tag data-testid="tag">Only text</Tag>);
    expect(screen.getByTestId('tag').children).toHaveLength(1);
  });

  it.each(tagAvatarSizes)('renders an avatar at the %s size', (size) => {
    render(
      <Tag data-testid="tag" size={size} avatar={avatar}>
        Ada Lovelace
      </Tag>,
    );
    const tag = screen.getByTestId('tag');
    expect(tag).toHaveClass('withAvatar', size);
    expect(tag).toContainElement(screen.getByTestId('avatar'));
    expect(tag.firstElementChild).toContainElement(screen.getByTestId('avatar'));
  });

  it('lets the avatar take the place of the left icon and image', () => {
    // Reachable only from untyped callers: the types forbid the combination.
    const props = {
      avatar,
      leftIcon: <IconPlus data-testid="left" />,
      imageSrc: '/logo.png',
    } as unknown as TagProps;
    render(
      <Tag data-testid="tag" {...props}>
        Ada
      </Tag>,
    );
    expect(screen.getByTestId('avatar')).toBeInTheDocument();
    expect(screen.queryByTestId('left')).not.toBeInTheDocument();
    expect(screen.getByTestId('tag').querySelectorAll('img')).toHaveLength(1);
  });

  it('falls back to sm when an avatar is asked for at xs', () => {
    // Reachable only from untyped callers: Figma has no xs tag with an avatar.
    const props = { size: 'xs', avatar } as unknown as TagProps;
    render(
      <Tag data-testid="tag" {...props}>
        Ada
      </Tag>,
    );
    expect(screen.getByTestId('tag')).toHaveClass('sm', 'withAvatar');
    expect(screen.getByTestId('tag')).not.toHaveClass('xs');
  });

  it('marks the disabled state', () => {
    render(
      <Tag data-testid="tag" disabled>
        Archived
      </Tag>,
    );
    expect(screen.getByTestId('tag')).toHaveAttribute('data-disabled');
  });

  it('is not reachable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Tag rightIcon={<IconPlus />}>New</Tag>);
    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Tag ref={ref} className="custom" id="status" title="Status" data-testid="tag">
        Live
      </Tag>,
    );
    expect(ref.current).toBe(screen.getByTestId('tag'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'status');
    expect(ref.current).toHaveAttribute('title', 'Status');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Tag>Default</Tag>
        <Tag variant="success" leftIcon={<IconPlus />} secondaryText="3">
          Approved
        </Tag>
        <Tag variant="secondary" imageSrc="/logo.png" rightIcon={<IconPlus />}>
          Acme
        </Tag>
        <Tag variant="tertiary" avatar={avatar}>
          Ada Lovelace
        </Tag>
        <Tag disabled>Archived</Tag>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
