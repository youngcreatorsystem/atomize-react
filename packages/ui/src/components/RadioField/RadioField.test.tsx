import { createRef, useState, type FormEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { RadioGroup, type RadioGroupProps } from '../Radio';
import { RadioField, radioFieldDirections, radioFieldSizes } from './RadioField';

const radio = (name = 'Monthly') => screen.getByRole('radio', { name });
const row = (name?: string) => radio(name).closest('label') as HTMLLabelElement;

function Plans(props: RadioGroupProps) {
  return (
    <RadioGroup aria-label="Plan" {...props}>
      <RadioField value="monthly" label="Monthly" description="Billed every month." />
      <RadioField value="yearly" label="Yearly" description="Two months free." />
      <RadioField value="lifetime" label="Lifetime" />
    </RadioGroup>
  );
}

describe('RadioField', () => {
  it('renders a native radio named by its label, inside a <label>', () => {
    render(<RadioField label="Monthly" />);
    expect(radio().tagName).toBe('INPUT');
    expect(radio()).toHaveAttribute('type', 'radio');
    expect(row().tagName).toBe('LABEL');
    expect(row()).toHaveAttribute('for', radio().id);
  });

  it('applies defaults: md, control on the left', () => {
    render(<RadioField label="Monthly" />);
    expect(row()).toHaveClass('root', 'md');
    expect(row()).not.toHaveClass('right');
    // The Radio atom gets the same size.
    expect(radio().parentElement).toHaveClass('md');
  });

  it.each(radioFieldSizes)('renders the %s size on the row and on the circle', (size) => {
    render(<RadioField label="Monthly" size={size} />);
    expect(row()).toHaveClass(size);
    expect(radio().parentElement).toHaveClass(size);
  });

  it.each(radioFieldDirections)('renders the %s direction', (direction) => {
    render(<RadioField label="Monthly" direction={direction} />);
    if (direction === 'right') expect(row()).toHaveClass('right');
    else expect(row()).not.toHaveClass('right');
    // The control always comes first in the DOM, whatever the side it is painted on.
    expect(row().firstElementChild).toContainElement(radio());
  });

  it('uses the description as the accessible description, not as part of the name', () => {
    render(<RadioField label="Monthly" description="Billed every month." />);
    expect(radio()).toHaveAccessibleName('Monthly');
    expect(radio()).toHaveAccessibleDescription('Billed every month.');
  });

  it('renders no description element and no aria-describedby without a description', () => {
    render(<RadioField label="Monthly" />);
    expect(radio()).not.toHaveAttribute('aria-describedby');
    expect(row().querySelector('.description')).toBeNull();
  });

  it('keeps an aria-describedby of the caller before its own description', () => {
    render(
      <>
        <RadioField label="Monthly" description="Billed every month." aria-describedby="extra" />
        <p id="extra">Cancel at any time.</p>
      </>,
    );
    expect(radio()).toHaveAccessibleDescription('Cancel at any time. Billed every month.');
  });

  it('selects on a press of the circle, the label or the description', async () => {
    const user = userEvent.setup();
    render(
      <>
        <RadioField name="plan" value="monthly" label="Monthly" description="Billed every month." />
        <RadioField name="plan" value="yearly" label="Yearly" description="Two months free." />
        <RadioField name="plan" value="lifetime" label="Lifetime" />
      </>,
    );
    await user.click(screen.getByText('Monthly'));
    expect(radio('Monthly')).toBeChecked();
    await user.click(screen.getByText('Two months free.'));
    expect(radio('Yearly')).toBeChecked();
    expect(radio('Monthly')).not.toBeChecked();
    await user.click(radio('Lifetime'));
    expect(radio('Lifetime')).toBeChecked();
  });

  it('works on its own, controlled and uncontrolled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(<RadioField label="Monthly" defaultChecked />);
    expect(radio()).toBeChecked();
    rerender(<RadioField key="controlled" label="Monthly" checked={false} onChange={onChange} />);
    expect(radio()).not.toBeChecked();
    await user.click(screen.getByText('Monthly'));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(radio()).not.toBeChecked();
  });

  it('does nothing when disabled, and marks the row', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<RadioField label="Monthly" disabled onChange={onChange} />);
    await user.click(screen.getByText('Monthly'));
    await user.tab();
    expect(onChange).not.toHaveBeenCalled();
    expect(radio()).toBeDisabled();
    expect(radio()).not.toHaveFocus();
    expect(row()).toHaveAttribute('data-disabled');
  });

  it('forwards the ref and native attributes to the input, className and style to the row', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <RadioField
        ref={ref}
        label="Monthly"
        id="monthly"
        name="plan"
        value="monthly"
        data-testid="control"
        className="custom"
        style={{ marginTop: 4 }}
      />,
    );
    expect(ref.current).toBe(radio());
    expect(ref.current).toHaveAttribute('id', 'monthly');
    expect(ref.current).toHaveAttribute('name', 'plan');
    expect(ref.current).toHaveAttribute('value', 'monthly');
    expect(ref.current).toHaveAttribute('data-testid', 'control');
    expect(row()).toHaveClass('root', 'custom');
    expect(row()).toHaveStyle({ marginTop: '4px' });
    expect(row()).toHaveAttribute('for', 'monthly');
  });

  describe('inside a RadioGroup', () => {
    it('takes name, value and selection from the group', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Plans name="plan" defaultValue="yearly" onValueChange={onValueChange} />);
      for (const item of screen.getAllByRole('radio')) expect(item).toHaveAttribute('name', 'plan');
      expect(radio('Yearly')).toBeChecked();

      await user.click(screen.getByText('Lifetime'));
      expect(radio('Lifetime')).toBeChecked();
      expect(radio('Yearly')).not.toBeChecked();
      expect(onValueChange).toHaveBeenLastCalledWith('lifetime');
    });

    it('is one tab stop where the arrow keys move the selection', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <>
          <Plans defaultValue="monthly" onValueChange={onValueChange} />
          <button type="button">After</button>
        </>,
      );
      await user.tab();
      expect(radio('Monthly')).toHaveFocus();
      await user.keyboard('{ArrowDown}');
      expect(radio('Yearly')).toHaveFocus();
      expect(radio('Yearly')).toBeChecked();
      await user.keyboard('{ArrowRight}');
      expect(radio('Lifetime')).toBeChecked();
      await user.keyboard('{ArrowUp}');
      expect(radio('Yearly')).toBeChecked();
      expect(onValueChange.mock.calls).toEqual([['yearly'], ['lifetime'], ['yearly']]);
      await user.tab();
      expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
    });

    it('works with a controlled group', async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [plan, setPlan] = useState<string | null>(null);
        return (
          <>
            <Plans value={plan} onValueChange={setPlan} />
            <output>{plan ?? 'none'}</output>
          </>
        );
      }
      render(<Controlled />);
      expect(screen.getByRole('status')).toHaveTextContent('none');
      await user.click(screen.getByText('Two months free.'));
      expect(radio('Yearly')).toBeChecked();
      expect(screen.getByRole('status')).toHaveTextContent('yearly');
    });

    it('follows the size of the group unless it sets its own', () => {
      render(
        <RadioGroup aria-label="Plan" size="sm">
          <RadioField value="monthly" label="Monthly" />
          <RadioField value="yearly" label="Yearly" size="md" />
        </RadioGroup>,
      );
      expect(row('Monthly')).toHaveClass('sm');
      expect(radio('Monthly').parentElement).toHaveClass('sm');
      expect(row('Yearly')).toHaveClass('md');
      expect(radio('Yearly').parentElement).toHaveClass('md');
    });

    it('is disabled, and marked, by a disabled group', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Plans disabled onValueChange={onValueChange} />);
      await user.click(screen.getByText('Monthly'));
      expect(onValueChange).not.toHaveBeenCalled();
      for (const item of screen.getAllByRole('radio')) {
        expect(item).toBeDisabled();
        expect(item.closest('label')).toHaveAttribute('data-disabled');
      }
    });

    it('can disable a single option', async () => {
      const user = userEvent.setup();
      render(
        <RadioGroup aria-label="Plan" defaultValue="monthly">
          <RadioField value="monthly" label="Monthly" />
          <RadioField value="yearly" label="Yearly" disabled />
        </RadioGroup>,
      );
      await user.click(screen.getByText('Yearly'));
      expect(radio('Monthly')).toBeChecked();
      expect(row('Yearly')).toHaveAttribute('data-disabled');
      expect(row('Monthly')).not.toHaveAttribute('data-disabled');
    });

    it('submits the selected value, validates required and resets with the form', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        return [...new FormData(event.currentTarget).entries()];
      });
      render(
        <form onSubmit={onSubmit}>
          <Plans name="plan" required />
          <button type="submit">Send</button>
          <button type="reset">Reset</button>
        </form>,
      );
      expect(radio('Monthly')).toBeRequired();
      expect(radio('Monthly')).toBeInvalid();

      await user.click(screen.getByText('Yearly'));
      await user.click(screen.getByRole('button', { name: 'Send' }));
      expect(onSubmit).toHaveReturnedWith([['plan', 'yearly']]);

      await user.click(screen.getByRole('button', { name: 'Reset' }));
      expect(radio('Yearly')).not.toBeChecked();
    });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Plans defaultValue="yearly" />
        <RadioGroup aria-label="Billing, small" size="sm" disabled>
          <RadioField value="card" label="Card" direction="right" />
          <RadioField value="invoice" label="Invoice" description="Net 30." direction="right" />
        </RadioGroup>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
