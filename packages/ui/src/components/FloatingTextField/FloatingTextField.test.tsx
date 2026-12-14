import { createRef, useState, type FormEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { hintLabelSizes } from '../HintLabel';
import { IconInfo } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { FloatingTextField, floatingTextFieldSizes, floatingTextFieldSurfaces } from './FloatingTextField';

const input = (name: string | RegExp = 'Email') => screen.getByRole<HTMLInputElement>('textbox', { name });
const label = (text = 'Email') => screen.getByText(text).closest('label') as HTMLLabelElement;
/** The FloatingInput box: the root of the atom, a child of the field. */
const box = (name?: string | RegExp) =>
  label(typeof name === 'string' ? name : undefined).closest('div') as HTMLElement;
const field = (name?: string | RegExp) => box(name).parentElement as HTMLElement;
const hint = (text: string) => screen.getByText(text).parentElement as HTMLElement;

describe('FloatingTextField', () => {
  it('renders a native input named by the label inside the box', () => {
    render(<FloatingTextField label="Email" />);
    expect(input().tagName).toBe('INPUT');
    expect(label()).toHaveAttribute('for', input().id);
    expect(box()).toContainElement(label());
    expect(input().id).not.toBe('');
  });

  it('lays out the box and the hint in a column, in that order', () => {
    render(<FloatingTextField label="Email" hint="We never share it." />);
    expect(field().tagName).toBe('DIV');
    expect(field()).toHaveClass('root');
    expect([...field().children]).toEqual([box(), hint('We never share it.')]);
  });

  it('applies defaults: an md input with an md hint, moved in under the round box', () => {
    render(<FloatingTextField label="Email" hint="We never share it." />);
    expect(box()).toHaveClass('md');
    expect(hint('We never share it.')).toHaveClass('md', 'hint');
  });

  it.each(floatingTextFieldSizes)('renders the %s input with the md hint Figma draws', (size) => {
    render(<FloatingTextField label="Email" hint="We never share it." size={size} />);
    expect(box()).toHaveClass(size);
    expect(hint('We never share it.')).toHaveClass('md');
  });

  it.each(hintLabelSizes)('renders the %s hint size', (hintSize) => {
    render(<FloatingTextField label="Email" hint="We never share it." hintSize={hintSize} />);
    expect(hint('We never share it.')).toHaveClass(hintSize);
  });

  it.each(floatingTextFieldSurfaces)('renders the %s surface', (surface) => {
    render(<FloatingTextField label="Email" surface={surface} />);
    if (surface === 'dark') expect(box()).toHaveClass('dark');
    else expect(box()).not.toHaveClass('dark');
  });

  it('passes label support text and the slots of FloatingInput through', () => {
    render(
      <FloatingTextField
        label="Amount"
        labelSupportText="(optional)"
        leftIcon={<IconInfo data-testid="left" />}
        rightIcon={<IconInfo data-testid="right" />}
        secondaryText="USD"
      />,
    );
    expect(input('Amount (optional)')).toBeInTheDocument();
    expect(box('Amount')).toContainElement(screen.getByTestId('left'));
    expect(box('Amount')).toContainElement(screen.getByTestId('right'));
    expect(screen.getByText('USD')).toBeInTheDocument();
  });

  describe('hint and error', () => {
    it('describes the input with the hint', () => {
      render(<FloatingTextField label="Email" hint="We never share it." />);
      expect(input()).toHaveAccessibleDescription('We never share it.');
      expect(input()).not.toHaveAttribute('aria-invalid');
      expect(input()).not.toHaveAttribute('aria-errormessage');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('renders no hint element and no aria-describedby without a hint', () => {
      render(<FloatingTextField label="Email" />);
      expect(input()).not.toHaveAttribute('aria-describedby');
      expect(field().children).toHaveLength(1);
    });

    it('keeps an aria-describedby of the caller before the hint', () => {
      render(
        <>
          <FloatingTextField label="Email" hint="We never share it." aria-describedby="extra" />
          <p id="extra">Use your work address.</p>
        </>,
      );
      expect(input()).toHaveAccessibleDescription('Use your work address. We never share it.');
    });

    it('replaces the hint with the error, announces it and marks the input invalid', () => {
      const { rerender } = render(<FloatingTextField label="Email" hint="We never share it." />);
      const hintId = hint('We never share it.').id;

      rerender(<FloatingTextField label="Email" hint="We never share it." error="Enter a valid address." />);
      const alert = screen.getByRole('alert');
      expect(alert).toHaveTextContent('Enter a valid address.');
      expect(alert).toHaveClass('danger', 'hint');
      // A new element, so the alert is announced when it takes the place of the hint.
      expect(alert.id).not.toBe(hintId);
      expect(screen.queryByText('We never share it.')).not.toBeInTheDocument();
      expect(input()).toBeInvalid();
      expect(input()).toHaveAttribute('aria-invalid', 'true');
      expect(input()).toHaveAttribute('aria-errormessage', alert.id);
      expect(input()).toHaveAccessibleErrorMessage('Enter a valid address.');
      expect(input()).toHaveAccessibleDescription('Enter a valid address.');
    });

    it('goes back to the hint when the error is gone', () => {
      const { rerender } = render(
        <FloatingTextField label="Email" hint="We never share it." error="Required." />,
      );
      rerender(<FloatingTextField label="Email" hint="We never share it." error={null} />);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      expect(input()).toHaveAccessibleDescription('We never share it.');
      expect(input()).not.toHaveAttribute('aria-invalid');
    });

    it('can be invalid without a message, keeping the hint', () => {
      render(<FloatingTextField label="Email" hint="We never share it." invalid />);
      expect(input()).toHaveAttribute('aria-invalid', 'true');
      expect(input()).toHaveAccessibleDescription('We never share it.');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('shows the hint icon and support text', () => {
      render(
        <FloatingTextField
          label="Bio"
          hint="A few words."
          hintSupportText="0/80"
          hintIcon={<IconInfo data-testid="icon" />}
        />,
      );
      expect(input('Bio')).toHaveAccessibleDescription('A few words. 0/80');
      expect(hint('A few words.')).toContainElement(screen.getByTestId('icon'));
    });
  });

  describe('interaction', () => {
    it('focuses the input from the label and takes text', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<FloatingTextField label="Email" onValueChange={onValueChange} />);
      await user.click(screen.getByText('Email'));
      expect(input()).toHaveFocus();
      await user.keyboard('ada');
      expect(input()).toHaveValue('ada');
      expect(onValueChange.mock.calls).toEqual([['a'], ['ad'], ['ada']]);
    });

    it('is reachable with Tab', async () => {
      const user = userEvent.setup();
      render(<FloatingTextField label="Email" hint="We never share it." />);
      await user.tab();
      expect(input()).toHaveFocus();
    });

    it('works uncontrolled from defaultValue', async () => {
      const user = userEvent.setup();
      render(<FloatingTextField label="Email" defaultValue="ada@" />);
      await user.type(input(), 'x.io');
      expect(input()).toHaveValue('ada@x.io');
    });

    it('works controlled, keeping focus when the error appears', async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [value, setValue] = useState('');
        return (
          <FloatingTextField
            label="Email"
            value={value}
            onValueChange={setValue}
            error={value && !value.includes('@') ? 'Enter a valid address.' : undefined}
          />
        );
      }
      render(<Controlled />);
      await user.type(input(), 'ada');
      expect(input()).toHaveValue('ada');
      expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid address.');
      expect(input()).toHaveFocus();
      await user.type(input(), '@x.io');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('does nothing when disabled, and dims the hint', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(
        <FloatingTextField label="Email" hint="We never share it." disabled onValueChange={onValueChange} />,
      );
      expect(input()).toBeDisabled();
      expect(hint('We never share it.')).toHaveAttribute('data-disabled');
      await user.click(screen.getByText('Email'));
      await user.tab();
      await user.keyboard('x');
      expect(input()).not.toHaveFocus();
      expect(onValueChange).not.toHaveBeenCalled();
    });
  });

  it('forwards the ref and native attributes to the input, className and style to the field', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <FloatingTextField
        ref={ref}
        label="Email"
        id="email"
        name="email"
        type="email"
        data-testid="control"
        className="custom"
        style={{ marginTop: 4 }}
      />,
    );
    expect(ref.current).toBe(screen.getByTestId('control'));
    expect(ref.current).toHaveAttribute('id', 'email');
    expect(ref.current).toHaveAttribute('name', 'email');
    expect(ref.current).toHaveAttribute('type', 'email');
    expect(label()).toHaveAttribute('for', 'email');
    expect(field()).toHaveClass('root', 'custom');
    expect(field()).toHaveStyle({ marginTop: '4px' });
  });

  it('submits name and value, validates required and resets with the form', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return [...new FormData(event.currentTarget).entries()];
    });
    render(
      <form onSubmit={onSubmit}>
        <FloatingTextField label="Email" name="email" required />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    expect(input()).toBeRequired();
    expect(input()).toBeInvalid();
    await user.type(input(), 'ada@x.io');
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveReturnedWith([['email', 'ada@x.io']]);
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(input()).toHaveValue('');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <FloatingTextField label="Default" />
        <FloatingTextField label="With hint" labelSupportText="(optional)" hint="A hint." />
        <FloatingTextField label="With error" defaultValue="nope" error="Enter a valid address." />
        <FloatingTextField label="Disabled" hint="Not available." disabled />
        <FloatingTextField label="Large, dark" surface="dark" size="lg" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
