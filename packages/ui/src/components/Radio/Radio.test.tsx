import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Radio, radioSizes } from './Radio';

describe('Radio', () => {
  it('renders a native radio, unselected by default', () => {
    render(<Radio aria-label="Monthly" value="monthly" />);
    const radio = screen.getByRole('radio', { name: 'Monthly' });
    expect(radio.tagName).toBe('INPUT');
    expect(radio).toHaveAttribute('type', 'radio');
    expect(radio).toHaveAttribute('value', 'monthly');
    expect(radio).not.toBeChecked();
  });

  it('applies defaults: md', () => {
    const { container } = render(<Radio aria-label="Monthly" />);
    expect(container.firstElementChild).toHaveClass('root', 'md');
  });

  it.each(radioSizes)('renders the %s size', (size) => {
    const { container } = render(<Radio size={size} aria-label="Monthly" />);
    expect(container.firstElementChild).toHaveClass(size);
  });

  it('keeps the drawn circle out of the accessibility tree', () => {
    const { container } = render(<Radio aria-label="Monthly" />);
    expect(container.querySelector('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.getAllByRole('radio')).toHaveLength(1);
  });

  it('is selected on click and with Space, and stays selected', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Radio aria-label="Monthly" onChange={onChange} />);
    const radio = screen.getByRole('radio');
    await user.click(radio);
    expect(radio).toBeChecked();
    await user.click(radio);
    await user.keyboard(' ');
    expect(radio).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('is selected with Space from the keyboard', async () => {
    const user = userEvent.setup();
    render(<Radio aria-label="Monthly" />);
    await user.tab();
    expect(screen.getByRole('radio')).toHaveFocus();
    await user.keyboard(' ');
    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('starts from defaultChecked', () => {
    render(<Radio aria-label="Monthly" defaultChecked />);
    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('follows the checked prop when controlled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(<Radio aria-label="Monthly" checked={false} onChange={onChange} />);
    const radio = screen.getByRole('radio');
    await user.click(radio);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(radio).not.toBeChecked();
    rerender(<Radio aria-label="Monthly" checked onChange={onChange} />);
    expect(radio).toBeChecked();
  });

  it('shares a native group with radios of the same name', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Radio aria-label="Monthly" name="plan" value="monthly" defaultChecked />
        <Radio aria-label="Yearly" name="plan" value="yearly" />
      </>,
    );
    await user.click(screen.getByRole('radio', { name: 'Yearly' }));
    expect(screen.getByRole('radio', { name: 'Yearly' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Monthly' })).not.toBeChecked();
  });

  it('does not select or take focus when disabled', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Radio aria-label="Monthly" disabled onChange={onChange} />);
    const radio = screen.getByRole('radio');
    await user.click(radio);
    await user.tab();
    expect(radio).toBeDisabled();
    expect(radio).not.toBeChecked();
    expect(radio).not.toHaveFocus();
    expect(onChange).not.toHaveBeenCalled();
  });

  describe('labelling', () => {
    it('is selected from a wrapping label', async () => {
      const user = userEvent.setup();
      render(
        <label>
          <Radio value="monthly" /> Monthly
        </label>,
      );
      await user.click(screen.getByText('Monthly'));
      expect(screen.getByRole('radio', { name: 'Monthly' })).toBeChecked();
    });

    it('is selected from a label pointing at its id', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Radio id="monthly" value="monthly" />
          <label htmlFor="monthly">Monthly</label>
        </>,
      );
      await user.click(screen.getByText('Monthly'));
      expect(screen.getByRole('radio', { name: 'Monthly' })).toBeChecked();
    });

    it('takes its name and description from aria-labelledby and aria-describedby', () => {
      render(
        <>
          <span id="label">Yearly</span>
          <span id="hint">Two months free</span>
          <Radio aria-labelledby="label" aria-describedby="hint" />
        </>,
      );
      expect(
        screen.getByRole('radio', { name: 'Yearly', description: 'Two months free' }),
      ).toBeInTheDocument();
    });
  });

  it('forwards the ref and native attributes to the input, className and style to the root', () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <Radio
        ref={ref}
        className="custom"
        style={{ margin: 0 }}
        id="monthly"
        name="plan"
        value="monthly"
        required
        data-testid="input"
        aria-label="Monthly"
      />,
    );
    const root = container.firstElementChild;
    expect(ref.current).toBe(screen.getByRole('radio'));
    expect(ref.current).toHaveAttribute('id', 'monthly');
    expect(ref.current).toHaveAttribute('name', 'plan');
    expect(ref.current).toHaveAttribute('data-testid', 'input');
    expect(ref.current).toBeRequired();
    expect(ref.current).not.toHaveClass('custom');
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveStyle({ margin: '0px' });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Radio aria-label="Inactive" name="a" value="1" />
        <Radio aria-label="Active" name="a" value="2" defaultChecked />
        <Radio aria-label="Disabled" name="b" value="1" disabled defaultChecked />
        <label>
          <Radio size="sm" name="c" value="1" /> Wrapped in a label
        </label>
        <Radio id="with-label" name="c" value="2" />
        <label htmlFor="with-label">Labelled by id</label>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
