import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Radio, radioSizes } from './Radio';
import { RadioGroup, type RadioGroupProps } from './RadioGroup';

function Plans(props: RadioGroupProps) {
  return (
    <RadioGroup aria-label="Plan" {...props}>
      <Radio value="monthly" aria-label="Monthly" />
      <Radio value="yearly" aria-label="Yearly" />
      <Radio value="lifetime" aria-label="Lifetime" />
    </RadioGroup>
  );
}

const radio = (name: string) => screen.getByRole('radio', { name });

describe('RadioGroup', () => {
  it('renders a radiogroup around its radios', () => {
    render(<Plans />);
    const group = screen.getByRole('radiogroup', { name: 'Plan' });
    expect(group.tagName).toBe('DIV');
    expect(screen.getAllByRole('radio')).toHaveLength(3);
    for (const item of screen.getAllByRole('radio')) expect(group).toContainElement(item);
  });

  it('gives every radio the same name, generated when none is passed', () => {
    const { unmount } = render(<Plans />);
    const names = screen.getAllByRole('radio').map((item) => item.getAttribute('name'));
    expect(names[0]).toBeTruthy();
    expect(new Set(names).size).toBe(1);
    unmount();

    render(<Plans name="plan" />);
    for (const item of screen.getAllByRole('radio')) expect(item).toHaveAttribute('name', 'plan');
  });

  it('keeps two unnamed groups independent', async () => {
    const user = userEvent.setup();
    render(
      <>
        <RadioGroup aria-label="First" defaultValue="a">
          <Radio value="a" aria-label="First A" />
          <Radio value="b" aria-label="First B" />
        </RadioGroup>
        <RadioGroup aria-label="Second" defaultValue="a">
          <Radio value="a" aria-label="Second A" />
          <Radio value="b" aria-label="Second B" />
        </RadioGroup>
      </>,
    );
    await user.click(radio('Second B'));
    expect(radio('First A')).toBeChecked();
    expect(radio('Second B')).toBeChecked();
    expect(radio('Second A')).not.toBeChecked();
  });

  it('selects nothing by default and defaultValue when uncontrolled', () => {
    const { unmount } = render(<Plans />);
    for (const item of screen.getAllByRole('radio')) expect(item).not.toBeChecked();
    unmount();

    render(<Plans defaultValue="yearly" />);
    expect(radio('Yearly')).toBeChecked();
    expect(radio('Monthly')).not.toBeChecked();
  });

  it('selects on click when uncontrolled and reports the value', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Plans defaultValue="monthly" onValueChange={onValueChange} />);
    await user.click(radio('Lifetime'));
    expect(radio('Lifetime')).toBeChecked();
    expect(radio('Monthly')).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith('lifetime');

    await user.click(radio('Lifetime'));
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it('follows the value prop when controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    const { rerender } = render(<Plans value="monthly" onValueChange={onValueChange} />);
    await user.click(radio('Yearly'));
    expect(onValueChange).toHaveBeenCalledWith('yearly');
    expect(radio('Monthly')).toBeChecked();
    expect(radio('Yearly')).not.toBeChecked();

    rerender(<Plans value="yearly" onValueChange={onValueChange} />);
    expect(radio('Yearly')).toBeChecked();
    expect(radio('Monthly')).not.toBeChecked();

    rerender(<Plans value={null} onValueChange={onValueChange} />);
    for (const item of screen.getAllByRole('radio')) expect(item).not.toBeChecked();
  });

  it('works as a controlled component with state', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState<string | null>(null);
      return <Plans value={value} onValueChange={setValue} />;
    }
    render(<Controlled />);
    await user.click(radio('Yearly'));
    expect(radio('Yearly')).toBeChecked();
    await user.click(radio('Monthly'));
    expect(radio('Monthly')).toBeChecked();
    expect(radio('Yearly')).not.toBeChecked();
  });

  it('still calls a radio’s own onChange', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <RadioGroup aria-label="Plan" onValueChange={onValueChange}>
        <Radio value="monthly" aria-label="Monthly" onChange={onChange} />
      </RadioGroup>,
    );
    await user.click(radio('Monthly'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith('monthly');
  });

  describe('keyboard', () => {
    it('is one tab stop, on the selected radio', async () => {
      const user = userEvent.setup();
      render(
        <>
          <button type="button">Before</button>
          <Plans defaultValue="yearly" />
          <button type="button">After</button>
        </>,
      );
      await user.tab();
      expect(screen.getByRole('button', { name: 'Before' })).toHaveFocus();
      await user.tab();
      expect(radio('Yearly')).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
      await user.tab({ shift: true });
      expect(radio('Yearly')).toHaveFocus();
    });

    it('moves and selects with the arrow keys, wrapping around', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Plans defaultValue="monthly" onValueChange={onValueChange} />);
      await user.tab();
      expect(radio('Monthly')).toHaveFocus();

      await user.keyboard('{ArrowDown}');
      expect(radio('Yearly')).toHaveFocus();
      expect(radio('Yearly')).toBeChecked();
      expect(onValueChange).toHaveBeenLastCalledWith('yearly');

      await user.keyboard('{ArrowRight}');
      expect(radio('Lifetime')).toBeChecked();

      await user.keyboard('{ArrowDown}');
      expect(radio('Monthly')).toHaveFocus();
      expect(radio('Monthly')).toBeChecked();

      await user.keyboard('{ArrowUp}');
      expect(radio('Lifetime')).toBeChecked();

      await user.keyboard('{ArrowLeft}');
      expect(radio('Yearly')).toBeChecked();
      expect(onValueChange).toHaveBeenLastCalledWith('yearly');
      expect(onValueChange).toHaveBeenCalledTimes(5);
    });

    it('skips disabled radios with the arrow keys', async () => {
      const user = userEvent.setup();
      render(
        <RadioGroup aria-label="Plan" defaultValue="monthly">
          <Radio value="monthly" aria-label="Monthly" />
          <Radio value="yearly" aria-label="Yearly" disabled />
          <Radio value="lifetime" aria-label="Lifetime" />
        </RadioGroup>,
      );
      await user.tab();
      await user.keyboard('{ArrowDown}');
      expect(radio('Lifetime')).toHaveFocus();
      expect(radio('Lifetime')).toBeChecked();
      expect(radio('Yearly')).not.toBeChecked();
    });

    it('selects the focused radio with Space', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Plans onValueChange={onValueChange} />);
      await user.tab();
      await user.keyboard(' ');
      expect(document.activeElement).toBeChecked();
      expect(onValueChange).toHaveBeenCalledTimes(1);
    });
  });

  describe('disabled', () => {
    it('disables every radio', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Plans disabled onValueChange={onValueChange} />);
      for (const item of screen.getAllByRole('radio')) expect(item).toBeDisabled();
      await user.click(radio('Yearly'));
      await user.tab();
      expect(radio('Yearly')).not.toBeChecked();
      expect(onValueChange).not.toHaveBeenCalled();
      expect(document.body).toHaveFocus();
    });

    it('lets a single radio be disabled', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <RadioGroup aria-label="Plan" onValueChange={onValueChange}>
          <Radio value="monthly" aria-label="Monthly" />
          <Radio value="yearly" aria-label="Yearly" disabled />
        </RadioGroup>,
      );
      expect(radio('Monthly')).toBeEnabled();
      expect(radio('Yearly')).toBeDisabled();
      await user.click(radio('Yearly'));
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  describe('size', () => {
    it.each(radioSizes)('passes the %s size down to its radios', (size) => {
      render(<Plans size={size} />);
      for (const item of screen.getAllByRole('radio')) expect(item.parentElement).toHaveClass(size);
    });

    it('lets a radio set its own size', () => {
      render(
        <RadioGroup aria-label="Plan" size="sm">
          <Radio value="monthly" aria-label="Monthly" />
          <Radio value="yearly" aria-label="Yearly" size="md" />
        </RadioGroup>,
      );
      expect(radio('Monthly').parentElement).toHaveClass('sm');
      expect(radio('Yearly').parentElement).toHaveClass('md');
    });
  });

  describe('in a form', () => {
    it('submits the selected value under its name', async () => {
      const user = userEvent.setup();
      render(
        <form data-testid="form">
          <Plans name="plan" defaultValue="monthly" />
        </form>,
      );
      const form = screen.getByTestId<HTMLFormElement>('form');
      expect([...new FormData(form).entries()]).toEqual([['plan', 'monthly']]);
      await user.click(radio('Lifetime'));
      expect([...new FormData(form).entries()]).toEqual([['plan', 'lifetime']]);
    });

    it('goes back to defaultValue on reset', async () => {
      const user = userEvent.setup();
      render(
        <form>
          <Plans name="plan" defaultValue="monthly" />
          <button type="reset">Reset</button>
        </form>,
      );
      await user.click(radio('Yearly'));
      expect(radio('Yearly')).toBeChecked();
      await user.click(screen.getByRole('button', { name: 'Reset' }));
      expect(radio('Monthly')).toBeChecked();
      expect(radio('Yearly')).not.toBeChecked();
    });

    it('is invalid while required and nothing is selected', async () => {
      const user = userEvent.setup();
      render(
        <form data-testid="form">
          <Plans name="plan" required />
        </form>,
      );
      const form = screen.getByTestId<HTMLFormElement>('form');
      expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-required', 'true');
      for (const item of screen.getAllByRole('radio')) expect(item).toBeRequired();
      expect(form.checkValidity()).toBe(false);
      await user.click(radio('Yearly'));
      expect(form.checkValidity()).toBe(true);
    });

    it('submits nothing when disabled', () => {
      render(
        <form data-testid="form">
          <Plans name="plan" defaultValue="monthly" disabled />
        </form>,
      );
      expect([...new FormData(screen.getByTestId<HTMLFormElement>('form')).entries()]).toEqual([]);
    });
  });

  it('forwards ref, className and native attributes to the group element', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <>
        <span id="plan-label">Plan</span>
        <span id="plan-hint">Billed in euro</span>
        <RadioGroup
          ref={ref}
          className="custom"
          id="plan"
          data-testid="group"
          aria-labelledby="plan-label"
          aria-describedby="plan-hint"
        >
          <Radio value="monthly" aria-label="Monthly" />
        </RadioGroup>
      </>,
    );
    const group = screen.getByRole('radiogroup', { name: 'Plan', description: 'Billed in euro' });
    expect(ref.current).toBe(group);
    expect(group).toHaveClass('custom');
    expect(group).toHaveAttribute('id', 'plan');
    expect(group).toHaveAttribute('data-testid', 'group');
    expect(group).not.toHaveAttribute('aria-required');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Plans defaultValue="yearly" />
        <Plans disabled defaultValue="monthly" aria-label="Disabled plan" />
        <span id="billing">Billing</span>
        <RadioGroup aria-labelledby="billing" required name="billing">
          <label>
            <Radio value="card" /> Card
          </label>
          <label>
            <Radio value="invoice" /> Invoice
          </label>
        </RadioGroup>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
