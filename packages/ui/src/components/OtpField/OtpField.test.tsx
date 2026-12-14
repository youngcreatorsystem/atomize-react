import { createRef, useState, type FormEvent } from 'react';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { OtpField, otpFieldSizes, otpFieldSurfaces, type OtpFieldProps } from './OtpField';

const cells = () => screen.getAllByRole<HTMLInputElement>('textbox');
const cell = (position: number, length = 6) =>
  screen.getByRole<HTMLInputElement>('textbox', { name: `Digit ${position} of ${length}` });
const group = (name = 'Verification code') => screen.getByRole('group', { name });
const code = () =>
  cells()
    .map((item) => item.value)
    .join('');
const field = () => group().parentElement as HTMLElement;

function Code(props: OtpFieldProps) {
  return <OtpField label="Verification code" {...props} />;
}

describe('OtpField', () => {
  describe('structure', () => {
    it('renders six native cells in a group named by the label', () => {
      render(<Code />);
      expect(cells()).toHaveLength(6);
      for (const item of cells()) {
        expect(item.tagName).toBe('INPUT');
        expect(group()).toContainElement(item);
      }
      expect(group().tagName).toBe('DIV');
      expect(screen.getByText('Verification code').closest('label')).toHaveAttribute('for', cell(1).id);
    });

    it('names every cell by its position', () => {
      render(<Code />);
      expect(cells().map((item) => item.getAttribute('aria-label'))).toEqual([
        'Digit 1 of 6',
        'Digit 2 of 6',
        'Digit 3 of 6',
        'Digit 4 of 6',
        'Digit 5 of 6',
        'Digit 6 of 6',
      ]);
    });

    it('takes the cell name from cellLabel, so it can be translated', () => {
      render(<Code length={4} cellLabel={(index, length) => `Cifra ${index} di ${length}`} />);
      expect(cells().map((item) => item.getAttribute('aria-label'))).toEqual([
        'Cifra 1 di 4',
        'Cifra 2 di 4',
        'Cifra 3 di 4',
        'Cifra 4 di 4',
      ]);
    });

    it.each([4, 5, 8])('renders %i cells with length', (length) => {
      render(<Code length={length} />);
      expect(cells()).toHaveLength(length);
      expect(cell(length, length)).toBeInTheDocument();
    });

    it('asks for the one-time code on the first cell only, with the numeric keypad everywhere', () => {
      render(<Code />);
      expect(cell(1)).toHaveAttribute('autocomplete', 'one-time-code');
      for (const item of cells().slice(1)) expect(item).toHaveAttribute('autocomplete', 'off');
      for (const item of cells()) expect(item).toHaveAttribute('inputmode', 'numeric');
    });

    it('lets the caller change the autocomplete of the first cell', () => {
      render(<Code autoComplete="off" />);
      expect(cell(1)).toHaveAttribute('autocomplete', 'off');
    });

    it('applies defaults: md cells and an md label', () => {
      render(<Code />);
      expect(field()).toHaveClass('root', 'md');
      for (const item of cells()) expect(item).toHaveClass('md', 'cell');
      expect(screen.getByText('Verification code').closest('label')).toHaveClass('md');
    });

    it.each(otpFieldSizes)('renders the %s size, with the label Figma pairs with it', (size) => {
      render(<Code size={size} hint="Check your inbox." />);
      expect(field()).toHaveClass(size);
      for (const item of cells()) expect(item).toHaveClass(size);
      expect(screen.getByText('Verification code').closest('label')).toHaveClass(size);
      // The hint stays md in both sizes.
      expect(screen.getByText('Check your inbox.').parentElement).toHaveClass('md');
    });

    it.each(otpFieldSurfaces)('renders the %s surface', (surface) => {
      render(<Code surface={surface} />);
      for (const item of cells()) {
        if (surface === 'dark') expect(item).toHaveClass('dark');
        else expect(item).not.toHaveClass('dark');
      }
    });

    it('lets labelSize and hintSize override the sizes Figma pairs', () => {
      render(<Code size="lg" labelSize="sm" hintSize="lg" hint="Check your inbox." />);
      expect(screen.getByText('Verification code').closest('label')).toHaveClass('sm');
      expect(screen.getByText('Check your inbox.').parentElement).toHaveClass('lg');
    });

    it('shows a decorative dash in the middle, which can be removed', () => {
      const { rerender } = render(<Code />);
      const dash = screen.getByText('-');
      expect(dash).toHaveAttribute('aria-hidden', 'true');
      expect(dash.previousElementSibling).toBe(cell(3));
      expect(dash.nextElementSibling).toBe(cell(4));

      rerender(<Code separator={false} />);
      expect(screen.queryByText('-')).not.toBeInTheDocument();
    });

    it('puts the dash after the larger half of an odd code', () => {
      render(<Code length={5} />);
      expect(screen.getByText('-').previousElementSibling).toBe(cell(3, 5));
    });

    it('renders label support text and icon, and no label element without a label', () => {
      const { rerender } = render(
        <Code labelSupportText="(6 digits)" labelIcon={<svg data-testid="icon" />} />,
      );
      expect(screen.getByRole('group', { name: 'Verification code (6 digits)' })).toBeInTheDocument();
      expect(screen.getByTestId('icon')).toBeInTheDocument();

      rerender(<OtpField aria-label="Verification code" />);
      expect(group()).not.toHaveAttribute('aria-labelledby');
      expect(document.querySelector('label')).toBeNull();
    });

    it('forwards the ref and native attributes to the group, className and style to the field', () => {
      const ref = createRef<HTMLDivElement>();
      render(
        <OtpField
          ref={ref}
          label="Verification code"
          id="otp"
          data-testid="code"
          className="custom"
          style={{ marginTop: 4 }}
        />,
      );
      expect(ref.current).toBe(group());
      expect(ref.current).toHaveAttribute('id', 'otp');
      expect(ref.current).toHaveAttribute('data-testid', 'code');
      expect(ref.current).toHaveClass('code');
      expect(field()).toHaveClass('root', 'custom');
      expect(field()).toHaveStyle({ marginTop: '4px' });
    });

    it('reads left to right even in a right-to-left page', () => {
      render(
        <div dir="rtl">
          <Code />
        </div>,
      );
      expect(group()).toHaveAttribute('dir', 'ltr');
    });
  });

  describe('typing', () => {
    it('fills the cells one digit at a time and moves on', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Code onValueChange={onValueChange} />);
      await user.click(cell(1));
      await user.keyboard('1');
      expect(cell(1)).toHaveValue('1');
      expect(cell(2)).toHaveFocus();
      await user.keyboard('23');
      expect(code()).toBe('123');
      expect(cell(4)).toHaveFocus();
      expect(onValueChange.mock.calls).toEqual([['1'], ['12'], ['123']]);
    });

    it('calls onComplete once, with the whole code, when the last digit is typed', async () => {
      const user = userEvent.setup();
      const onComplete = vi.fn();
      render(<Code onComplete={onComplete} />);
      await user.click(cell(1));
      await user.keyboard('12345');
      expect(onComplete).not.toHaveBeenCalled();
      await user.keyboard('6');
      expect(onComplete).toHaveBeenCalledTimes(1);
      expect(onComplete).toHaveBeenCalledWith('123456');
      // Focus has nowhere further to go.
      expect(cell(6)).toHaveFocus();
    });

    it('ignores everything that is not a digit', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Code onValueChange={onValueChange} />);
      await user.click(cell(1));
      await user.keyboard('a- .');
      expect(code()).toBe('');
      expect(cell(1)).toHaveFocus();
      expect(onValueChange).not.toHaveBeenCalled();
      await user.keyboard('7x8');
      expect(code()).toBe('78');
      expect(cell(3)).toHaveFocus();
    });

    it('replaces the digit of a filled cell and moves on', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Code defaultValue="1234" onValueChange={onValueChange} />);
      await user.click(cell(2));
      await user.keyboard('9');
      expect(code()).toBe('1934');
      expect(cell(3)).toHaveFocus();
      expect(onValueChange).toHaveBeenLastCalledWith('1934');
    });

    it('moves on when the digit typed is the one already there', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Code defaultValue="1234" onValueChange={onValueChange} />);
      await user.click(cell(2));
      await user.keyboard('2');
      expect(code()).toBe('1234');
      expect(cell(3)).toHaveFocus();
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it('replaces the digit even when the caret sits next to it instead of selecting it', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="1234" />);
      await user.click(cell(2));
      cell(2).setSelectionRange(1, 1);
      await user.keyboard('9');
      expect(code()).toBe('1934');
      cell(1).focus();
      cell(1).setSelectionRange(0, 0);
      await user.keyboard('7');
      expect(code()).toBe('7934');
      expect(cell(2)).toHaveFocus();
    });

    it('replaces the last digit of a complete code and reports the new code', async () => {
      const user = userEvent.setup();
      const onComplete = vi.fn();
      render(<Code defaultValue="123456" onComplete={onComplete} />);
      await user.click(cell(6));
      await user.keyboard('0');
      expect(code()).toBe('123450');
      expect(onComplete).toHaveBeenCalledWith('123450');
      await user.keyboard('9');
      expect(code()).toBe('123459');
      expect(cell(6)).toHaveFocus();
    });

    it('spreads a code that lands in one cell at once, as autofill does', async () => {
      const user = userEvent.setup();
      const onComplete = vi.fn();
      render(<Code onComplete={onComplete} />);
      await user.click(cell(1));
      // What a browser does with the code of an SMS: the whole text in the focused cell.
      const first = cell(1);
      const setValue = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!;
      act(() => {
        setValue.call(first, '482915');
        first.dispatchEvent(new Event('input', { bubbles: true }));
      });
      expect(code()).toBe('482915');
      expect(cell(6)).toHaveFocus();
      expect(onComplete).toHaveBeenCalledWith('482915');
    });
  });

  describe('Backspace and Delete', () => {
    it('goes back and removes the previous digit from an empty cell', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Code onValueChange={onValueChange} />);
      await user.click(cell(1));
      await user.keyboard('123');
      expect(cell(4)).toHaveFocus();
      await user.keyboard('{Backspace}');
      expect(code()).toBe('12');
      expect(cell(3)).toHaveFocus();
      await user.keyboard('{Backspace}{Backspace}');
      expect(code()).toBe('');
      expect(cell(1)).toHaveFocus();
      // Nothing left: it stays put.
      await user.keyboard('{Backspace}');
      expect(cell(1)).toHaveFocus();
      expect(onValueChange).toHaveBeenLastCalledWith('');
    });

    it('removes the digit of a filled cell and stays there', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="123456" />);
      await user.click(cell(6));
      await user.keyboard('{Backspace}');
      expect(code()).toBe('12345');
      expect(cell(6)).toHaveFocus();
      // The next digit goes where the removed one was.
      await user.keyboard('0');
      expect(code()).toBe('123450');
    });

    it('closes the gap when a digit in the middle is removed', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="1234" />);
      await user.click(cell(2));
      await user.keyboard('{Backspace}');
      expect(code()).toBe('134');
      expect(cell(2)).toHaveFocus();
      expect(cell(2)).toHaveValue('3');
      await user.keyboard('{Delete}');
      expect(code()).toBe('14');
      expect(cell(2)).toHaveFocus();
    });

    it('does nothing with Delete on an empty cell', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="12" />);
      await user.click(cell(3));
      await user.keyboard('{Delete}');
      expect(code()).toBe('12');
      expect(cell(3)).toHaveFocus();
    });
  });

  describe('moving between cells', () => {
    it('moves with the arrow keys, no further than the first empty cell', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="123" />);
      await user.click(cell(4));
      await user.keyboard('{ArrowLeft}');
      expect(cell(3)).toHaveFocus();
      await user.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}');
      expect(cell(1)).toHaveFocus();
      await user.keyboard('{ArrowRight}');
      expect(cell(2)).toHaveFocus();
      await user.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}{ArrowRight}');
      expect(cell(4)).toHaveFocus();
    });

    it('jumps with Home and End', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="123" />);
      await user.click(cell(2));
      await user.keyboard('{End}');
      expect(cell(4)).toHaveFocus();
      await user.keyboard('{Home}');
      expect(cell(1)).toHaveFocus();
    });

    it('reaches the last cell with the arrows once the code is complete', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="123456" />);
      await user.click(cell(1));
      await user.keyboard('{End}');
      expect(cell(6)).toHaveFocus();
      await user.keyboard('{ArrowRight}');
      expect(cell(6)).toHaveFocus();
    });

    it('is a single tab stop: Tab enters at the first empty cell and leaves the code', async () => {
      const user = userEvent.setup();
      render(
        <>
          <button type="button">Before</button>
          <Code defaultValue="12" />
          <button type="button">After</button>
        </>,
      );
      expect(cells().filter((item) => item.tabIndex === 0)).toEqual([cell(3)]);
      await user.tab();
      await user.tab();
      expect(cell(3)).toHaveFocus();
      await user.keyboard('{ArrowLeft}');
      expect(cell(2)).toHaveFocus();
      await user.tab();
      expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
      await user.tab({ shift: true });
      expect(cell(3)).toHaveFocus();
      await user.tab({ shift: true });
      expect(screen.getByRole('button', { name: 'Before' })).toHaveFocus();
    });

    it('sends a press on a cell past the first empty one to that one', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="12" />);
      await user.click(cell(6));
      expect(cell(3)).toHaveFocus();
      await user.keyboard('3');
      expect(code()).toBe('123');
    });

    it('sends focus that lands past the first empty cell back to it', () => {
      render(<Code defaultValue="12" />);
      cell(5).focus();
      expect(cell(3)).toHaveFocus();
    });

    it('focuses the first cell from the label', async () => {
      const user = userEvent.setup();
      render(<Code />);
      await user.click(screen.getByText('Verification code'));
      expect(cell(1)).toHaveFocus();
    });

    it('focuses the first empty cell on mount with autoFocus', () => {
      // eslint-disable-next-line jsx-a11y/no-autofocus -- the prop under test
      render(<Code defaultValue="12" autoFocus />);
      expect(cell(3)).toHaveFocus();
    });
  });

  describe('paste', () => {
    it('spreads a whole code over the cells, whichever cell it is pasted in', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const onComplete = vi.fn();
      render(<Code defaultValue="9" onValueChange={onValueChange} onComplete={onComplete} />);
      await user.click(cell(2));
      await user.paste('123456');
      expect(code()).toBe('123456');
      expect(cell(6)).toHaveFocus();
      expect(onValueChange).toHaveBeenCalledTimes(1);
      expect(onValueChange).toHaveBeenCalledWith('123456');
      expect(onComplete).toHaveBeenCalledTimes(1);
      expect(onComplete).toHaveBeenCalledWith('123456');
    });

    it('keeps only the digits of what is pasted', async () => {
      const user = userEvent.setup();
      render(<Code />);
      await user.click(cell(1));
      await user.paste(' 123-456 ');
      expect(code()).toBe('123456');
    });

    it('cuts a longer code to the number of cells', async () => {
      const user = userEvent.setup();
      const onComplete = vi.fn();
      render(<Code length={4} onComplete={onComplete} />);
      await user.click(cell(1, 4));
      await user.paste('12345678');
      expect(code()).toBe('1234');
      expect(onComplete).toHaveBeenCalledWith('1234');
    });

    it('writes a shorter paste from the focused cell on and moves after it', async () => {
      const user = userEvent.setup();
      const onComplete = vi.fn();
      render(<Code defaultValue="12" onComplete={onComplete} />);
      await user.click(cell(3));
      await user.paste('34');
      expect(code()).toBe('1234');
      expect(cell(5)).toHaveFocus();
      expect(onComplete).not.toHaveBeenCalled();
    });

    it('overwrites from a filled cell on', async () => {
      const user = userEvent.setup();
      render(<Code defaultValue="123456" />);
      await user.click(cell(2));
      await user.paste('00');
      expect(code()).toBe('100456');
      expect(cell(4)).toHaveFocus();
    });

    it('ignores a paste without digits', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Code defaultValue="12" onValueChange={onValueChange} />);
      await user.click(cell(3));
      await user.paste('hello');
      expect(code()).toBe('12');
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  describe('value', () => {
    it('starts from defaultValue, digits only and no longer than the code', () => {
      render(<Code length={4} defaultValue="1a2b3c4d5" />);
      expect(code()).toBe('1234');
    });

    it('works controlled', async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [value, setValue] = useState('12');
        return (
          <>
            <Code value={value} onValueChange={setValue} />
            <output>{value}</output>
            <button type="button" onClick={() => setValue('')}>
              Clear
            </button>
          </>
        );
      }
      render(<Controlled />);
      expect(code()).toBe('12');
      await user.click(cell(3));
      await user.keyboard('34');
      expect(screen.getByRole('status')).toHaveTextContent('1234');
      expect(cell(5)).toHaveFocus();
      await user.click(screen.getByRole('button', { name: 'Clear' }));
      expect(code()).toBe('');
      expect(cells().filter((item) => item.tabIndex === 0)).toEqual([cell(1)]);
    });

    it('does not change when controlled by a parent that keeps the value', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Code value="12" onValueChange={onValueChange} />);
      await user.click(cell(3));
      await user.keyboard('3');
      expect(onValueChange).toHaveBeenCalledWith('123');
      expect(code()).toBe('12');
      expect(cell(3)).toHaveValue('');
    });
  });

  describe('hint and error', () => {
    it('describes the group with the hint', () => {
      render(<Code hint="We sent it to your email." />);
      expect(group()).toHaveAccessibleDescription('We sent it to your email.');
      for (const item of cells()) {
        expect(item).not.toHaveAttribute('aria-invalid');
        expect(item).not.toHaveAttribute('aria-errormessage');
      }
    });

    it('keeps an aria-describedby of the caller before the hint', () => {
      render(
        <>
          <Code hint="We sent it to your email." aria-describedby="extra" />
          <p id="extra">It expires in ten minutes.</p>
        </>,
      );
      expect(group()).toHaveAccessibleDescription('It expires in ten minutes. We sent it to your email.');
    });

    it('replaces the hint with the error, announces it and marks every cell invalid', () => {
      const { rerender } = render(<Code hint="We sent it to your email." />);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();

      rerender(<Code hint="We sent it to your email." error="That code is not valid." />);
      const alert = screen.getByRole('alert');
      expect(alert).toHaveTextContent('That code is not valid.');
      expect(alert).toHaveClass('danger');
      expect(screen.queryByText('We sent it to your email.')).not.toBeInTheDocument();
      expect(group()).toHaveAccessibleDescription('That code is not valid.');
      for (const item of cells()) {
        expect(item).toHaveAttribute('aria-invalid', 'true');
        expect(item).toHaveAttribute('aria-errormessage', alert.id);
      }
    });

    it('can be invalid without a message', () => {
      render(<Code invalid />);
      for (const item of cells()) expect(item).toHaveAttribute('aria-invalid', 'true');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('shows hint icon and support text', () => {
      render(
        <Code hint="Did not get it?" hintSupportText="Resend in 30s" hintIcon={<svg data-testid="icon" />} />,
      );
      expect(screen.getByText('Resend in 30s')).toBeInTheDocument();
      expect(screen.getByTestId('icon')).toBeInTheDocument();
    });
  });

  describe('disabled', () => {
    it('disables every cell, dims label and hint, and takes no input', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<Code disabled defaultValue="12" hint="Not available." onValueChange={onValueChange} />);
      for (const item of cells()) expect(item).toBeDisabled();
      expect(screen.getByText('Verification code').closest('label')).toHaveAttribute('data-disabled');
      expect(screen.getByText('Not available.').parentElement).toHaveAttribute('data-disabled');
      await user.click(cell(3));
      await user.keyboard('3');
      await user.tab();
      expect(code()).toBe('12');
      expect(onValueChange).not.toHaveBeenCalled();
      for (const item of cells()) expect(item).not.toHaveFocus();
    });
  });

  describe('in a form', () => {
    const entriesOf = (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return [...new FormData(event.currentTarget).entries()];
    };

    it('submits the code as one value under its name', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn(entriesOf);
      render(
        <form onSubmit={onSubmit}>
          <Code name="otp" />
          <button type="submit">Verify</button>
        </form>,
      );
      await user.click(cell(1));
      await user.keyboard('123456');
      await user.click(screen.getByRole('button', { name: 'Verify' }));
      expect(onSubmit).toHaveReturnedWith([['otp', '123456']]);
    });

    it('submits nothing without a name, and nothing when disabled', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn(entriesOf);
      render(
        <form onSubmit={onSubmit}>
          <Code defaultValue="123456" />
          <OtpField label="Backup code" name="backup" defaultValue="654321" disabled />
          <button type="submit">Verify</button>
        </form>,
      );
      await user.click(screen.getByRole('button', { name: 'Verify' }));
      expect(onSubmit).toHaveReturnedWith([]);
    });

    it('is invalid until every required digit is there', async () => {
      const user = userEvent.setup();
      render(
        <form aria-label="Verify">
          <Code name="otp" required />
        </form>,
      );
      const form = screen.getByRole<HTMLFormElement>('form');
      for (const item of cells()) expect(item).toBeRequired();
      expect(form.checkValidity()).toBe(false);
      await user.click(cell(1));
      await user.keyboard('12345');
      expect(form.checkValidity()).toBe(false);
      await user.keyboard('6');
      expect(form.checkValidity()).toBe(true);
    });

    it('goes back to the default value on reset', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const onSubmit = vi.fn(entriesOf);
      render(
        <form onSubmit={onSubmit}>
          <Code name="otp" defaultValue="12" onValueChange={onValueChange} />
          <button type="submit">Verify</button>
          <button type="reset">Reset</button>
        </form>,
      );
      await user.click(cell(3));
      await user.keyboard('3456');
      expect(code()).toBe('123456');
      await user.click(screen.getByRole('button', { name: 'Reset' }));
      await waitFor(() => expect(code()).toBe('12'));
      expect(onValueChange).toHaveBeenLastCalledWith('12');
      await user.click(screen.getByRole('button', { name: 'Verify' }));
      expect(onSubmit).toHaveReturnedWith([['otp', '12']]);
    });

    it('asks a controlled parent for the first value on reset', async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [value, setValue] = useState('');
        return (
          <form>
            <Code name="otp" value={value} onValueChange={setValue} />
            <button type="reset">Reset</button>
          </form>
        );
      }
      render(<Controlled />);
      await user.click(cell(1));
      await user.keyboard('123');
      expect(code()).toBe('123');
      await user.click(screen.getByRole('button', { name: 'Reset' }));
      await waitFor(() => expect(code()).toBe(''));
    });

    it('follows a form it is tied to by id', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn(entriesOf);
      render(
        <>
          <form id="verify" onSubmit={onSubmit}>
            <button type="submit">Verify</button>
          </form>
          <Code name="otp" form="verify" defaultValue="111111" />
        </>,
      );
      await user.click(screen.getByRole('button', { name: 'Verify' }));
      expect(onSubmit).toHaveReturnedWith([['otp', '111111']]);
    });
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Code hint="We sent it to your email." />
        <OtpField label="Large code" size="lg" defaultValue="123" />
        <OtpField label="Wrong code" defaultValue="123456" error="That code is not valid." />
        <OtpField label="Disabled code" disabled hint="Not available." />
        <OtpField aria-label="Code without a visible label" length={4} separator={false} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
