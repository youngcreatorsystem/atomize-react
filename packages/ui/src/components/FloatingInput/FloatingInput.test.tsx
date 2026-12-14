import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconSearch } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Button } from '../Button';
import { FloatingInput, floatingInputSizes, floatingInputSurfaces } from './FloatingInput';

const box = () => screen.getByRole('textbox').closest('div') as HTMLElement;

describe('FloatingInput', () => {
  it('renders a native input named by a real label', () => {
    render(<FloatingInput label="Email" />);
    const input = screen.getByRole('textbox', { name: 'Email' });
    const label = screen.getByText('Email').closest('label');
    expect(input.tagName).toBe('INPUT');
    expect(input).toHaveAttribute('type', 'text');
    expect(label).toHaveAttribute('for', input.id);
    expect(input.id).not.toBe('');
    expect(box()).toContainElement(label);
  });

  it('uses the id it is given for the label', () => {
    render(<FloatingInput label="Email" id="email" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('id', 'email');
    expect(screen.getByText('Email').closest('label')).toHaveAttribute('for', 'email');
  });

  it('gives every instance its own id', () => {
    render(
      <>
        <FloatingInput label="First name" />
        <FloatingInput label="Last name" />
      </>,
    );
    const first = screen.getByRole('textbox', { name: 'First name' });
    const last = screen.getByRole('textbox', { name: 'Last name' });
    expect(first.id).not.toBe(last.id);
  });

  it('applies defaults: md, default surface, valid', () => {
    render(<FloatingInput label="Email" />);
    expect(box()).toHaveClass('root', 'md');
    expect(box()).not.toHaveClass('dark');
    expect(box()).not.toHaveClass('withButton');
    expect(box()).not.toHaveClass('multiline');
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });

  it.each(floatingInputSizes)('renders the %s size', (size) => {
    render(<FloatingInput label="Email" size={size} />);
    expect(box()).toHaveClass(size);
  });

  it.each(floatingInputSurfaces)('renders the %s surface', (surface) => {
    render(<FloatingInput label="Email" surface={surface} />);
    if (surface === 'dark') expect(box()).toHaveClass('dark');
    else expect(box()).not.toHaveClass('dark');
  });

  it('exposes the invalid state as aria-invalid', () => {
    render(<FloatingInput label="Email" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
  });

  it('always carries a placeholder, so CSS can tell empty from filled', () => {
    const { rerender } = render(<FloatingInput label="Email" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', ' ');
    rerender(<FloatingInput label="Email" placeholder="you@example.com" />);
    expect(screen.getByPlaceholderText('you@example.com')).toBeInTheDocument();
  });

  it('adds the label support text to the accessible name', () => {
    render(<FloatingInput label="Phone" labelSupportText="(optional)" />);
    expect(screen.getByRole('textbox', { name: 'Phone (optional)' })).toBeInTheDocument();
  });

  it('renders icons, image and secondary text', () => {
    render(
      <FloatingInput
        label="Amount"
        leftIcon={<IconSearch data-testid="left" />}
        rightIcon={<IconSearch data-testid="right" />}
        imageSrc="/token.png"
        secondaryText="USD"
      />,
    );
    expect(screen.getByTestId('left')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('right')).toBeInTheDocument();
    expect(box().querySelector('img')).toHaveAttribute('src', '/token.png');
    expect(box().querySelector('img')).toHaveAttribute('alt', '');
    expect(screen.getByText('USD')).toBeInTheDocument();
    expect(screen.getByRole('textbox', { name: 'Amount' })).toBeInTheDocument();
  });

  it('renders no empty slots', () => {
    render(<FloatingInput label="Email" />);
    expect(box().children).toHaveLength(1);
    expect(box().querySelector('img')).not.toBeInTheDocument();
  });

  it.each(floatingInputSizes)('fits a Button in the button slot to the %s field', (size) => {
    render(<FloatingInput label="Email" size={size} button={<Button>Subscribe</Button>} />);
    expect(box()).toHaveClass('withButton');
    expect(screen.getByRole('button', { name: 'Subscribe' })).toHaveClass('tertiary', size);
  });

  it('keeps the variant and size a Button sets itself', () => {
    render(
      <FloatingInput
        label="Email"
        button={
          <Button variant="primary" size="sm">
            Subscribe
          </Button>
        }
      />,
    );
    expect(screen.getByRole('button')).toHaveClass('primary', 'sm');
    expect(screen.getByRole('button')).not.toHaveClass('tertiary');
  });

  it('puts className on the box, and ref and native attributes on the input', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <FloatingInput
        ref={ref}
        label="Email"
        className="custom"
        name="email"
        type="email"
        autoComplete="email"
        htmlSize={24}
        aria-describedby="hint"
      />,
    );
    const input = screen.getByRole('textbox');
    expect(ref.current).toBe(input);
    expect(input).toHaveAttribute('name', 'email');
    expect(input).toHaveAttribute('type', 'email');
    expect(input).toHaveAttribute('autocomplete', 'email');
    expect(input).toHaveAttribute('size', '24');
    expect(input).toHaveAttribute('aria-describedby', 'hint');
    expect(input).not.toHaveClass('custom');
    expect(box()).toHaveClass('custom', 'root');
  });

  it('works uncontrolled, reporting changes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(
      <FloatingInput label="Name" defaultValue="Ada" onChange={onChange} onValueChange={onValueChange} />,
    );
    const input = screen.getByRole('textbox');
    await user.type(input, '!');
    expect(input).toHaveValue('Ada!');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenLastCalledWith('Ada!');
  });

  it('works controlled', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState('');
      return (
        <FloatingInput label="Code" value={value} onValueChange={(next) => setValue(next.toUpperCase())} />
      );
    }
    render(<Controlled />);
    await user.type(screen.getByRole('textbox'), 'abc');
    expect(screen.getByRole('textbox')).toHaveValue('ABC');
  });

  it('is reachable with the keyboard, before its button', async () => {
    const user = userEvent.setup();
    render(<FloatingInput label="Email" button={<Button>Subscribe</Button>} />);
    await user.tab();
    expect(screen.getByRole('textbox')).toHaveFocus();
    await user.keyboard('a@b.co');
    expect(screen.getByRole('textbox')).toHaveValue('a@b.co');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Subscribe' })).toHaveFocus();
  });

  it('focuses the input when the label, an icon or the box is pressed', async () => {
    const user = userEvent.setup();
    render(<FloatingInput label="Search" leftIcon={<IconSearch data-testid="icon" />} />);
    const input = screen.getByRole('textbox');
    await user.click(screen.getByText('Search'));
    expect(input).toHaveFocus();
    input.blur();
    await user.click(screen.getByTestId('icon'));
    expect(input).toHaveFocus();
    input.blur();
    await user.click(box());
    expect(input).toHaveFocus();
  });

  it('keeps focus in the input when its label is pressed while it is focused', async () => {
    const user = userEvent.setup();
    const onBlur = vi.fn();
    render(<FloatingInput label="Search" onBlur={onBlur} />);
    await user.click(screen.getByRole('textbox'));
    await user.click(screen.getByText('Search'));
    expect(screen.getByRole('textbox')).toHaveFocus();
    expect(onBlur).not.toHaveBeenCalled();
  });

  it('lets the button in the box handle its own press', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<FloatingInput label="Email" button={<Button onClick={onClick}>Subscribe</Button>} />);
    await user.click(screen.getByRole('button', { name: 'Subscribe' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('textbox')).not.toHaveFocus();
  });

  it('does not take focus or input when disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<FloatingInput label="Email" disabled onValueChange={onValueChange} />);
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
    await user.click(screen.getByText('Email'));
    await user.click(box());
    await user.tab();
    await user.type(input, 'abc');
    expect(input).not.toHaveFocus();
    expect(input).toHaveValue('');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('can be focused but not edited when read-only', async () => {
    const user = userEvent.setup();
    render(<FloatingInput label="Plan" readOnly defaultValue="Pro" />);
    await user.tab();
    expect(screen.getByRole('textbox')).toHaveFocus();
    await user.keyboard('x');
    expect(screen.getByRole('textbox')).toHaveValue('Pro');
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
        <FloatingInput label="Email" name="email" required defaultValue="ada@example.com" />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    const input = screen.getByRole('textbox');
    expect(input).toBeRequired();
    await user.clear(input);
    expect(input).toBeInvalid();
    await user.type(input, 'grace@example.com');
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(submitted?.get('email')).toBe('grace@example.com');
    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(input).toHaveValue('ada@example.com');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <FloatingInput label="Search" leftIcon={<IconSearch />} />
        <FloatingInput label="Amount" labelSupportText="(USD)" secondaryText="USD" defaultValue="12" />
        <FloatingInput label="Email" invalid defaultValue="ada@" aria-describedby="email-error" />
        <p id="email-error">Enter a valid email</p>
        <FloatingInput label="Company" disabled />
        <FloatingInput label="Plan" readOnly defaultValue="Pro" surface="dark" size="lg" />
        <FloatingInput label="Newsletter" button={<Button>Subscribe</Button>} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
