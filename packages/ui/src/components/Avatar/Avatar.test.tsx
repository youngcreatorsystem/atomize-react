import { createRef } from 'react';
import { act, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { IconVerificationTick } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Avatar, avatarSizes } from './Avatar';

/**
 * jsdom never loads images. Radix preloads the picture with `new window.Image()`,
 * so this stand-in lets a test decide when, and how, that request settles.
 */
function stubImage() {
  const requests: FakeImage[] = [];
  class FakeImage {
    src = '';
    crossOrigin: string | null = null;
    referrerPolicy = '';
    complete = false;
    naturalWidth = 0;
    private listeners = new Map<string, (event: { currentTarget: FakeImage }) => void>();

    constructor() {
      requests.push(this);
    }
    addEventListener(type: string, listener: (event: { currentTarget: FakeImage }) => void) {
      this.listeners.set(type, listener);
    }
    removeEventListener(type: string) {
      this.listeners.delete(type);
    }
    settle(outcome: 'load' | 'error') {
      this.complete = true;
      this.naturalWidth = outcome === 'load' ? 64 : 0;
      this.listeners.get(outcome)?.({ currentTarget: this });
    }
  }
  vi.stubGlobal('Image', FakeImage);
  return {
    settle: (outcome: 'load' | 'error') => act(() => requests.at(-1)?.settle(outcome)),
    requested: () => requests.map((request) => request.src),
  };
}

afterEach(() => vi.unstubAllGlobals());

