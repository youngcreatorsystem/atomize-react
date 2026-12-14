import { createRef, useState, type ComponentProps } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Switcher, SwitcherItem, switcherActiveVariants, switcherSizes, switcherVariants } from './Switcher';

/** jsdom has no ResizeObserver; Radix measures the radio to size its hidden form input. */
class ResizeObserverStub implements ResizeObserver {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
});

/**
 * Presses an arrow key the way a person does: the selection follows focus
 * while the key is still down, so the release comes in a second step.
 */
async function press(user: ReturnType<typeof userEvent.setup>, key: 'ArrowLeft' | 'ArrowRight') {
  await user.keyboard(`{${key}>}`);
  await user.keyboard(`{/${key}}`);
}

const camel = (value: string) => value.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());

/** Takes everything `Switcher` does, `ref` included. */
function Periods(props: ComponentProps<typeof Switcher>) {
  return (
    <Switcher aria-label="Period" {...props}>
      <Switcher.Item value="day">Day</Switcher.Item>
      <Switcher.Item value="week">Week</Switcher.Item>
      <Switcher.Item value="month">Month</Switcher.Item>
    </Switcher>
  );
}

describe('Switcher', () => {
  it('renders a radio group with one radio per item', () => {
    render(<Periods defaultValue="day" />);
    expect(screen.getByRole('radiogroup', { name: 'Period' })).toBeInTheDocument();
    const radios = screen.getAllByRole('radio');
    expect(radios).toHaveLength(3);
    expect(radios[0]!.tagName).toBe('BUTTON');
    expect(radios[0]).toHaveAttribute('type', 'button');
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Week' })).not.toBeChecked();
  });

  it('applies defaults: default track, md, the active look Figma pairs with it', () => {
    render(<Periods />);
    expect(screen.getByRole('radiogroup')).toHaveClass('root', 'default', 'md', 'active');
    expect(screen.getByRole('radio', { name: 'Day' })).toHaveClass('item');
  });

  it.each(switcherVariants)('renders the %s track', (variant) => {
    render(<Periods variant={variant} />);
    expect(screen.getByRole('radiogroup')).toHaveClass(variant);
  });

  it('pairs the secondary track with the active-primary-light look', () => {
    render(<Periods variant="secondary" />);
    expect(screen.getByRole('radiogroup')).toHaveClass('activePrimaryLight');
    expect(screen.getByRole('radiogroup')).not.toHaveClass('active');
  });

  it.each(switcherSizes)('renders the %s size', (size) => {
    render(<Periods size={size} />);
    expect(screen.getByRole('radiogroup')).toHaveClass(size);
  });

  it.each(switcherActiveVariants)('renders the %s selected look', (activeVariant) => {
    render(<Periods variant="secondary" activeVariant={activeVariant} />);
    const group = screen.getByRole('radiogroup');
    expect(group).toHaveClass(camel(activeVariant));
    for (const other of switcherActiveVariants.filter((v) => v !== activeVariant)) {
      expect(group).not.toHaveClass(camel(other));
    }
  });

  it('renders secondary text, icons and image in an item', () => {
    render(
      <Switcher aria-label="Inbox" defaultValue="all">
        <Switcher.Item
          value="all"
          secondaryText="12"
          leftIcon={<IconPlus data-testid="left" />}
          rightIcon={<IconPlus data-testid="right" />}
          imageSrc="/avatar.png"
        >
          All
        </Switcher.Item>
      </Switcher>,
    );
    const item = screen.getByRole('radio', { name: 'All 12' });
    expect(item).toContainElement(screen.getByTestId('left'));
    expect(item).toContainElement(screen.getByTestId('right'));
    expect(screen.getByTestId('left')).toHaveAttribute('aria-hidden', 'true');
    expect(item.querySelector('img')).toHaveAttribute('src', '/avatar.png');
    expect(item.querySelector('img')).toHaveAttribute('alt', '');
  });

  it('names an icon-only item with aria-label', () => {
    render(
      <Switcher aria-label="View" defaultValue="grid">
        <Switcher.Item value="grid" aria-label="Grid" leftIcon={<IconPlus />} />
      </Switcher>,
    );
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeChecked();
  });

  it('exposes the item as a static member and as a named export', () => {
    expect(Switcher.Item).toBe(SwitcherItem);
  });

  it('selects on click when uncontrolled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Periods defaultValue="day" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('radio', { name: 'Month' }));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('month');
    expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Day' })).not.toBeChecked();
  });

  it('keeps an item selected when it is clicked again', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Periods defaultValue="day" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('radio', { name: 'Day' }));
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('follows the value prop when controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(<Periods value="day" onValueChange={onValueChange} />);
    await user.click(screen.getByRole('radio', { name: 'Week' }));
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('week');
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
    rerender(<Periods value="week" onValueChange={onValueChange} />);
    expect(screen.getByRole('radio', { name: 'Week' })).toBeChecked();
  });

  it('works as a controlled component with state', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState('day');
      return <Periods value={value} onValueChange={setValue} />;
    }
    render(<Controlled />);
    await user.click(screen.getByRole('radio', { name: 'Month' }));
    expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
  });

  it('takes one tab stop and moves the selection with the arrow keys', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <>
        <Periods defaultValue="week" onValueChange={onValueChange} />
        <button type="button">After</button>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Week' })).toHaveFocus();
    await press(user, 'ArrowRight');
    expect(screen.getByRole('radio', { name: 'Month' })).toHaveFocus();
    expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
    // Wraps from the last item to the first.
    await press(user, 'ArrowRight');
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
    await press(user, 'ArrowLeft');
    expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
    expect(onValueChange.mock.calls.map(([value]) => value as string)).toEqual(['month', 'day', 'month']);
    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('selects the focused item with Space', async () => {
    const user = userEvent.setup();
    render(<Periods />);
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Day' })).toHaveFocus();
    expect(screen.getByRole('radio', { name: 'Day' })).not.toBeChecked();
    await user.keyboard(' ');
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
  });

  it('does nothing when disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Periods defaultValue="day" disabled onValueChange={onValueChange} />);
    for (const radio of screen.getAllByRole('radio')) expect(radio).toBeDisabled();
    await user.click(screen.getByRole('radio', { name: 'Week' }));
    await user.tab();
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Day' })).not.toHaveFocus();
  });

  describe('with a disabled item', () => {
    function WithDisabled({ onValueChange }: { onValueChange?: (value: string) => void }) {
      return (
        <Switcher aria-label="Period" defaultValue="day" onValueChange={onValueChange}>
          <Switcher.Item value="day">Day</Switcher.Item>
          <Switcher.Item value="week" disabled>
            Week
          </Switcher.Item>
          <Switcher.Item value="month">Month</Switcher.Item>
        </Switcher>
      );
    }

    it('does not select it on click', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<WithDisabled onValueChange={onValueChange} />);
      expect(screen.getByRole('radio', { name: 'Week' })).toBeDisabled();
      await user.click(screen.getByRole('radio', { name: 'Week' }));
      expect(onValueChange).not.toHaveBeenCalled();
      expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
    });

    it('skips it with the arrow keys', async () => {
      const user = userEvent.setup();
      render(<WithDisabled />);
      await user.tab();
      await press(user, 'ArrowRight');
      expect(screen.getByRole('radio', { name: 'Month' })).toHaveFocus();
      expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
    });
  });

  it('forwards ref, className and native attributes to the group', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Periods ref={ref} className="custom" data-testid="switcher" id="period" />);
    const group = screen.getByRole('radiogroup');
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('custom', 'root');
    expect(group).toHaveAttribute('data-testid', 'switcher');
    expect(group).toHaveAttribute('id', 'period');
  });

  it('forwards ref, className and native attributes to an item', async () => {
    const user = userEvent.setup();
    const ref = createRef<HTMLButtonElement>();
    const onClick = vi.fn();
    render(
      <Switcher aria-label="Period">
        <Switcher.Item ref={ref} value="day" className="custom" data-testid="day" onClick={onClick}>
          Day
        </Switcher.Item>
      </Switcher>,
    );
    const item = screen.getByRole('radio', { name: 'Day' });
    expect(ref.current).toBe(item);
    expect(item).toHaveClass('custom', 'item');
    expect(item).toHaveAttribute('data-testid', 'day');
    await user.click(item);
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  describe('in a form', () => {
    it('submits name and the selected value', async () => {
      const user = userEvent.setup();
      render(
        <form data-testid="form">
          <Periods name="period" defaultValue="day" />
        </form>,
      );
      const form = screen.getByTestId<HTMLFormElement>('form');
      expect([...new FormData(form).entries()]).toEqual([['period', 'day']]);
      await user.click(screen.getByRole('radio', { name: 'Month' }));
      expect([...new FormData(form).entries()]).toEqual([['period', 'month']]);
    });

    it('submits nothing without a name', () => {
      render(
        <form data-testid="form">
          <Periods defaultValue="day" />
        </form>,
      );
      expect([...new FormData(screen.getByTestId<HTMLFormElement>('form')).entries()]).toEqual([]);
    });

    it('goes back to its initial value on reset', async () => {
      const user = userEvent.setup();
      render(
        <form>
          <Periods name="period" defaultValue="day" />
          <button type="reset">Reset</button>
        </form>,
      );
      await user.click(screen.getByRole('radio', { name: 'Month' }));
      expect(screen.getByRole('radio', { name: 'Month' })).toBeChecked();
      await user.click(screen.getByRole('button', { name: 'Reset' }));
      expect(screen.getByRole('radio', { name: 'Day' })).toBeChecked();
      expect(screen.getByRole('radio', { name: 'Month' })).not.toBeChecked();
    });

    it('is invalid while required and empty', async () => {
      const user = userEvent.setup();
      render(
        <form data-testid="form">
          <Periods name="period" required />
        </form>,
      );
      const form = screen.getByTestId<HTMLFormElement>('form');
      expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-required', 'true');
      expect(form.checkValidity()).toBe(false);
      await user.click(screen.getByRole('radio', { name: 'Week' }));
      expect(form.checkValidity()).toBe(true);
    });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Periods defaultValue="day" />
        <Periods variant="secondary" defaultValue="week" disabled />
        <Switcher aria-label="View" defaultValue="grid" activeVariant="active-primary">
          <Switcher.Item value="grid" aria-label="Grid" leftIcon={<IconPlus />} />
          <Switcher.Item value="list" secondaryText="8" rightIcon={<IconPlus />}>
            List
          </Switcher.Item>
        </Switcher>
        <form>
          <Periods name="period" defaultValue="month" required />
        </form>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
