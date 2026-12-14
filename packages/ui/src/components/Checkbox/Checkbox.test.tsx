import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Checkbox, checkboxSizes } from './Checkbox';

describe('Checkbox', () => {
  it('renders a native checkbox, unchecked by default', () => {
    render(<Checkbox aria-label="Accept" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Accept' });
    expect(checkbox.tagName).toBe('INPUT');
    expect(checkbox).toHaveAttribute('type', 'checkbox');
    expect(checkbox).not.toBeChecked();
    expect(checkbox).not.toBePartiallyChecked();
  });

  it('applies defaults: md', () => {
    const { container } = render(<Checkbox aria-label="Accept" />);
    expect(container.firstElementChild).toHaveClass('root', 'md');
  });

  it.each(checkboxSizes)('renders the %s size', (size) => {
    const { container } = render(<Checkbox size={size} aria-label="Accept" />);
    expect(container.firstElementChild).toHaveClass(size);
  });

  it('keeps the drawn box out of the accessibility tree', () => {
    const { container } = render(<Checkbox aria-label="Accept" />);
    expect(container.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.getAllByRole('checkbox')).toHaveLength(1);
  });

  it('toggles on click and with Space when uncontrolled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const onChange = vi.fn();
    render(<Checkbox aria-label="Accept" onCheckedChange={onCheckedChange} onChange={onChange} />);
    const checkbox = screen.getByRole('checkbox');

    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await user.keyboard(' ');
    expect(checkbox).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
    expect(onCheckedChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('does not toggle on Enter', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Accept" onCheckedChange={onCheckedChange} />);
    await user.tab();
    await user.keyboard('{Enter}');
    expect(screen.getByRole('checkbox')).not.toBeChecked();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it('starts from defaultChecked', () => {
    render(<Checkbox aria-label="Accept" defaultChecked />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('follows the checked prop when controlled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const { rerender } = render(
      <Checkbox aria-label="Accept" checked={false} onCheckedChange={onCheckedChange} />,
    );
    const checkbox = screen.getByRole('checkbox');

    await user.click(checkbox);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(checkbox).not.toBeChecked();

    rerender(<Checkbox aria-label="Accept" checked onCheckedChange={onCheckedChange} />);
    expect(checkbox).toBeChecked();
  });

  it('works as a controlled component with state', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [checked, setChecked] = useState(false);
      return <Checkbox aria-label="Accept" checked={checked} onCheckedChange={setChecked} />;
    }
    render(<Controlled />);
    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
    await user.click(checkbox);
    expect(checkbox).not.toBeChecked();
  });

  it('is focusable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Checkbox aria-label="Accept" />);
    await user.tab();
    expect(screen.getByRole('checkbox')).toHaveFocus();
  });

  it('does not toggle or take focus when disabled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Checkbox aria-label="Accept" disabled onCheckedChange={onCheckedChange} />);
    const checkbox = screen.getByRole('checkbox');
    await user.click(checkbox);
    await user.tab();
    expect(checkbox).toBeDisabled();
    expect(checkbox).not.toBeChecked();
    expect(checkbox).not.toHaveFocus();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  describe('indeterminate', () => {
    it('exposes the mixed state', () => {
      render(<Checkbox aria-label="Select all" indeterminate />);
      expect(screen.getByRole('checkbox')).toBePartiallyChecked();
    });

    it('follows the prop', () => {
      const { rerender } = render(<Checkbox aria-label="Select all" indeterminate />);
      rerender(<Checkbox aria-label="Select all" indeterminate={false} />);
      expect(screen.getByRole('checkbox')).not.toBePartiallyChecked();
      rerender(<Checkbox aria-label="Select all" indeterminate />);
      expect(screen.getByRole('checkbox')).toBePartiallyChecked();
    });

    it('stays mixed after a click until the prop changes', async () => {
      const user = userEvent.setup();
      const onCheckedChange = vi.fn();
      render(<Checkbox aria-label="Select all" indeterminate onCheckedChange={onCheckedChange} />);
      await user.click(screen.getByRole('checkbox'));
      expect(onCheckedChange).toHaveBeenCalledWith(true);
      expect(screen.getByRole('checkbox')).toBePartiallyChecked();
    });

    it('drives a "select all" parent', async () => {
      const user = userEvent.setup();
      function SelectAll() {
        const [items, setItems] = useState([true, false]);
        const all = items.every(Boolean);
        const some = items.some(Boolean);
        return (
          <Checkbox
            aria-label="Select all"
            checked={all}
            indeterminate={some && !all}
            onCheckedChange={(checked) => setItems(items.map(() => checked))}
          />
        );
      }
      render(<SelectAll />);
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBePartiallyChecked();
      await user.click(checkbox);
      expect(checkbox).toBeChecked();
      expect(checkbox).not.toBePartiallyChecked();
      await user.click(checkbox);
      expect(checkbox).not.toBeChecked();
      expect(checkbox).not.toBePartiallyChecked();
    });
  });

  describe('labelling', () => {
    it('toggles from a wrapping label', async () => {
      const user = userEvent.setup();
      render(
        <label>
          <Checkbox /> Remember me
        </label>,
      );
      await user.click(screen.getByText('Remember me'));
      expect(screen.getByRole('checkbox', { name: 'Remember me' })).toBeChecked();
    });

    it('toggles from a label pointing at its id', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Checkbox id="terms" />
          <label htmlFor="terms">Accept the terms</label>
        </>,
      );
      await user.click(screen.getByText('Accept the terms'));
      expect(screen.getByRole('checkbox', { name: 'Accept the terms' })).toBeChecked();
    });

    it('takes its name and description from aria-labelledby and aria-describedby', () => {
      render(
        <>
          <span id="label">Newsletter</span>
          <span id="hint">One email a month</span>
          <Checkbox aria-labelledby="label" aria-describedby="hint" />
        </>,
      );
      expect(
        screen.getByRole('checkbox', { name: 'Newsletter', description: 'One email a month' }),
      ).toBeInTheDocument();
    });
  });

  describe('in a form', () => {
    it('submits name and value only when checked', async () => {
      const user = userEvent.setup();
      render(
        <form data-testid="form">
          <Checkbox aria-label="Updates" name="updates" value="yes" />
          <Checkbox aria-label="Terms" name="terms" defaultChecked />
        </form>,
      );
      const form = screen.getByTestId<HTMLFormElement>('form');
      expect([...new FormData(form).entries()]).toEqual([['terms', 'on']]);
      await user.click(screen.getByRole('checkbox', { name: 'Updates' }));
      expect([...new FormData(form).entries()]).toEqual([
        ['updates', 'yes'],
        ['terms', 'on'],
      ]);
    });

    it('goes back to its initial state on reset', async () => {
      const user = userEvent.setup();
      render(
        <form>
          <Checkbox aria-label="Updates" name="updates" />
          <Checkbox aria-label="Terms" name="terms" defaultChecked />
          <button type="reset">Reset</button>
        </form>,
      );
      const updates = screen.getByRole('checkbox', { name: 'Updates' });
      const terms = screen.getByRole('checkbox', { name: 'Terms' });
      await user.click(updates);
      await user.click(terms);
      expect(updates).toBeChecked();
      expect(terms).not.toBeChecked();
      await user.click(screen.getByRole('button', { name: 'Reset' }));
      expect(updates).not.toBeChecked();
      expect(terms).toBeChecked();
    });

    it('is invalid while required and unchecked', async () => {
      const user = userEvent.setup();
      render(
        <form data-testid="form">
          <Checkbox aria-label="Terms" name="terms" required />
        </form>,
      );
      const form = screen.getByTestId<HTMLFormElement>('form');
      const checkbox = screen.getByRole('checkbox');
      expect(checkbox).toBeRequired();
      expect(form.checkValidity()).toBe(false);
      await user.click(checkbox);
      expect(form.checkValidity()).toBe(true);
    });

    it('leaves a disabled checkbox out of the submission', () => {
      render(
        <form data-testid="form">
          <Checkbox aria-label="Terms" name="terms" defaultChecked disabled />
        </form>,
      );
      expect([...new FormData(screen.getByTestId<HTMLFormElement>('form')).entries()]).toEqual([]);
    });
  });

  it('forwards the ref and native attributes to the input, className and style to the root', () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <Checkbox
        ref={ref}
        className="custom"
        style={{ margin: 0 }}
        id="terms"
        name="terms"
        value="accepted"
        data-testid="input"
        aria-label="Terms"
      />,
    );
    const root = container.firstElementChild;
    expect(ref.current).toBe(screen.getByRole('checkbox'));
    expect(ref.current).toHaveAttribute('id', 'terms');
    expect(ref.current).toHaveAttribute('name', 'terms');
    expect(ref.current).toHaveAttribute('value', 'accepted');
    expect(ref.current).toHaveAttribute('data-testid', 'input');
    expect(ref.current).not.toHaveClass('custom');
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveStyle({ margin: '0px' });
  });

  it('supports a callback ref', () => {
    const ref = vi.fn();
    const { unmount } = render(<Checkbox ref={ref} aria-label="Terms" />);
    expect(ref).toHaveBeenCalledWith(screen.getByRole('checkbox'));
    unmount();
    expect(ref).toHaveBeenLastCalledWith(null);
  });

  it('runs the cleanup returned by a callback ref', () => {
    const cleanup = vi.fn();
    const ref = vi.fn(() => cleanup);
    const { unmount } = render(<Checkbox ref={ref} aria-label="Terms" indeterminate />);
    expect(ref).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('checkbox')).toBePartiallyChecked();
    unmount();
    expect(cleanup).toHaveBeenCalledTimes(1);
    expect(ref).toHaveBeenCalledTimes(1);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Checkbox aria-label="Unchecked" />
        <Checkbox aria-label="Checked" defaultChecked />
        <Checkbox aria-label="Indeterminate" indeterminate />
        <Checkbox aria-label="Disabled" disabled defaultChecked />
        <Checkbox aria-label="Required" required />
        <label>
          <Checkbox size="sm" /> Wrapped in a label
        </label>
        <Checkbox id="with-label" size="lg" />
        <label htmlFor="with-label">Labelled by id</label>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
