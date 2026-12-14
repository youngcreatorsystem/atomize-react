import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconSearch } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Button } from '../Button';
import { Input, inputButtonSizes, inputSizes, inputSurfaces } from './Input';

const box = () => screen.getByRole('textbox').closest('div') as HTMLElement;

describe('Input', () => {
  it('renders a native text input inside the box', () => {
    render(<Input aria-label="Name" />);
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input.tagName).toBe('INPUT');
    expect(input).toHaveAttribute('type', 'text');
    expect(box()).toContainElement(input);
  });

  it('applies defaults: md, default surface, valid', () => {
    render(<Input aria-label="Name" />);
    expect(box()).toHaveClass('box', 'root', 'md');
    expect(box()).not.toHaveClass('dark');
    expect(box()).not.toHaveClass('withButton');
    expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-invalid');
  });

  it.each(inputSizes)('renders the %s size', (size) => {
    render(<Input aria-label="Name" size={size} />);
    expect(box()).toHaveClass(size);
  });

  it.each(inputSurfaces)('renders the %s surface', (surface) => {
    render(<Input aria-label="Name" surface={surface} />);
    if (surface === 'dark') expect(box()).toHaveClass('dark');
    else expect(box()).not.toHaveClass('dark');
  });

  it('keeps the native type and the native size attribute', () => {
    render(<Input aria-label="Email" type="email" htmlSize={12} />);
    expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email');
    expect(screen.getByRole('textbox')).toHaveAttribute('size', '12');
  });

  it('exposes the invalid state as aria-invalid', () => {
    render(<Input aria-label="Email" invalid />);
    expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('textbox')).toBeInvalid();
  });

  it('always carries a placeholder, so CSS can tell empty from filled', () => {
    const { rerender } = render(<Input aria-label="Name" />);
    expect(screen.getByRole('textbox')).toHaveAttribute('placeholder', ' ');
    rerender(<Input aria-label="Name" placeholder="Ada Lovelace" />);
    expect(screen.getByPlaceholderText('Ada Lovelace')).toBeInTheDocument();
  });

  it('renders icons, image and secondary text', () => {
    render(
      <Input
        aria-label="Amount"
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
    expect(screen.getByRole('textbox', { name: 'Amount' })).toHaveValue('');
  });

  it('renders no empty slots', () => {
    render(<Input aria-label="Name" />);
    expect(box().children).toHaveLength(1);
    expect(box().querySelector('img')).not.toBeInTheDocument();
  });

  it.each(inputSizes)('fits a Button in the button slot to the %s field', (size) => {
    render(<Input aria-label="Code" size={size} button={<Button>Apply</Button>} />);
    expect(box()).toHaveClass('withButton');
    expect(screen.getByRole('button', { name: 'Apply' })).toHaveClass('tertiary', inputButtonSizes[size]);
  });

  it('keeps the variant and size a Button sets itself', () => {
    render(
      <Input
        aria-label="Code"
        button={
          <Button variant="primary" size="xs">
            Apply
          </Button>
        }
      />,
    );
    expect(screen.getByRole('button')).toHaveClass('primary', 'xs');
    expect(screen.getByRole('button')).not.toHaveClass('tertiary');
  });

  it('leaves other content in the button slot untouched', () => {
    render(<Input aria-label="Code" button={<a href="/help">Help</a>} />);
    const link = screen.getByRole('link', { name: 'Help' });
    expect(link).not.toHaveAttribute('size');
    expect(link).not.toHaveAttribute('variant');
  });

  it('puts className on the box, and ref and native attributes on the input', () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <Input
        ref={ref}
        className="custom"
        id="name"
        name="name"
        autoComplete="name"
        aria-label="Name"
        aria-describedby="hint"
        data-testid="control"
      />,
    );
    const input = screen.getByTestId('control');
    expect(ref.current).toBe(input);
    expect(input.tagName).toBe('INPUT');
    expect(input).toHaveAttribute('id', 'name');
    expect(input).toHaveAttribute('name', 'name');
    expect(input).toHaveAttribute('autocomplete', 'name');
    expect(input).toHaveAttribute('aria-describedby', 'hint');
    expect(input).not.toHaveClass('custom');
    expect(box()).toHaveClass('custom', 'box', 'root');
  });

  it('supports a callback ref', () => {
    const ref = vi.fn();
    const { unmount } = render(<Input ref={ref} aria-label="Name" />);
    expect(ref).toHaveBeenCalledWith(screen.getByRole('textbox'));
    unmount();
    expect(ref).toHaveBeenLastCalledWith(null);
  });

  it('works uncontrolled, reporting changes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const onValueChange = vi.fn();
    render(<Input aria-label="Name" defaultValue="Ada" onChange={onChange} onValueChange={onValueChange} />);
    const input = screen.getByRole('textbox');
    expect(input).toHaveValue('Ada');
    await user.type(input, '!');
    expect(input).toHaveValue('Ada!');
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenLastCalledWith('Ada!');
  });

  it('works controlled', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [value, setValue] = useState('');
      return <Input aria-label="Code" value={value} onValueChange={(next) => setValue(next.toUpperCase())} />;
    }
    render(<Controlled />);
    await user.type(screen.getByRole('textbox'), 'abc');
    expect(screen.getByRole('textbox')).toHaveValue('ABC');
  });

  it('stays at the controlled value when the parent does not update it', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Input aria-label="Code" value="fixed" onValueChange={onValueChange} />);
    await user.type(screen.getByRole('textbox'), 'x');
    expect(onValueChange).toHaveBeenCalledWith('fixedx');
    expect(screen.getByRole('textbox')).toHaveValue('fixed');
  });

  it('is reachable with the keyboard, before its button', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Code" button={<Button>Apply</Button>} />);
    await user.tab();
    expect(screen.getByRole('textbox')).toHaveFocus();
    await user.keyboard('42');
    expect(screen.getByRole('textbox')).toHaveValue('42');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Apply' })).toHaveFocus();
  });

  it('focuses the input when any passive part of the box is pressed', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Amount" leftIcon={<IconSearch data-testid="icon" />} secondaryText="USD" />);
    const input = screen.getByRole('textbox');
    await user.click(screen.getByTestId('icon'));
    expect(input).toHaveFocus();
    input.blur();
    await user.click(screen.getByText('USD'));
    expect(input).toHaveFocus();
    input.blur();
    await user.click(box());
    expect(input).toHaveFocus();
  });

  it('keeps focus in the input when the box is pressed while it is focused', async () => {
    const user = userEvent.setup();
    const onBlur = vi.fn();
    render(<Input aria-label="Amount" secondaryText="USD" onBlur={onBlur} />);
    await user.click(screen.getByRole('textbox'));
    await user.click(screen.getByText('USD'));
    expect(screen.getByRole('textbox')).toHaveFocus();
    expect(onBlur).not.toHaveBeenCalled();
  });

  it('lets the button in the box handle its own press', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Input aria-label="Code" button={<Button onClick={onClick}>Apply</Button>} />);
    await user.click(screen.getByRole('button', { name: 'Apply' }));
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('textbox')).not.toHaveFocus();
    expect(screen.getByRole('button', { name: 'Apply' })).toHaveFocus();
  });

  it('leaves presses on interactive content in a slot alone, and ignores other mouse buttons', async () => {
    const user = userEvent.setup();
    render(
      <Input
        aria-label="Password"
        secondaryText="USD"
        rightIcon={
          <a href="#forgot" onClick={(event) => event.preventDefault()}>
            Forgot?
          </a>
        }
      />,
    );
    await user.click(screen.getByRole('link', { name: 'Forgot?' }));
    expect(screen.getByRole('textbox')).not.toHaveFocus();
    await user.pointer({ keys: '[MouseRight]', target: screen.getByText('USD') });
    expect(screen.getByRole('textbox')).not.toHaveFocus();
  });

  it('does not take focus or input when disabled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Input aria-label="Name" disabled secondaryText="USD" onValueChange={onValueChange} />);
    const input = screen.getByRole('textbox');
    expect(input).toBeDisabled();
    await user.click(screen.getByText('USD'));
    await user.tab();
    await user.type(input, 'abc');
    expect(input).not.toHaveFocus();
    expect(input).toHaveValue('');
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('can be focused but not edited when read-only', async () => {
    const user = userEvent.setup();
    render(<Input aria-label="Plan" readOnly defaultValue="Pro" />);
    const input = screen.getByRole('textbox');
    await user.tab();
    expect(input).toHaveFocus();
    await user.keyboard('x');
    expect(input).toHaveValue('Pro');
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
        <Input aria-label="Email" name="email" required defaultValue="ada@example.com" />
        <button type="submit">Send</button>
        <button type="reset">Reset</button>
      </form>,
    );
    const input = screen.getByRole('textbox');
    expect(input).toBeRequired();
    expect(input).toBeValid();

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
        <Input aria-label="Search" leftIcon={<IconSearch />} placeholder="Search" />
        <Input aria-label="Amount" imageSrc="/token.png" secondaryText="USD" defaultValue="12" />
        <Input aria-label="Email" invalid defaultValue="ada@" aria-describedby="email-error" />
        <p id="email-error">Enter a valid email</p>
        <Input aria-label="Company" disabled />
        <Input aria-label="Plan" readOnly defaultValue="Pro" surface="dark" />
        <Input aria-label="Promo code" button={<Button>Apply</Button>} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
