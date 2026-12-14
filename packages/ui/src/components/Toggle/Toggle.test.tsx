import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Toggle, toggleSizes } from './Toggle';

describe('Toggle', () => {
  it('renders a native checkbox exposed as a switch, off by default', () => {
    render(<Toggle aria-label="Notifications" />);
    const toggle = screen.getByRole('switch', { name: 'Notifications' });
    expect(toggle.tagName).toBe('INPUT');
    expect(toggle).toHaveAttribute('type', 'checkbox');
    expect(toggle).not.toBeChecked();
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });

  it('applies defaults: md', () => {
    const { container } = render(<Toggle aria-label="Notifications" />);
    expect(container.firstElementChild).toHaveClass('root', 'md');
  });

  it.each(toggleSizes)('renders the %s size', (size) => {
    const { container } = render(<Toggle size={size} aria-label="Notifications" />);
    expect(container.firstElementChild).toHaveClass(size);
  });

  it('keeps the drawn switch out of the accessibility tree', () => {
    const { container } = render(<Toggle aria-label="Notifications" />);
    expect(container.querySelector('svg')?.closest('[aria-hidden="true"]')).not.toBeNull();
    expect(screen.getAllByRole('switch')).toHaveLength(1);
  });

  it('flips on click and with Space when uncontrolled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const onChange = vi.fn();
    render(<Toggle aria-label="Notifications" onCheckedChange={onCheckedChange} onChange={onChange} />);
    const toggle = screen.getByRole('switch');

    await user.click(toggle);
    expect(toggle).toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(true);

    await user.keyboard(' ');
    expect(toggle).not.toBeChecked();
    expect(onCheckedChange).toHaveBeenLastCalledWith(false);
    expect(onCheckedChange).toHaveBeenCalledTimes(2);
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it('starts from defaultChecked', () => {
    render(<Toggle aria-label="Notifications" defaultChecked />);
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('follows the checked prop when controlled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const { rerender } = render(
      <Toggle aria-label="Notifications" checked={false} onCheckedChange={onCheckedChange} />,
    );
    const toggle = screen.getByRole('switch');

    await user.click(toggle);
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    expect(toggle).not.toBeChecked();

    rerender(<Toggle aria-label="Notifications" checked onCheckedChange={onCheckedChange} />);
    expect(toggle).toBeChecked();
  });

  it('works as a controlled component with state', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [checked, setChecked] = useState(false);
      return <Toggle aria-label="Notifications" checked={checked} onCheckedChange={setChecked} />;
    }
    render(<Controlled />);
    const toggle = screen.getByRole('switch');
    await user.click(toggle);
    expect(toggle).toBeChecked();
    await user.click(toggle);
    expect(toggle).not.toBeChecked();
  });

  it('is focusable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Toggle aria-label="Notifications" />);
    await user.tab();
    expect(screen.getByRole('switch')).toHaveFocus();
  });

  it('does not flip or take focus when disabled', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<Toggle aria-label="Notifications" disabled onCheckedChange={onCheckedChange} />);
    const toggle = screen.getByRole('switch');
    await user.click(toggle);
    await user.tab();
    expect(toggle).toBeDisabled();
    expect(toggle).not.toBeChecked();
    expect(toggle).not.toHaveFocus();
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  describe('labelling', () => {
    it('flips from a wrapping label', async () => {
      const user = userEvent.setup();
      render(
        <label>
          <Toggle /> Dark mode
        </label>,
      );
      await user.click(screen.getByText('Dark mode'));
      expect(screen.getByRole('switch', { name: 'Dark mode' })).toBeChecked();
    });

    it('flips from a label pointing at its id', async () => {
      const user = userEvent.setup();
      render(
        <>
          <Toggle id="dark" />
          <label htmlFor="dark">Dark mode</label>
        </>,
      );
      await user.click(screen.getByText('Dark mode'));
      expect(screen.getByRole('switch', { name: 'Dark mode' })).toBeChecked();
    });

    it('takes its name and description from aria-labelledby and aria-describedby', () => {
      render(
        <>
          <span id="label">Autosave</span>
          <span id="hint">Every five minutes</span>
          <Toggle aria-labelledby="label" aria-describedby="hint" />
        </>,
      );
      expect(
        screen.getByRole('switch', { name: 'Autosave', description: 'Every five minutes' }),
      ).toBeInTheDocument();
    });
  });

  describe('in a form', () => {
    it('submits name and value only when on', async () => {
      const user = userEvent.setup();
      render(
        <form data-testid="form">
          <Toggle aria-label="Autosave" name="autosave" value="yes" />
          <Toggle aria-label="Sync" name="sync" defaultChecked />
        </form>,
      );
      const form = screen.getByTestId<HTMLFormElement>('form');
      expect([...new FormData(form).entries()]).toEqual([['sync', 'on']]);
      await user.click(screen.getByRole('switch', { name: 'Autosave' }));
      expect([...new FormData(form).entries()]).toEqual([
        ['autosave', 'yes'],
        ['sync', 'on'],
      ]);
    });

    it('goes back to its initial state on reset', async () => {
      const user = userEvent.setup();
      render(
        <form>
          <Toggle aria-label="Autosave" name="autosave" />
          <Toggle aria-label="Sync" name="sync" defaultChecked />
          <button type="reset">Reset</button>
        </form>,
      );
      const autosave = screen.getByRole('switch', { name: 'Autosave' });
      const sync = screen.getByRole('switch', { name: 'Sync' });
      await user.click(autosave);
      await user.click(sync);
      expect(autosave).toBeChecked();
      expect(sync).not.toBeChecked();
      await user.click(screen.getByRole('button', { name: 'Reset' }));
      expect(autosave).not.toBeChecked();
      expect(sync).toBeChecked();
    });

    it('is invalid while required and off', async () => {
      const user = userEvent.setup();
      render(
        <form data-testid="form">
          <Toggle aria-label="Consent" name="consent" required />
        </form>,
      );
      const form = screen.getByTestId<HTMLFormElement>('form');
      expect(screen.getByRole('switch')).toBeRequired();
      expect(form.checkValidity()).toBe(false);
      await user.click(screen.getByRole('switch'));
      expect(form.checkValidity()).toBe(true);
    });

    it('leaves a disabled toggle out of the submission', () => {
      render(
        <form data-testid="form">
          <Toggle aria-label="Sync" name="sync" defaultChecked disabled />
        </form>,
      );
      expect([...new FormData(screen.getByTestId<HTMLFormElement>('form')).entries()]).toEqual([]);
    });
  });

  it('forwards the ref and native attributes to the input, className and style to the root', () => {
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <Toggle
        ref={ref}
        className="custom"
        style={{ margin: 0 }}
        id="sync"
        name="sync"
        value="enabled"
        data-testid="input"
        aria-label="Sync"
      />,
    );
    const root = container.firstElementChild;
    expect(ref.current).toBe(screen.getByRole('switch'));
    expect(ref.current).toHaveAttribute('id', 'sync');
    expect(ref.current).toHaveAttribute('name', 'sync');
    expect(ref.current).toHaveAttribute('value', 'enabled');
    expect(ref.current).toHaveAttribute('data-testid', 'input');
    expect(ref.current).not.toHaveClass('custom');
    expect(root).toHaveClass('root', 'custom');
    expect(root).toHaveStyle({ margin: '0px' });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Toggle aria-label="Off" />
        <Toggle aria-label="On" defaultChecked />
        <Toggle aria-label="Off and disabled" disabled />
        <Toggle aria-label="On and disabled" disabled defaultChecked />
        <label>
          <Toggle size="sm" /> Wrapped in a label
        </label>
        <Toggle id="with-label" size="mobile" />
        <label htmlFor="with-label">Labelled by id</label>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
