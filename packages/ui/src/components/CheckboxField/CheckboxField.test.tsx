import { createRef, useState, type FormEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { CheckboxField, checkboxFieldDirections, checkboxFieldSizes } from './CheckboxField';

const checkbox = (name = 'Newsletter') => screen.getByRole('checkbox', { name });
const row = (name?: string) => checkbox(name).closest('label') as HTMLLabelElement;

describe('CheckboxField', () => {
  it('renders a native checkbox named by its label, inside a <label>', () => {
    render(<CheckboxField label="Newsletter" />);
    expect(checkbox().tagName).toBe('INPUT');
    expect(checkbox()).toHaveAttribute('type', 'checkbox');
    expect(row().tagName).toBe('LABEL');
    expect(row()).toHaveAttribute('for', checkbox().id);
  });

  it('applies defaults: md, control on the left', () => {
    render(<CheckboxField label="Newsletter" />);
    expect(row()).toHaveClass('root', 'md');
    expect(row()).not.toHaveClass('right');
    // The Checkbox atom gets the same size.
    expect(checkbox().parentElement).toHaveClass('md');
  });

  it.each(checkboxFieldSizes)('renders the %s size on the row and on the box', (size) => {
    render(<CheckboxField label="Newsletter" size={size} />);
    expect(row()).toHaveClass(size);
    expect(checkbox().parentElement).toHaveClass(size);
  });

  it.each(checkboxFieldDirections)('renders the %s direction', (direction) => {
    render(<CheckboxField label="Newsletter" direction={direction} />);
    if (direction === 'right') expect(row()).toHaveClass('right');
    else expect(row()).not.toHaveClass('right');
    // The control always comes first in the DOM, whatever the side it is painted on.
    expect(row().firstElementChild).toContainElement(checkbox());
  });

  it('uses the description as the accessible description, not as part of the name', () => {
    render(<CheckboxField label="Newsletter" description="One email a month." />);
    expect(checkbox()).toHaveAccessibleName('Newsletter');
    expect(checkbox()).toHaveAccessibleDescription('One email a month.');
    expect(screen.getByText('One email a month.')).toHaveClass('description');
  });

  it('renders no description element and no aria-describedby without a description', () => {
    render(<CheckboxField label="Newsletter" />);
    expect(checkbox()).not.toHaveAttribute('aria-describedby');
    expect(row().querySelector('.description')).toBeNull();
  });

  it('keeps an aria-describedby of the caller before its own description', () => {
    render(
      <>
        <CheckboxField label="Newsletter" description="One email a month." aria-describedby="extra" />
        <p id="extra">Unsubscribe at any time.</p>
      </>,
    );
    expect(checkbox()).toHaveAccessibleDescription('Unsubscribe at any time. One email a month.');
  });

  it('toggles on a press of the box, the label or the description', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(
      <CheckboxField label="Newsletter" description="One email a month." onCheckedChange={onCheckedChange} />,
    );
    await user.click(checkbox());
    expect(checkbox()).toBeChecked();
    await user.click(screen.getByText('Newsletter'));
    expect(checkbox()).not.toBeChecked();
    await user.click(screen.getByText('One email a month.'));
    expect(checkbox()).toBeChecked();
    expect(onCheckedChange.mock.calls).toEqual([[true], [false], [true]]);
  });

  it('is reachable with Tab and toggles with Space', async () => {
    const user = userEvent.setup();
    render(<CheckboxField label="Newsletter" />);
    await user.tab();
    expect(checkbox()).toHaveFocus();
    await user.keyboard(' ');
    expect(checkbox()).toBeChecked();
    await user.keyboard(' ');
    expect(checkbox()).not.toBeChecked();
  });

  it('does nothing when disabled, and marks the row', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    render(<CheckboxField label="Newsletter" disabled onCheckedChange={onCheckedChange} />);
    await user.click(screen.getByText('Newsletter'));
    await user.tab();
    expect(onCheckedChange).not.toHaveBeenCalled();
    expect(checkbox()).toBeDisabled();
    expect(checkbox()).not.toHaveFocus();
    expect(row()).toHaveAttribute('data-disabled');
  });

  it('does not mark the row when enabled', () => {
    render(<CheckboxField label="Newsletter" />);
    expect(row()).not.toHaveAttribute('data-disabled');
  });

  it('works uncontrolled from defaultChecked', async () => {
    const user = userEvent.setup();
    render(<CheckboxField label="Newsletter" defaultChecked />);
    expect(checkbox()).toBeChecked();
    await user.click(checkbox());
    expect(checkbox()).not.toBeChecked();
  });

  it('works controlled', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [checked, setChecked] = useState(false);
      return (
        <>
          <CheckboxField label="Newsletter" checked={checked} onCheckedChange={setChecked} />
          <output>{String(checked)}</output>
        </>
      );
    }
    render(<Controlled />);
    await user.click(screen.getByText('Newsletter'));
    expect(checkbox()).toBeChecked();
    expect(screen.getByRole('status')).toHaveTextContent('true');
  });

  it('stays as it is when controlled without a handler that updates it', async () => {
    const user = userEvent.setup();
    render(<CheckboxField label="Newsletter" checked={false} onCheckedChange={() => {}} />);
    await user.click(checkbox());
    expect(checkbox()).not.toBeChecked();
  });

  it('passes indeterminate to the checkbox', () => {
    render(<CheckboxField label="All toppings" indeterminate />);
    expect(checkbox('All toppings')).toBePartiallyChecked();
  });

  it('forwards the ref and native attributes to the input, className and style to the row', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <CheckboxField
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
    expect(ref.current).toBe(checkbox());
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
        <CheckboxField label="One" description="First" />
        <CheckboxField label="Two" description="Second" />
      </>,
    );
    expect(checkbox('One').id).not.toBe(checkbox('Two').id);
    expect(checkbox('One')).toHaveAccessibleDescription('First');
    expect(checkbox('Two')).toHaveAccessibleDescription('Second');
  });

  it('submits name and value, validates required and resets with the form', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return [...new FormData(event.currentTarget).entries()];
    });
    render(
      <form onSubmit={onSubmit}>
        <CheckboxField label="Accept the terms" name="terms" value="accepted" required />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    const terms = checkbox('Accept the terms');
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
        <CheckboxField label="Default" />
        <CheckboxField label="With description" description="More about it." defaultChecked />
        <CheckboxField label="Small, on the right" size="sm" direction="right" />
        <CheckboxField label="Mixed" indeterminate />
        <CheckboxField label="Disabled" description="Not available." disabled />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
