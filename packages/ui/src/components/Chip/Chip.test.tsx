import { createRef, useState, type MouseEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Chip, chipSizes } from './Chip';

const avatar = <img src="/avatar.png" alt="" data-testid="avatar" />;

describe('Chip', () => {
  it('renders a native toggle button, off by default', () => {
    render(<Chip>Design</Chip>);
    const chip = screen.getByRole('button', { name: 'Design' });
    expect(chip.tagName).toBe('BUTTON');
    expect(chip).toHaveAttribute('type', 'button');
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    expect(chip).not.toHaveAttribute('data-selected');
  });

  it('applies defaults: md', () => {
    render(<Chip>Design</Chip>);
    expect(screen.getByRole('button')).toHaveClass('root', 'md');
  });

  it.each(chipSizes)('renders the %s size', (size) => {
    render(<Chip size={size}>Label</Chip>);
    expect(screen.getByRole('button')).toHaveClass(size);
  });

  it('renders secondary text, icons and image', () => {
    render(
      <Chip
        secondaryText="12"
        leftIcon={<IconPlus data-testid="left" />}
        rightIcon={<IconPlus data-testid="right" />}
        imageSrc="/logo.png"
      >
        Design
      </Chip>,
    );
    const chip = screen.getByRole('button', { name: 'Design 12' });
    expect(screen.getByTestId('left')).toHaveAttribute('aria-hidden', 'true');
    expect(chip).toContainElement(screen.getByTestId('right'));
    expect(chip.querySelector('img')).toHaveAttribute('src', '/logo.png');
    expect(chip.querySelector('img')).toHaveAttribute('alt', '');
    expect(chip).not.toHaveClass('withAvatar');
  });

  it.each(chipSizes)('renders an avatar at the %s size', (size) => {
    render(
      <Chip size={size} avatar={avatar}>
        Ada Lovelace
      </Chip>,
    );
    const chip = screen.getByRole('button', { name: 'Ada Lovelace' });
    expect(chip).toHaveClass('withAvatar', size);
    expect(chip.firstElementChild).toContainElement(screen.getByTestId('avatar'));
  });

  it('lets the avatar take the place of the left icon and image', () => {
    render(
      <Chip avatar={avatar} leftIcon={<IconPlus data-testid="left" />} imageSrc="/logo.png">
        Ada
      </Chip>,
    );
    expect(screen.getByTestId('avatar')).toBeInTheDocument();
    expect(screen.queryByTestId('left')).not.toBeInTheDocument();
    expect(screen.getByRole('button').querySelectorAll('img')).toHaveLength(1);
  });

  describe('uncontrolled', () => {
    it('toggles on click, Enter and Space', async () => {
      const user = userEvent.setup();
      const onSelectedChange = vi.fn();
      render(<Chip onSelectedChange={onSelectedChange}>Design</Chip>);
      const chip = screen.getByRole('button');

      await user.click(chip);
      expect(chip).toHaveAttribute('aria-pressed', 'true');
      expect(chip).toHaveAttribute('data-selected');

      await user.keyboard('{Enter}');
      expect(chip).toHaveAttribute('aria-pressed', 'false');

      await user.keyboard(' ');
      expect(chip).toHaveAttribute('aria-pressed', 'true');

      expect(onSelectedChange.mock.calls).toEqual([[true], [false], [true]]);
    });

    it('starts on with defaultSelected', async () => {
      const user = userEvent.setup();
      render(<Chip defaultSelected>Design</Chip>);
      const chip = screen.getByRole('button');
      expect(chip).toHaveAttribute('aria-pressed', 'true');
      await user.click(chip);
      expect(chip).toHaveAttribute('aria-pressed', 'false');
    });
  });

  describe('controlled', () => {
    it('reports the next state and leaves the change to the parent', async () => {
      const user = userEvent.setup();
      const onSelectedChange = vi.fn();
      const { rerender } = render(
        <Chip selected={false} onSelectedChange={onSelectedChange}>
          Design
        </Chip>,
      );
      const chip = screen.getByRole('button');

      await user.click(chip);
      expect(onSelectedChange).toHaveBeenCalledWith(true);
      expect(chip).toHaveAttribute('aria-pressed', 'false');

      rerender(
        <Chip selected onSelectedChange={onSelectedChange}>
          Design
        </Chip>,
      );
      expect(chip).toHaveAttribute('aria-pressed', 'true');

      await user.click(chip);
      expect(onSelectedChange).toHaveBeenLastCalledWith(false);
    });

    it('follows state kept by the parent', async () => {
      const user = userEvent.setup();
      function Filter() {
        const [on, setOn] = useState(true);
        return (
          <Chip selected={on} onSelectedChange={setOn}>
            Design
          </Chip>
        );
      }
      render(<Filter />);
      const chip = screen.getByRole('button');
      expect(chip).toHaveAttribute('aria-pressed', 'true');
      await user.click(chip);
      expect(chip).toHaveAttribute('aria-pressed', 'false');
    });
  });

  it('calls onClick, which can veto the toggle with preventDefault', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn((event: MouseEvent) => event.preventDefault());
    const onSelectedChange = vi.fn();
    render(
      <Chip onClick={onClick} onSelectedChange={onSelectedChange}>
        Design
      </Chip>,
    );
    await user.click(screen.getByRole('button'));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(onSelectedChange).not.toHaveBeenCalled();
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false');
  });

  it('is focusable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Chip>Design</Chip>);
    await user.tab();
    expect(screen.getByRole('button')).toHaveFocus();
  });

  it('does not toggle or take focus when disabled', async () => {
    const user = userEvent.setup();
    const onSelectedChange = vi.fn();
    render(
      <Chip disabled onSelectedChange={onSelectedChange}>
        Design
      </Chip>,
    );
    const chip = screen.getByRole('button');
    await user.click(chip);
    await user.tab();
    expect(onSelectedChange).not.toHaveBeenCalled();
    expect(chip).toBeDisabled();
    expect(chip).toHaveAttribute('data-disabled');
    expect(chip).toHaveAttribute('aria-pressed', 'false');
    expect(chip).not.toHaveFocus();
  });

  it('exposes the drag visual without changing behaviour', async () => {
    const user = userEvent.setup();
    const { rerender } = render(<Chip>Design</Chip>);
    const chip = screen.getByRole('button');
    expect(chip).not.toHaveAttribute('data-dragging');
    rerender(<Chip dragging>Design</Chip>);
    expect(chip).toHaveAttribute('data-dragging');
    expect(chip).not.toHaveAttribute('draggable');
    await user.click(chip);
    expect(chip).toHaveAttribute('aria-pressed', 'true');
  });

  it('forwards ref, className, style and native attributes', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Chip ref={ref} className="custom" style={{ order: 2 }} type="submit" name="filter" value="design">
        Design
      </Chip>,
    );
    expect(ref.current).toBe(screen.getByRole('button'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveStyle({ order: '2' });
    expect(ref.current).toHaveAttribute('type', 'submit');
    expect(ref.current).toHaveAttribute('name', 'filter');
    expect(ref.current).toHaveAttribute('value', 'design');
  });

  describe('removable', () => {
    it('renders the toggle and the remove button as siblings', () => {
      render(<Chip onRemove={() => {}}>Design</Chip>);
      const toggle = screen.getByRole('button', { name: 'Design' });
      const remove = screen.getByRole('button', { name: 'Remove Design' });
      expect(screen.getAllByRole('button')).toHaveLength(2);
      expect(toggle).not.toContainElement(remove);
      expect(toggle).toHaveAttribute('aria-pressed', 'false');
      expect(remove).not.toHaveAttribute('aria-pressed');
      expect(remove).toHaveAttribute('type', 'button');
      expect(toggle.parentElement?.tagName).toBe('SPAN');
      expect(toggle.parentElement).toContainElement(remove);
    });

    it('names the remove button with removeLabel and the chip name', () => {
      render(
        <Chip onRemove={() => {}} removeLabel="Rimuovi" secondaryText="12">
          Design
        </Chip>,
      );
      expect(screen.getByRole('button', { name: 'Rimuovi Design 12' })).toBeInTheDocument();
    });

    it('uses aria-label of an icon-only chip in the name of the remove button', () => {
      render(<Chip onRemove={() => {}} leftIcon={<IconPlus />} aria-label="Favourites" />);
      expect(screen.getByRole('button', { name: 'Favourites' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Remove Favourites' })).toBeInTheDocument();
    });

    it('calls onRemove on click without toggling', async () => {
      const user = userEvent.setup();
      const onRemove = vi.fn();
      const onSelectedChange = vi.fn();
      render(
        <Chip onRemove={onRemove} onSelectedChange={onSelectedChange}>
          Design
        </Chip>,
      );
      await user.click(screen.getByRole('button', { name: 'Remove Design' }));
      expect(onRemove).toHaveBeenCalledTimes(1);
      expect(onSelectedChange).not.toHaveBeenCalled();
      expect(screen.getByRole('button', { name: 'Design' })).toHaveAttribute('aria-pressed', 'false');
    });

    it('still toggles from the toggle button', async () => {
      const user = userEvent.setup();
      const onRemove = vi.fn();
      render(<Chip onRemove={onRemove}>Design</Chip>);
      const toggle = screen.getByRole('button', { name: 'Design' });
      await user.click(toggle);
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
      expect(toggle.parentElement).toHaveAttribute('data-selected');
      expect(onRemove).not.toHaveBeenCalled();
    });

    it('reaches both buttons with the keyboard, toggle first', async () => {
      const user = userEvent.setup();
      const onRemove = vi.fn();
      render(<Chip onRemove={onRemove}>Design</Chip>);
      const toggle = screen.getByRole('button', { name: 'Design' });
      const remove = screen.getByRole('button', { name: 'Remove Design' });

      await user.tab();
      expect(toggle).toHaveFocus();
      await user.keyboard(' ');
      expect(toggle).toHaveAttribute('aria-pressed', 'true');

      await user.tab();
      expect(remove).toHaveFocus();
      await user.keyboard('{Enter}');
      await user.keyboard(' ');
      expect(onRemove).toHaveBeenCalledTimes(2);
      expect(toggle).toHaveAttribute('aria-pressed', 'true');
    });

    it('disables both buttons when disabled', async () => {
      const user = userEvent.setup();
      const onRemove = vi.fn();
      render(
        <Chip disabled onRemove={onRemove}>
          Design
        </Chip>,
      );
      const toggle = screen.getByRole('button', { name: 'Design' });
      const remove = screen.getByRole('button', { name: 'Remove Design' });
      await user.click(remove);
      await user.tab();
      expect(onRemove).not.toHaveBeenCalled();
      expect(toggle).toBeDisabled();
      expect(remove).toBeDisabled();
      expect(toggle.parentElement).toHaveAttribute('data-disabled');
      expect(document.body).toHaveFocus();
    });

    it('keeps the right icon next to the remove button', () => {
      render(
        <Chip onRemove={() => {}} rightIcon={<IconPlus data-testid="right" />}>
          Design
        </Chip>,
      );
      const remove = screen.getByRole('button', { name: 'Remove Design' });
      expect(remove.parentElement).toContainElement(screen.getByTestId('right'));
      expect(remove).not.toContainElement(screen.getByTestId('right'));
    });

    it('sends className, style and state to the wrapper, ref and attributes to the toggle', () => {
      const ref = createRef<HTMLButtonElement>();
      render(
        <Chip
          ref={ref}
          onRemove={() => {}}
          className="custom"
          style={{ order: 2 }}
          size="sm"
          defaultSelected
          dragging
          id="design-chip"
          name="filter"
        >
          Design
        </Chip>,
      );
      const toggle = screen.getByRole('button', { name: 'Design' });
      const wrapper = toggle.parentElement;
      expect(ref.current).toBe(toggle);
      expect(toggle).toHaveAttribute('id', 'design-chip');
      expect(toggle).toHaveAttribute('name', 'filter');
      expect(toggle).not.toHaveClass('root');
      expect(wrapper).toHaveClass('root', 'sm', 'custom');
      expect(wrapper).toHaveStyle({ order: '2' });
      expect(wrapper).toHaveAttribute('data-selected');
      expect(wrapper).toHaveAttribute('data-dragging');
      // A custom id keeps the remove button's name wired to the toggle.
      expect(screen.getByRole('button', { name: 'Remove Design' })).toBeInTheDocument();
    });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Chip>Default</Chip>
        <Chip defaultSelected leftIcon={<IconPlus />} secondaryText="3">
          Selected
        </Chip>
        <Chip disabled>Disabled</Chip>
        <Chip avatar={avatar}>Ada Lovelace</Chip>
        <Chip aria-label="Favourites" leftIcon={<IconPlus />} />
        <Chip onRemove={() => {}}>Removable</Chip>
        <Chip onRemove={() => {}} defaultSelected avatar={avatar}>
          Grace Hopper
        </Chip>
        <Chip onRemove={() => {}} disabled>
          Locked
        </Chip>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
