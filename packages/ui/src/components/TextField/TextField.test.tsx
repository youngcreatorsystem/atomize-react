import { createRef, useState, type FormEvent } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { hintLabelSizes } from '../HintLabel';
import { inputLabelSizes } from '../InputLabel';
import { IconInfo } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { TextField, textFieldSizes, textFieldSurfaces } from './TextField';

const input = (name: string | RegExp = 'Email') => screen.getByRole<HTMLInputElement>('textbox', { name });
const label = (text = 'Email') => screen.getByText(text).closest('label') as HTMLLabelElement;
const box = (name?: string | RegExp) => input(name).closest('.box') as HTMLElement;
const field = (name?: string | RegExp) => box(name).parentElement as HTMLElement;

describe('TextField', () => {
  it('renders a native input named by a <label> tied to it', () => {
    render(<TextField label="Email" />);
    expect(input().tagName).toBe('INPUT');
    expect(input()).toHaveAttribute('type', 'text');
    expect(label()).toHaveAttribute('for', input().id);
    expect(input().id).not.toBe('');
  });

  it('lays out label, input and hint in a column, in that order', () => {
    render(<TextField label="Email" hint="We never share it." />);
    expect(field().tagName).toBe('DIV');
    expect(field()).toHaveClass('root');
    expect([...field().children]).toEqual([
      label(),
      box(),
      screen.getByText('We never share it.').parentElement,
    ]);
  });

  it('applies defaults: an md input with md label and hint', () => {
    render(<TextField label="Email" hint="We never share it." />);
    expect(box()).toHaveClass('md');
    expect(label()).toHaveClass('md');
    expect(screen.getByText('We never share it.').parentElement).toHaveClass('md');
  });

  it.each(textFieldSizes)('renders the %s input with the md label and hint Figma draws', (size) => {
    render(<TextField label="Email" hint="We never share it." size={size} />);
    expect(box()).toHaveClass(size);
    expect(label()).toHaveClass('md');
    expect(screen.getByText('We never share it.').parentElement).toHaveClass('md');
  });

  it.each(inputLabelSizes)('renders the %s label size', (labelSize) => {
    render(<TextField label="Email" labelSize={labelSize} />);
    expect(label()).toHaveClass(labelSize);
  });

  it.each(hintLabelSizes)('renders the %s hint size', (hintSize) => {
    render(<TextField label="Email" hint="We never share it." hintSize={hintSize} />);
    expect(screen.getByText('We never share it.').parentElement).toHaveClass(hintSize);
  });

  it.each(textFieldSurfaces)('renders the %s surface', (surface) => {
    render(<TextField label="Email" surface={surface} />);
    if (surface === 'dark') expect(box()).toHaveClass('dark');
    else expect(box()).not.toHaveClass('dark');
  });

  it('renders the label support text and icon as part of the label', () => {
    render(
      <TextField label="Email" labelSupportText="(optional)" labelIcon={<IconInfo data-testid="icon" />} />,
    );
    expect(input('Email (optional)')).toBeInTheDocument();
    expect(label()).toContainElement(screen.getByTestId('icon'));
  });

  it('renders no label element without a label, and takes its name from aria-label', () => {
    render(<TextField aria-label="Search" placeholder="Search…" />);
    expect(input('Search')).toBeInTheDocument();
    expect(document.querySelector('label')).toBeNull();
  });

  it('passes the slots of Input through', () => {
    render(
      <TextField
        label="Amount"
        leftIcon={<IconInfo data-testid="left" />}
        rightIcon={<IconInfo data-testid="right" />}
        secondaryText="USD"
      />,
    );
    expect(box('Amount')).toContainElement(screen.getByTestId('left'));
    expect(box('Amount')).toContainElement(screen.getByTestId('right'));
    expect(screen.getByText('USD')).toBeInTheDocument();
  });

  describe('hint and error', () => {
    it('describes the input with the hint', () => {
      render(<TextField label="Email" hint="We never share it." />);
      expect(input()).toHaveAccessibleDescription('We never share it.');
      expect(input()).not.toHaveAttribute('aria-invalid');
      expect(input()).not.toHaveAttribute('aria-errormessage');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('renders no hint element and no aria-describedby without a hint', () => {
      render(<TextField label="Email" />);
      expect(input()).not.toHaveAttribute('aria-describedby');
      expect(field().children).toHaveLength(2);
    });

    it('keeps an aria-describedby of the caller before the hint', () => {
      render(
        <>
          <TextField label="Email" hint="We never share it." aria-describedby="extra" />
          <p id="extra">Use your work address.</p>
        </>,
      );
      expect(input()).toHaveAccessibleDescription('Use your work address. We never share it.');
    });

    it('replaces the hint with the error, announces it and marks the input invalid', () => {
      const { rerender } = render(<TextField label="Email" hint="We never share it." />);
      const hintId = screen.getByText('We never share it.').parentElement?.id;

      rerender(<TextField label="Email" hint="We never share it." error="Enter a valid address." />);
      const alert = screen.getByRole('alert');
      expect(alert).toHaveTextContent('Enter a valid address.');
      expect(alert).toHaveClass('danger');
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
      const { rerender } = render(<TextField label="Email" hint="We never share it." error="Required." />);
      rerender(<TextField label="Email" hint="We never share it." error="" />);
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
      expect(input()).toHaveAccessibleDescription('We never share it.');
      expect(input()).not.toHaveAttribute('aria-invalid');
      expect(input()).not.toHaveAttribute('aria-errormessage');
    });

    it('can be invalid without a message, keeping the hint', () => {
      render(<TextField label="Email" hint="We never share it." invalid />);
      expect(input()).toHaveAttribute('aria-invalid', 'true');
      expect(input()).toHaveAccessibleDescription('We never share it.');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('keeps an aria-errormessage of the caller while it has no error of its own', () => {
      render(
        <>
          <TextField label="Email" invalid aria-errormessage="summary" />
          <p id="summary" role="alert">
            Fix the email.
          </p>
        </>,
      );
      expect(input()).toHaveAttribute('aria-errormessage', 'summary');
    });

    it('shows the hint icon and support text, with the hint and with the error', () => {
      const { rerender } = render(
        <TextField
          label="Bio"
          hint="A few words."
          hintSupportText="0/80"
          hintIcon={<IconInfo data-testid="icon" />}
        />,
      );
      expect(input('Bio')).toHaveAccessibleDescription('A few words. 0/80');
      expect(screen.getByTestId('icon')).toBeInTheDocument();

      rerender(
        <TextField
          label="Bio"
          hint="A few words."
          error="Too long."
          hintSupportText="92/80"
          hintIcon={<IconInfo data-testid="icon" />}
        />,
      );
      expect(screen.getByRole('alert')).toHaveTextContent('Too long. 92/80');
      expect(screen.getByRole('alert')).toContainElement(screen.getByTestId('icon'));
    });

    it('shows support text on its own, e.g. a counter', () => {
      render(<TextField label="Bio" hintSupportText="0/80" />);
      expect(input('Bio')).toHaveAccessibleDescription('0/80');
    });
  });

  describe('interaction', () => {
    it('focuses the input from the label and takes text', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      const onChange = vi.fn();
      render(<TextField label="Email" onValueChange={onValueChange} onChange={onChange} />);
      await user.click(screen.getByText('Email'));
      expect(input()).toHaveFocus();
      await user.keyboard('ada');
      expect(input()).toHaveValue('ada');
      expect(onValueChange.mock.calls).toEqual([['a'], ['ad'], ['ada']]);
      expect(onChange).toHaveBeenCalledTimes(3);
    });

    it('is reachable with Tab', async () => {
      const user = userEvent.setup();
      render(<TextField label="Email" hint="We never share it." />);
      await user.tab();
      expect(input()).toHaveFocus();
    });

    it('works uncontrolled from defaultValue', async () => {
      const user = userEvent.setup();
      render(<TextField label="Email" defaultValue="ada@" />);
      await user.type(input(), 'x.io');
      expect(input()).toHaveValue('ada@x.io');
    });

    it('works controlled', async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [value, setValue] = useState('');
        return (
          <TextField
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
      // The input is still the same element, with focus, after the error appears.
      expect(input()).toHaveFocus();
      await user.type(input(), '@x.io');
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });

    it('stays as it is when controlled by a parent that keeps the value', async () => {
      const user = userEvent.setup();
      render(<TextField label="Email" value="fixed" onValueChange={() => {}} />);
      await user.type(input(), 'x');
      expect(input()).toHaveValue('fixed');
    });

    it('does nothing when disabled, and dims label and hint', async () => {
      const user = userEvent.setup();
      const onValueChange = vi.fn();
      render(<TextField label="Email" hint="We never share it." disabled onValueChange={onValueChange} />);
      expect(input()).toBeDisabled();
      expect(label()).toHaveAttribute('data-disabled');
      expect(screen.getByText('We never share it.').parentElement).toHaveAttribute('data-disabled');
      await user.click(screen.getByText('Email'));
      await user.tab();
      await user.keyboard('x');
      expect(input()).not.toHaveFocus();
      expect(onValueChange).not.toHaveBeenCalled();
    });

    it('does not dim label and hint when enabled', () => {
      render(<TextField label="Email" hint="We never share it." />);
      expect(label()).not.toHaveAttribute('data-disabled');
      expect(screen.getByText('We never share it.').parentElement).not.toHaveAttribute('data-disabled');
    });
  });

  it('forwards the ref and native attributes to the input, className and style to the field', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <TextField
        ref={ref}
        label="Email"
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        data-testid="control"
        className="custom"
        style={{ marginTop: 4 }}
      />,
    );
    expect(ref.current).toBe(screen.getByTestId('control'));
    expect(ref.current).toHaveAttribute('id', 'email');
    expect(ref.current).toHaveAttribute('name', 'email');
    expect(ref.current).toHaveAttribute('type', 'email');
    expect(ref.current).toHaveAttribute('autocomplete', 'email');
    expect(label()).toHaveAttribute('for', 'email');
    expect(field()).toHaveClass('root', 'custom');
    expect(field()).toHaveStyle({ marginTop: '4px' });
    expect(box()).not.toHaveClass('custom');
  });

  it('gives every instance its own ids', () => {
    render(
      <>
        <TextField label="First" hint="One" />
        <TextField label="Second" hint="Two" />
      </>,
    );
    expect(input('First').id).not.toBe(input('Second').id);
    expect(input('First')).toHaveAccessibleDescription('One');
    expect(input('Second')).toHaveAccessibleDescription('Two');
  });

  it('submits name and value, validates required and resets with the form', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn((event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      return [...new FormData(event.currentTarget).entries()];
    });
    render(
      <form onSubmit={onSubmit}>
        <TextField label="Email" name="email" required defaultValue="" />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    expect(input()).toBeRequired();
    expect(input()).toBeInvalid();
    await user.type(input(), 'ada@x.io');
    expect(input()).toBeValid();
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(onSubmit).toHaveReturnedWith([['email', 'ada@x.io']]);
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(input()).toHaveValue('');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <TextField label="Default" />
        <TextField label="With hint" labelSupportText="(optional)" hint="A hint." hintSupportText="0/80" />
        <TextField label="With error" defaultValue="nope" error="Enter a valid address." />
        <TextField label="Disabled" hint="Not available." disabled />
        <TextField aria-label="No visible label" surface="dark" size="lg" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
