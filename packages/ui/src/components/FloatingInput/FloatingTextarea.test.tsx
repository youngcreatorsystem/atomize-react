import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { FloatingTextarea, floatingTextareaSizes, floatingTextareaSurfaces } from './FloatingTextarea';

const box = () => screen.getByRole('textbox').closest('div') as HTMLElement;

describe('FloatingTextarea', () => {
  it('renders a native textarea named by a real label', () => {
    render(<FloatingTextarea label="Message" />);
    const textarea = screen.getByRole('textbox', { name: 'Message' });
    const label = screen.getByText('Message').closest('label');
    expect(textarea.tagName).toBe('TEXTAREA');
    expect(textarea.id).not.toBe('');
    expect(label).toHaveAttribute('for', textarea.id);
    expect(box()).toContainElement(label);
  });

  it('uses the id it is given for the label', () => {
    render(<FloatingTextarea label="Message" id="message" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('id', 'message');
    expect(screen.getByText('Message').closest('label')).toHaveAttribute('for', 'message');
  });

  it('applies defaults: multiline, md, default surface, valid', () => {
    render(<FloatingTextarea label="Message" />);
    expect(box()).toHaveClass('root', 'multiline', 'md');
    expect(box()).not.toHaveClass('dark');
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });

  it.each(floatingTextareaSizes)('renders the %s size', (size) => {
    render(<FloatingTextarea label="Message" size={size} />);
    expect(box()).toHaveClass(size);
  });

  it.each(floatingTextareaSurfaces)('renders the %s surface', (surface) => {
    render(<FloatingTextarea label="Message" surface={surface} />);
    if (surface === 'dark') expect(box()).toHaveClass('dark');
    else expect(box()).not.toHaveClass('dark');
  });

  it('exposes the invalid state as aria-invalid', () => {
    render(<FloatingTextarea label="Message" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('always carries a placeholder, so CSS can tell empty from filled', () => {
    const { rerender } = render(<FloatingTextarea label="Message" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', ' ');
    rerender(<FloatingTextarea label="Message" placeholder="Say hello" />);
    expect(screen.getByPlaceholderText('Say hello')).toBeInTheDocument();
  });

  it('puts className on the box, and ref and native attributes on the textarea', () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(
      <FloatingTextarea
        ref={ref}
        label="Message"
        className="custom"
        name="message"
        rows={5}
        maxLength={300}
        aria-describedby="hint"
      />,
    );
    const textarea = screen.getByRole('textbox');
    expect(ref.current).toBe(textarea);
    expect(textarea).toHaveAttribute('name', 'message');
    expect(textarea).toHaveAttribute('rows', '5');
    expect(textarea).toHaveAttribute('maxlength', '300');
    expect(textarea).toHaveAttribute('aria-describedby', 'hint');
    expect(textarea).not.toHaveClass('custom');
    expect(box()).toHaveClass('custom', 'root');
  });

  it('works uncontrolled, reporting changes, and keeps line breaks', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <FloatingTextarea
        label="Message"
        defaultValue="One"
        onChange={onChange}
        onValueChange={onValueChange}
      />,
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
        <FloatingTextarea
          label="Message"
          value={value}
          onValueChange={(next) => setValue(next.slice(0, 3))}
        />
      );
    }
    render(<Controlled />);
    await user.type(screen.getByRole('textbox'), 'abcdef');
    expect(screen.getByRole('textbox')).toHaveValue('abc');
  });

  it('is reachable with the keyboard', async () => {
    const user = userEvent.setup();
    render(<FloatingTextarea label="Message" />);
    await user.tab();
    expect(screen.getByRole('textbox')).toHaveFocus();
    await user.keyboard('Hi');
    expect(screen.getByRole('textbox')).toHaveValue('Hi');
  });

  it('focuses the textarea when the label or the box is pressed', async () => {
    const user = userEvent.setup();
    render(<FloatingTextarea label="Message" />);
    const textarea = screen.getByRole('textbox');
    await user.click(screen.getByText('Message'));
    expect(textarea).toHaveFocus();
    textarea.blur();
    await user.click(box());
    expect(textarea).toHaveFocus();
  });

  it('does not take focus or input when disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<FloatingTextarea label="Message" disabled onValueChange={onValueChange} />);
    const textarea = screen.getByRole('textbox');
    expect(textarea).toBeDisabled();
    await user.click(box());
    await user.tab();
    await user.type(textarea, 'abc');
    expect(textarea).not.toHaveFocus();
    expect(textarea).toHaveValue('');
    expect(onValueChange).not.toHaveBeenCalled();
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
        <FloatingTextarea label="Message" name="message" required defaultValue="Draft" />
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
    expect(submitted?.get('message')).toBe('Final');
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(textarea).toHaveValue('Draft');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <FloatingTextarea label="Message" />
        <FloatingTextarea label="Bio" invalid defaultValue="Too long" aria-describedby="bio-error" />
        <p id="bio-error">Keep it under 120 characters</p>
        <FloatingTextarea label="Address" disabled />
        <FloatingTextarea label="Terms" readOnly defaultValue="Fixed text" surface="dark" size="lg" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
