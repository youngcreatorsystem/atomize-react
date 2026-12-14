import { createRef, useState, type FormEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ToggleField, toggleFieldDirections, toggleFieldSizes } from './ToggleField';

const toggle = (name = 'Newsletter') => screen.getByRole('switch', { name });
const row = (name?: string) => toggle(name).closest('label') as HTMLLabelElement;

describe('ToggleField', () => {
  it('renders a native switch named by its label, inside a <label>', () => {
    render(<ToggleField label="Newsletter" />);
    expect(toggle().tagName).toBe('INPUT');
    expect(toggle()).toHaveAttribute('type', 'checkbox');
    expect(row().tagName).toBe('LABEL');
    expect(row()).toHaveAttribute('for', toggle().id);
  });

  it('applies defaults: md, control on the left', () => {
    render(<ToggleField label="Newsletter" />);
    expect(row()).toHaveClass('root', 'md');
    expect(row()).not.toHaveClass('right');
    // The Toggle atom gets the same size.
    expect(toggle().parentElement).toHaveClass('md');
  });

  it.each(toggleFieldSizes)('renders the %s size on the row and on the switch', (size) => {
    render(<ToggleField label="Newsletter" size={size} />);
    expect(row()).toHaveClass(size);
    expect(toggle().parentElement).toHaveClass(size);
  });

  it.each(toggleFieldDirections)('renders the %s direction', (direction) => {
    render(<ToggleField label="Newsletter" direction={direction} />);
    if (direction === 'right') expect(row()).toHaveClass('right');
    else expect(row()).not.toHaveClass('right');
    // The control always comes first in the DOM, whatever the side it is painted on.
    expect(row().firstElementChild).toContainElement(toggle());
  });

  it('uses the description as the accessible description, not as part of the name', () => {
    render(<ToggleField label="Newsletter" description="One email a month." />);
    expect(toggle()).toHaveAccessibleName('Newsletter');
    expect(toggle()).toHaveAccessibleDescription('One email a month.');
    expect(screen.getByText('One email a month.')).toHaveClass('description');
  });

  it('renders no description element and no aria-describedby without a description', () => {
    render(<ToggleField label="Newsletter" />);
    expect(toggle()).not.toHaveAttribute('aria-describedby');
    expect(row().querySelector('.description')).toBeNull();
  });

  it('keeps an aria-describedby of the caller before its own description', () => {
    render(
      <>
        <ToggleField label="Newsletter" description="One email a month." aria-describedby="extra" />
        <p id="extra">Unsubscribe at any time.</p>
      </>,
    );
    expect(toggle()).toHaveAccessibleDescription('Unsubscribe at any time. One email a month.');
  });

  it('flips on a press of the switch, the label or the description', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <ToggleField label="Newsletter" description="One email a month." onCheckedChange={onCheckedChange} />,
    );
    await user.click(toggle());
    expect(toggle()).toBeChecked();
    await user.click(screen.getByText('Newsletter'));
    expect(toggle()).not.toBeChecked();
    await user.click(screen.getByText('One email a month.'));
    expect(toggle()).toBeChecked();
    expect(onCheckedChange.mock.calls).toEqual([[true], [false], [true]]);
  });

  it('is reachable with Tab and toggles with Space', async () => {
    const user = userEvent.setup();
    render(<ToggleField label="Newsletter" />);
    await user.tab();
    expect(toggle()).toHaveFocus();
    await user.keyboard(' ');
    expect(toggle()).toBeChecked();
    await user.keyboard(' ');
    expect(toggle()).not.toBeChecked();
  });

  it('does nothing when disabled, and marks the row', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<ToggleField label="Newsletter" disabled onCheckedChange={onCheckedChange} />);
    await user.click(screen.getByText('Newsletter'));
    await user.tab();
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(toggle()).toBeDisabled();
    expect(toggle()).not.toHaveFocus();
    expect(row()).toHaveAttribute('data-disabled');
  });

  it('does not mark the row when enabled', () => {
    render(<ToggleField label="Newsletter" />);
    expect(row()).not.toHaveAttribute('data-disabled');
  });

  it('works uncontrolled from defaultChecked', async () => {
    const user = userEvent.setup();
    render(<ToggleField label="Newsletter" defaultChecked />);
    expect(toggle()).toBeChecked();
    await user.click(toggle());
    expect(toggle()).not.toBeChecked();
  });

  it('works controlled', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [checked, setChecked] = useState(false);
      return (
        <>
          <ToggleField label="Newsletter" checked={checked} onCheckedChange={setChecked} />
          <output>{String(checked)}</output>
        </>
      );
    }
    render(<Controlled />);
    await user.click(screen.getByText('Newsletter'));
    expect(toggle()).toBeChecked();
    expect(screen.getByRole('status')).toHaveTextContent('true');
  });

  it('stays as it is when controlled without a handler that updates it', async () => {
    const user = userEvent.setup();
    render(<ToggleField label="Newsletter" checked={false} onCheckedChange={() => {}} />);
    await user.click(toggle());
    expect(toggle()).not.toBeChecked();
  });

  it('forwards the ref and native attributes to the input, className and style to the row', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <ToggleField
        ref={ref}
        label="Newsletter"
        id="news"
        name="news"
        value="yes"
        data-testid="control"
        className="custom"
        style={{ marginTop: 4 }}
      />,
    );
    expect(ref.current).toBe(toggle());
    expect(ref.current).toHaveAttribute('id', 'news');
    expect(ref.current).toHaveAttribute('name', 'news');
    expect(ref.current).toHaveAttribute('data-testid', 'control');
    expect(row()).toHaveClass('root', 'custom');
    expect(row()).toHaveStyle({ marginTop: '4px' });
    expect(row()).toHaveAttribute('for', 'news');
  });

  it('gives every instance its own ids', () => {
    render(
      <>
        <ToggleField label="One" description="First" />
        <ToggleField label="Two" description="Second" />
      </>,
    );
    expect(toggle('One').id).not.toBe(toggle('Two').id);
    expect(toggle('One')).toHaveAccessibleDescription('First');
    expect(toggle('Two')).toHaveAccessibleDescription('Second');
  });

  it('submits name and value, validates required and resets with the form', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return [...new FormData(event.currentTarget).entries()];
    });
    render(
      <form onSubmit={onSubmit}>
        <ToggleField label="Accept the terms" name="terms" value="accepted" required />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    const terms = toggle('Accept the terms');
    expect(terms).toBeRequired();
    expect(terms).toBeInvalid();

    await user.click(screen.getByText('Accept the terms'));
    expect(terms).toBeValid();
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveReturnedWith([['terms', 'accepted']]);

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(terms).not.toBeChecked();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <ToggleField label="Default" />
        <ToggleField label="With description" description="More about it." defaultChecked />
        <ToggleField label="Small, on the right" size="sm" direction="right" />
        <ToggleField label="Disabled" description="Not available." disabled />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
