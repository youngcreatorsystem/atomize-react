import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { DigitInput, digitInputSizes, digitInputSurfaces } from './DigitInput';

describe('DigitInput', () => {
  it('renders one native input set up for a single digit', () => {
    render(<DigitInput aria-label="Digit 1 of 6" />);
    const input = screen.getByRole('textbox', { name: 'Digit 1 of 6' });
    expect(input.tagName).toBe('INPUT');
    expect(input).toHaveAttribute('type', 'text');
    expect(input).toHaveAttribute('inputmode', 'numeric');
    expect(input).toHaveAttribute('pattern', '[0-9]*');
    expect(input).toHaveAttribute('maxlength', '1');
    expect(input).toHaveAttribute('placeholder', '-');
  });

  it('applies defaults: md, default surface, valid', () => {
    render(<DigitInput aria-label="Digit" />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveClass('root', 'md');
    expect(input).not.toHaveClass('dark');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it.each(digitInputSizes)('renders the %s size', (size) => {
    render(<DigitInput aria-label="Digit" size={size} />);
    expect(screen.getByRole('textbox')).toHaveClass(size);
  });

  it.each(digitInputSurfaces)('renders the %s surface', (surface) => {
    render(<DigitInput aria-label="Digit" surface={surface} />);
    if (surface === 'dark') expect(screen.getByRole('textbox')).toHaveClass('dark');
    else expect(screen.getByRole('textbox')).not.toHaveClass('dark');
  });

  it('exposes the invalid state as aria-invalid', () => {
    render(<DigitInput aria-label="Digit" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('passes autoComplete through and lets native attributes be overridden', () => {
    render(
      <DigitInput
        aria-label="Code"
        autoComplete="one-time-code"
        inputMode="text"
        pattern="[A-Z0-9]"
        maxLength={6}
        placeholder="0"
      />,
    );
    const input = screen.getByRole('textbox');
    expect(input).toHaveAttribute('autocomplete', 'one-time-code');
    expect(input).toHaveAttribute('inputmode', 'text');
    expect(input).toHaveAttribute('pattern', '[A-Z0-9]');
    expect(input).toHaveAttribute('maxlength', '6');
    expect(input).toHaveAttribute('placeholder', '0');
  });

  it('keeps a placeholder even when it is emptied, so CSS can tell empty from filled', () => {
    render(<DigitInput aria-label="Digit" placeholder="" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', ' ');
  });

  it('forwards ref, className and native attributes to the input', () => {
    const ref = createRef<HTMLInputElement>();
    render(<DigitInput ref={ref} className="custom" id="d1" name="code-1" aria-label="Digit" />);
    expect(ref.current).toBe(screen.getByRole('textbox'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'd1');
    expect(ref.current).toHaveAttribute('name', 'code-1');
  });

  it('takes a single character, uncontrolled, and reports it', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(<DigitInput aria-label="Digit" onChange={onChange} onValueChange={onValueChange} />);
    const input = screen.getByRole('textbox');
    await user.type(input, '42');
    expect(input).toHaveValue('4');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith('4');
  });

  it('starts from defaultValue and can be cleared with the keyboard', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DigitInput aria-label="Digit" defaultValue="7" onValueChange={onValueChange} />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveValue('7');
    await user.tab();
    expect(input).toHaveFocus();
    await user.keyboard('{Backspace}');
    expect(input).toHaveValue('');
    expect(onValueChange).toHaveBeenLastCalledWith('');
  });

  it('works controlled', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState('');
      return (
        <DigitInput
          aria-label="Digit"
          value={value}
          onValueChange={(next) => setValue(next.replace(/\D/g, ''))}
        />
      );
    }
    render(<Controlled />);
    const input = screen.getByRole('textbox');
    await user.type(input, 'a');
    expect(input).toHaveValue('');
    await user.type(input, '5');
    expect(input).toHaveValue('5');
  });

  it('focuses on click', async () => {
    const user = userEvent.setup();
    render(<DigitInput aria-label="Digit" />);
    await user.click(screen.getByRole('textbox'));
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('does not take focus or input when disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<DigitInput aria-label="Digit" disabled onValueChange={onValueChange} />);
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
    await user.click(input);
    await user.tab();
    await user.type(input, '1');
    expect(input).not.toHaveFocus();
    expect(input).toHaveValue('');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('takes part in a native form: submit, required, pattern and reset', async () => {
    const user = userEvent.setup();
    let submitted: FormData | undefined;
    render(
      <form
        onSubmit={(event) => {
          event.preventDefault();
          submitted = new FormData(event.currentTarget);
        }}
      >
        <DigitInput aria-label="Digit" name="digit" required defaultValue="1" />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    const input = screen.getByRole('textbox');
    expect(input).toBeRequired();
    expect(input).toBeValid();

    await user.clear(input);
    expect(input).toBeInvalid();
    await user.type(input, 'x');
    expect(input).toBeInvalid();

    await user.clear(input);
    await user.type(input, '9');
    expect(input).toBeValid();
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(submitted?.get('digit')).toBe('9');

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(input).toHaveValue('1');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div role="group" aria-label="Verification code">
        <DigitInput aria-label="Digit 1 of 4" defaultValue="4" autoComplete="one-time-code" />
        <DigitInput aria-label="Digit 2 of 4" invalid />
        <DigitInput aria-label="Digit 3 of 4" disabled />
        <DigitInput aria-label="Digit 4 of 4" size="lg" surface="dark" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