describe('Avatar', () => {
  it('renders a span with the user icon by default, hidden from assistive technology', () => {
    const { container } = render(<Avatar data-testid="avatar" />);
    const avatar = screen.getByTestId('avatar');
    expect(avatar.tagName).toBe('SPAN');
    expect(avatar).toHaveClass('root', 'md');
    const glyph = container.querySelector('svg');
    expect(glyph).toBeInTheDocument();
    expect(glyph?.parentElement).toHaveClass('fallback', 'typeIcon');
    expect(glyph?.parentElement).toHaveAttribute('aria-hidden', 'true');
    expect(container.querySelector('img')).not.toBeInTheDocument();
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it.each(avatarSizes)('renders the %s size', (size) => {
    render(<Avatar size={size} data-testid="avatar" />);
    expect(screen.getByTestId('avatar')).toHaveClass(size);
  });

  describe('text', () => {
    it('shows the text instead of the user icon', () => {
      const { container } = render(<Avatar>AT</Avatar>);
      expect(screen.getByText('AT')).toBeInTheDocument();
      expect(screen.getByText('AT').closest('.fallback')).toHaveClass('typeText');
      expect(container.querySelector('svg')).not.toBeInTheDocument();
    });

    it('is decorative without alt: the initials are not announced', () => {
      render(<Avatar>AT</Avatar>);
      expect(screen.getByText('AT').closest('[aria-hidden="true"]')).toBeInTheDocument();
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });

    it('is named by alt', () => {
      render(<Avatar alt="Ada Lovelace">AL</Avatar>);
      const named = screen.getByRole('img', { name: 'Ada Lovelace' });
      expect(named).toContainElement(screen.getByText('AL'));
      expect(named).not.toHaveAttribute('aria-hidden');
    });

    it.each([[''], [null], [false], [undefined]])(
      'falls back to the user icon for empty text (%j)',
      (text) => {
        const { container } = render(<Avatar>{text}</Avatar>);
        expect(container.querySelector('svg')).toBeInTheDocument();
        expect(container.querySelector('.typeText')).not.toBeInTheDocument();
      },
    );
  });

  describe('icon', () => {
    it('names the user icon with alt', () => {
      const { container } = render(<Avatar alt="Ada Lovelace" />);
      expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toContainElement(
        container.querySelector('svg') as SVGElement,
      );
    });
  });

  describe('image', () => {
    it('shows the fallback while the picture loads, then the picture', async () => {
      const image = stubImage();
      const { container } = render(
        <Avatar src="/ada.png" alt="Ada Lovelace">
          AL
        </Avatar>,
      );
      expect(image.requested()).toEqual(['/ada.png']);
      expect(container.querySelector('img')).not.toBeInTheDocument();
      expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toContainElement(screen.getByText('AL'));

      await image.settle('load');
      const picture = screen.getByRole('img', { name: 'Ada Lovelace' });
      expect(picture.tagName).toBe('IMG');
      expect(picture).toHaveAttribute('src', '/ada.png');
      expect(picture).toHaveClass('image');
      expect(screen.queryByText('AL')).not.toBeInTheDocument();
      expect(screen.getAllByRole('img')).toHaveLength(1);
    });

    it('keeps the text when the picture fails', async () => {
      const image = stubImage();
      const { container } = render(
        <Avatar src="/missing.png" alt="Ada Lovelace">
          AL
        </Avatar>,
      );
      await image.settle('error');
      expect(container.querySelector('img')).not.toBeInTheDocument();
      expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toContainElement(screen.getByText('AL'));
    });

    it('keeps the user icon when the picture fails and there is no text', async () => {
      const image = stubImage();
      const { container } = render(<Avatar src="/missing.png" alt="Ada Lovelace" />);
      await image.settle('error');
      expect(container.querySelector('img')).not.toBeInTheDocument();
      expect(container.querySelector('svg')?.closest('.fallback')).toHaveClass('typeIcon');
    });

    it('renders a decorative picture without alt', async () => {
      const image = stubImage();
      const { container } = render(<Avatar src="/ada.png" />);
      await image.settle('load');
      expect(container.querySelector('img')).toHaveAttribute('alt', '');
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
    });

    it('goes back to the fallback when the picture is removed, and loads a new one', async () => {
      const image = stubImage();
      const { container, rerender } = render(<Avatar src="/ada.png">AL</Avatar>);
      await image.settle('load');
      expect(container.querySelector('img')).toBeInTheDocument();

      rerender(<Avatar>AL</Avatar>);
      expect(container.querySelector('img')).not.toBeInTheDocument();
      expect(screen.getByText('AL')).toBeInTheDocument();

      rerender(<Avatar src="/grace.png">AL</Avatar>);
      expect(screen.getByText('AL')).toBeInTheDocument();
      await image.settle('load');
      expect(container.querySelector('img')).toHaveAttribute('src', '/grace.png');
    });

    it('shows the fallback in jsdom, where pictures never load', () => {
      const { container } = render(<Avatar src="/ada.png">AL</Avatar>);
      expect(container.querySelector('img')).not.toBeInTheDocument();
      expect(screen.getByText('AL')).toBeInTheDocument();
    });
  });

  describe('slots', () => {
    it('renders the corner icon and the status, exposed to assistive technology', () => {
      render(
        <Avatar
          alt="Ada Lovelace"
          icon={<IconVerificationTick label="Verified" />}
          status={<span role="img" aria-label="Online" />}
        >
          AL
        </Avatar>,
      );
      expect(screen.getByRole('img', { name: 'Verified' }).parentElement).toHaveClass('icon');
      expect(screen.getByRole('img', { name: 'Online' }).parentElement).toHaveClass('status');
      // Siblings of the named fallback, not children: a role="img" hides what it contains.
      expect(screen.getByRole('img', { name: 'Ada Lovelace' })).not.toContainElement(
        screen.getByRole('img', { name: 'Verified' }),
      );
    });

    it('renders no slot wrappers without content', () => {
      const { container } = render(<Avatar />);
      expect(container.querySelector('.icon')).not.toBeInTheDocument();
      expect(container.querySelector('.status')).not.toBeInTheDocument();
    });

    it('does not draw the corner icon at xxs, but keeps the status', () => {
      render(
        <Avatar
          size="xxs"
          icon={<IconVerificationTick label="Verified" />}
          status={<span role="img" aria-label="Online" />}
        />,
      );
      expect(screen.queryByRole('img', { name: 'Verified' })).not.toBeInTheDocument();
      expect(screen.getByRole('img', { name: 'Online' })).toBeInTheDocument();
    });
  });

  it('forwards ref, className and native attributes to the root', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Avatar ref={ref} className="custom" id="me" title="Ada" data-testid="avatar" />);
    const avatar = screen.getByTestId('avatar');
    expect(ref.current).toBe(avatar);
    expect(avatar).toHaveClass('custom', 'root');
    expect(avatar).toHaveAttribute('id', 'me');
    expect(avatar).toHaveAttribute('title', 'Ada');
  });

  it('has no accessibility violations', async () => {
    const image = stubImage();
    const { container } = render(
      <div>
        <Avatar />
        <Avatar alt="Ada Lovelace" />
        <Avatar>AL</Avatar>
        <Avatar alt="Ada Lovelace">AL</Avatar>
        <Avatar
          alt="Grace Hopper"
          icon={<IconVerificationTick label="Verified" />}
          status={<span role="img" aria-label="Online" />}
        >
          GH
        </Avatar>
        <Avatar src="/ada.png" alt="Ada Lovelace" />
      </div>,
    );
    await expectNoA11yViolations(container);
    await image.settle('load');
    expect(container.querySelector('img')).toBeInTheDocument();
    await expectNoA11yViolations(container);
  });
});
