import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Textarea, textareaSizes, textareaSurfaces } from './Textarea';

const box = () => screen.getByRole('textbox').closest('div') as HTMLElement;

describe('Textarea', () => {
  it('renders a native textarea inside the box', () => {
    render(<Textarea aria-label="Notes" />);
    const textarea = screen.getByRole('textbox', { name: 'Notes' });
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(box()).toContainElement(textarea);
    expect(box().children).toHaveLength(1);
  });

  it('applies defaults: md, default surface, valid', () => {
    render(<Textarea aria-label="Notes" />);
    expect(box()).toHaveClass('box', 'root', 'md');
    expect(box()).not.toHaveClass('dark');
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });

  it.each(textareaSizes)('renders the %s size', (size) => {
    render(<Textarea aria-label="Notes" size={size} />);
    expect(box()).toHaveClass(size);
  });

  it.each(textareaSurfaces)('renders the %s surface', (surface) => {
    render(<Textarea aria-label="Notes" surface={surface} />);
    if (surface === 'dark') expect(box()).toHaveClass('dark');
    else expect(box()).not.toHaveClass('dark');
  });

  it('exposes the invalid state as aria-invalid', () => {
    render(<Textarea aria-label="Notes" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('always carries a placeholder, so CSS can tell empty from filled', () => {
    const { rerender } = render(<Textarea aria-label="Notes" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', ' ');
    rerender(<Textarea aria-label="Notes" placeholder="Anything else?" />);
    expect(screen.getByPlaceholderText('Anything else?')).toBeInTheDocument();
  });

  it('puts className on the box, and ref and native attributes on the textarea', () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(
      <Textarea
        ref={ref}
        className="custom"
        id="notes"
        name="notes"
        rows={6}
        maxLength={200}
        aria-label="Notes"
        aria-describedby="hint"
      />,
    );
    const textarea = screen.getByRole('textbox');
    expect(ref.current).toBe(textarea);
    expect(textarea).toHaveAttribute('id', 'notes');
    expect(textarea).toHaveAttribute('name', 'notes');
    expect(textarea).toHaveAttribute('rows', '6');
    expect(textarea).toHaveAttribute('maxlength', '200');
    expect(textarea).toHaveAttribute('aria-describedby', 'hint');
    expect(textarea).not.toHaveClass('custom');
    expect(box()).toHaveClass('custom', 'box', 'root');
  });

  it('works uncontrolled, reporting changes, and keeps line breaks', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <Textarea aria-label="Notes" defaultValue="One" onChange={onChange} onValueChange={onValueChange} />,
    );
    const textarea = screen.getByRole('textbox');
    await user.type(textarea, '{Enter}Two');
    expect(textarea).toHaveValue('One\nTwo');
    expect(onChange).toHaveBeenCalledTimes(4);
    expect(onValueChange).toHaveBeenLastCalledWith('One\nTwo');
  });

  it('works controlled', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState('');
      return (
        <Textarea aria-label="Notes" value={value} onValueChange={(next) => setValue(next.slice(0, 3))} />
      );
    }
    render(<Controlled />);
    await user.type(screen.getByRole('textbox'), 'abcdef');
    expect(screen.getByRole('textbox')).toHaveValue('abc');
  });

  it('is reachable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Notes" />);
    await user.tab();
    expect(screen.getByRole('textbox')).toHaveFocus();
    await user.keyboard('Hi');
    expect(screen.getByRole('textbox')).toHaveValue('Hi');
  });

  it('focuses the textarea when the padding of the box is pressed', async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Notes" />);
    await user.click(box());
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('does not take focus or input when disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Textarea aria-label="Notes" disabled onValueChange={onValueChange} />);
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeDisabled();
    await user.click(box());
    await user.tab();
    await user.type(textarea, 'abc');
    expect(textarea).not.toHaveFocus();
    expect(textarea).toHaveValue('');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('can be focused but not edited when read-only', async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Notes" readOnly defaultValue="Fixed" />);
    await user.tab();
    expect(screen.getByRole('textbox')).toHaveFocus();
    await user.keyboard('x');
    expect(screen.getByRole('textbox')).toHaveValue('Fixed');
  });

  it('takes part in a native form: submit, required and reset', async () => {
    const user = userEvent.setup();
    let submitted: FormData | undefined;
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitted = new FormData(event.currentTarget);
        }}
      >
        <Textarea aria-label="Notes" name="notes" required defaultValue="Draft" />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeRequired();
    await user.clear(textarea);
    expect(textarea).toBeInvalid();
    await user.type(textarea, 'Final');
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(submitted?.get('notes')).toBe('Final');
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(textarea).toHaveValue('Draft');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Textarea aria-label="Notes" placeholder="Anything else?" />
        <Textarea aria-label="Bio" invalid defaultValue="Too long" aria-describedby="bio-error" />
        <p id="bio-error">Keep it under 120 characters</p>
        <Textarea aria-label="Address" disabled />
        <Textarea aria-label="Terms" readOnly defaultValue="Fixed text" surface="dark" size="lg" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
