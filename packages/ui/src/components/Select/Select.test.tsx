import { createRef, useState } from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { IconSearch, IconUser } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Tag } from '../Tag';
import { Select, selectAligns, selectSides, selectSizes, selectVariants, type SelectProps } from './Select';

/**
 * jsdom has no layout, no ResizeObserver and no pointer capture. Radix needs
 * the first two to place the list and the last to open it with the pointer.
 */
class ResizeObserverStub implements ResizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {}
  observe() {
    this.callback([], this);
  }
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
  Element.prototype.hasPointerCapture = () => false;
  Element.prototype.releasePointerCapture = () => {};
  Element.prototype.scrollIntoView = () => {};
});

function Networks(props: SelectProps) {
  return (
    <Select aria-label="Network" placeholder="Select option" {...props}>
      <Select.Item value="ethereum">Ethereum</Select.Item>
      <Select.Item value="polygon" description="Layer 2" right={<Tag size="sm">New</Tag>}>
        Polygon
      </Select.Item>
      <Select.Item value="solana" disabled>
        Solana
      </Select.Item>
      <Select.Item value="base" leftIcon={<IconUser />}>
        Base
      </Select.Item>
    </Select>
  );
}

/**
 * While the list is open Radix hides the rest of the page, the trigger
 * included, from assistive technology; in a form the hidden native `<select>`
 * is a combobox too. The trigger is the button.
 */
const trigger = () => {
  const button = screen
    .getAllByRole('combobox', { hidden: true })
    .find((element) => element.tagName === 'BUTTON');
  if (!button) throw new Error('No select trigger in the document');
  return button;
};
const option = (name: string) => screen.getByRole('option', { name });

describe('Select', () => {
  it('renders a closed combobox button with the placeholder', () => {
    render(<Networks />);
    const select = screen.getByRole('combobox', { name: 'Network' });
    expect(select.tagName).toBe('BUTTON');
    expect(select).toHaveAttribute('type', 'button');
    expect(select).toHaveAttribute('aria-expanded', 'false');
    expect(select).toHaveAttribute('data-placeholder');
    expect(select).toHaveTextContent('Select option');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('defaults to the md size and the default variant, with a chevron', () => {
    render(<Networks />);
    expect(trigger()).toHaveClass('box', 'root', 'md', 'trigger');
    expect(trigger()).not.toHaveClass('dark', 'focus', 'primaryLight');
    expect(trigger().parentElement).toHaveClass('root');
    expect(trigger().parentElement).not.toHaveClass('fullWidth');
    expect(trigger().querySelector('svg')).toBeInTheDocument();
  });

  it.each(selectSizes)('applies the %s size', (size) => {
    render(<Networks size={size} />);
    expect(trigger()).toHaveClass(size);
  });

  it.each(selectVariants)('applies the %s variant', (variant) => {
    render(<Networks variant={variant} />);
    const classes = { default: 'trigger', dark: 'dark', focus: 'focus', 'primary-light': 'primaryLight' };
    expect(trigger()).toHaveClass(classes[variant]);
  });

  it('stretches with fullWidth', () => {
    render(<Networks fullWidth />);
    expect(trigger().parentElement).toHaveClass('fullWidth');
  });

  it('renders the icon, image, secondary text and right icon slots', () => {
    const { rerender } = render(
      <Networks
        defaultValue="ethereum"
        leftIcon={<IconUser data-testid="left" />}
        imageSrc="/eth.png"
        secondaryText="ETH"
        rightIcon={<IconSearch data-testid="right" />}
      />,
    );
    expect(screen.getByTestId('left').parentElement).toHaveClass('left');
    expect(trigger().querySelector('img')).toHaveAttribute('src', '/eth.png');
    expect(trigger().querySelector('img')).toHaveAttribute('alt', '');
    expect(screen.getByText('ETH')).toHaveClass('secondaryText');
    expect(trigger()).toHaveTextContent('Ethereum ETH');
    expect(screen.getByTestId('right').parentElement).toHaveClass('right');
    expect(screen.getByTestId('right').parentElement).toHaveAttribute('aria-hidden', 'true');

    rerender(<Networks rightIcon={null} />);
    expect(trigger().querySelector('svg')).not.toBeInTheDocument();
  });

  it('shows the selected option in the trigger', () => {
    render(<Networks defaultValue="polygon" />);
    expect(trigger()).toHaveTextContent('Polygon');
    expect(trigger()).not.toHaveTextContent('Layer 2');
    expect(trigger()).not.toHaveAttribute('data-placeholder');
  });

  it('forwards ref and attributes to the trigger, className and style to the root', () => {
    const ref = createRef<HTMLButtonElement>();
    render(
      <Select
        ref={ref}
        aria-label="Network"
        id="network"
        data-testid="select"
        className="wide"
        style={{ margin: 4 }}
      >
        <Select.Item value="ethereum">Ethereum</Select.Item>
      </Select>,
    );
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
    expect(ref.current).toBe(trigger());
    expect(trigger()).toHaveAttribute('id', 'network');
    expect(trigger()).toHaveAttribute('data-testid', 'select');
    expect(trigger()).not.toHaveClass('wide');
    expect(trigger().parentElement).toHaveClass('root', 'wide');
    expect(trigger().parentElement).toHaveStyle({ margin: '4px' });
  });

  it('opens on click, in a portal, with the options as list rows', async () => {
    const user = userEvent.setup();
    const { container } = render(<Networks />);
    await user.click(trigger());
    const list = screen.getByRole('listbox', { name: 'Network' });
    expect(container).not.toContainElement(list);
    expect(list).toHaveClass('surface', 'content');
    expect(trigger()).toHaveAttribute('aria-expanded', 'true');
    expect(trigger()).toHaveAttribute('aria-controls', list.id);
    expect(screen.getAllByRole('option')).toHaveLength(4);
    expect(option('Polygon')).toHaveClass('root', 'md', 'menu', 'interactive');
    expect(option('Polygon')).toHaveTextContent('Polygon Layer 2 New');
    expect(option('Solana')).toHaveAttribute('aria-disabled', 'true');
  });

  it.each(['{Enter}', ' ', '{ArrowDown}', '{ArrowUp}'])('opens with %s from the keyboard', async (key) => {
    const user = userEvent.setup();
    render(<Networks />);
    await user.tab();
    expect(trigger()).toHaveFocus();
    await user.keyboard(key);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await waitFor(() => expect(option('Ethereum')).toHaveFocus());
  });

  it('focuses the selected option when it opens', async () => {
    const user = userEvent.setup();
    render(<Networks defaultValue="base" />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(option('Base')).toHaveFocus());
    expect(option('Base')).toHaveAttribute('data-state', 'checked');
    expect(option('Base')).toHaveAttribute('aria-selected', 'true');
    expect(option('Ethereum')).toHaveAttribute('data-state', 'unchecked');
  });

  it('moves through the options with the arrow keys, skipping disabled ones', async () => {
    const user = userEvent.setup();
    render(<Networks />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(option('Ethereum')).toHaveFocus());
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(option('Polygon')).toHaveFocus());
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(option('Base')).toHaveFocus());
    await user.keyboard('{ArrowUp}');
    await waitFor(() => expect(option('Polygon')).toHaveFocus());
    await user.keyboard('{End}');
    await waitFor(() => expect(option('Base')).toHaveFocus());
    await user.keyboard('{Home}');
    await waitFor(() => expect(option('Ethereum')).toHaveFocus());
  });

  it('jumps to the option that starts with the typed letters while open', async () => {
    const user = userEvent.setup();
    render(<Networks />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(option('Ethereum')).toHaveFocus());
    await user.keyboard('b');
    await waitFor(() => expect(option('Base')).toHaveFocus());
  });

  it('selects the option that starts with the typed letters while closed', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Networks onValueChange={onValueChange} />);
    await user.tab();
    await user.keyboard('p');
    expect(onValueChange).toHaveBeenCalledWith('polygon');
    expect(trigger()).toHaveTextContent('Polygon');
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('selects with Enter, closes and gives focus back to the trigger', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Networks onValueChange={onValueChange} />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(option('Ethereum')).toHaveFocus());
    await user.keyboard('{ArrowDown}');
    await waitFor(() => expect(option('Polygon')).toHaveFocus());
    await user.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledTimes(1);
    expect(onValueChange).toHaveBeenCalledWith('polygon');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger()).toHaveFocus();
    expect(trigger()).toHaveTextContent('Polygon');
  });

  it('selects with a click', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Networks onValueChange={onValueChange} />);
    await user.click(trigger());
    await user.click(option('Base'));
    expect(onValueChange).toHaveBeenCalledWith('base');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger()).toHaveTextContent('Base');
  });

  it('does not select a disabled option', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Networks onValueChange={onValueChange} />);
    await user.click(trigger());
    await user.click(option('Solana'));
    expect(onValueChange).not.toHaveBeenCalled();
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('closes with Escape without changing the value', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(<Networks defaultValue="ethereum" onValueChange={onValueChange} />);
    await user.tab();
    await user.keyboard('{Enter}');
    await waitFor(() => expect(option('Ethereum')).toHaveFocus());
    await user.keyboard('{ArrowDown}');
    await user.keyboard('{Escape}');
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(onValueChange).not.toHaveBeenCalled();
    expect(trigger()).toHaveFocus();
    expect(trigger()).toHaveTextContent('Ethereum');
  });

  it('can be controlled', async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    function Controlled() {
      const [value, setValue] = useState('ethereum');
      return (
        <>
          <Networks
            value={value}
            onValueChange={(next) => {
              onValueChange(next);
              setValue(next);
            }}
          />
          <button type="button" onClick={() => setValue('base')}>
            Use Base
          </button>
        </>
      );
    }
    render(<Controlled />);
    expect(trigger()).toHaveTextContent('Ethereum');
    await user.click(trigger());
    await user.click(option('Polygon'));
    expect(onValueChange).toHaveBeenCalledWith('polygon');
    await waitFor(() => expect(trigger()).toHaveTextContent('Polygon'));
    await user.click(screen.getByRole('button', { name: 'Use Base' }));
    expect(trigger()).toHaveTextContent('Base');
  });

  it('keeps the value when the controlled state does not follow', async () => {
    const user = userEvent.setup();
    render(<Networks value="ethereum" />);
    await user.click(trigger());
    await user.click(option('Base'));
    await waitFor(() => expect(screen.queryByRole('listbox')).not.toBeInTheDocument());
    expect(trigger()).toHaveTextContent('Ethereum');
  });

  it('controls and reports the open state', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    const { rerender } = render(<Networks open={false} onOpenChange={onOpenChange} />);
    await user.click(trigger());
    expect(onOpenChange).toHaveBeenCalledWith(true);
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    rerender(<Networks open onOpenChange={onOpenChange} />);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('starts open with defaultOpen', () => {
    render(<Networks defaultOpen />);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
  });

  it('does not open when disabled', async () => {
    const user = userEvent.setup();
    render(<Networks disabled label="Network" hint="Where the funds go" aria-label={undefined} />);
    expect(trigger()).toBeDisabled();
    expect(trigger()).toHaveAttribute('data-disabled');
    await user.click(trigger());
    await user.tab();
    expect(trigger()).not.toHaveFocus();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
    expect(screen.getByText('Network').closest('label')).toHaveAttribute('data-disabled');
    expect(screen.getByText('Where the funds go').parentElement).toHaveAttribute('data-disabled');
  });

  it('marks the trigger invalid', () => {
    const { rerender } = render(<Networks />);
    expect(trigger()).not.toHaveAttribute('aria-invalid');
    rerender(<Networks invalid />);
    expect(trigger()).toHaveAttribute('aria-invalid', 'true');
  });

  describe('label, hint and error', () => {
    it('names the trigger and the list with the label', async () => {
      const user = userEvent.setup();
      render(<Networks aria-label={undefined} label="Network" labelSupportText="(optional)" />);
      const select = screen.getByRole('combobox', { name: 'Network (optional)' });
      const label = screen.getByText('Network').closest('label');
      expect(label).toHaveAttribute('for', select.id);
      await user.click(select);
      expect(screen.getByRole('listbox', { name: 'Network (optional)' })).toBeInTheDocument();
    });

    it('describes the trigger with the hint', () => {
      render(<Networks hint="Where the funds go" aria-describedby="more" />);
      const hint = screen.getByText('Where the funds go').parentElement as HTMLElement;
      expect(trigger().getAttribute('aria-describedby')).toBe(`more ${hint.id}`);
      expect(trigger()).toHaveAccessibleDescription('Where the funds go');
      expect(trigger()).not.toHaveAttribute('aria-invalid');
      expect(hint).not.toHaveAttribute('role');
    });

    it('replaces the hint with the error and marks the trigger invalid', () => {
      render(<Networks hint="Where the funds go" error="Pick a network" />);
      expect(screen.queryByText('Where the funds go')).not.toBeInTheDocument();
      const error = screen.getByRole('alert');
      expect(error).toHaveTextContent('Pick a network');
      expect(error).toHaveClass('danger');
      expect(trigger()).toHaveAttribute('aria-invalid', 'true');
      expect(trigger()).toHaveAttribute('aria-errormessage', error.id);
      expect(trigger()).toHaveAttribute('aria-describedby', error.id);
    });

    it('renders no label and no hint by default', () => {
      render(<Networks />);
      const root = trigger().parentElement as HTMLElement;
      expect(root.querySelector('label')).not.toBeInTheDocument();
      expect(root.children).toHaveLength(1);
    });
  });

  describe('in a form', () => {
    it('submits the value under its name', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        return Object.fromEntries(new FormData(event.currentTarget));
      });
      render(
        <form onSubmit={onSubmit}>
          <Networks name="network" defaultValue="ethereum" />
          <button type="submit">Save</button>
        </form>,
      );
      await user.click(screen.getByRole('button', { name: 'Save' }));
      expect(onSubmit).toHaveReturnedWith({ network: 'ethereum' });
      await user.click(trigger());
      await user.click(option('Base'));
      await user.click(screen.getByRole('button', { name: 'Save' }));
      expect(onSubmit).toHaveLastReturnedWith({ network: 'base' });
    });

    it('goes back to the initial value when the form is reset', async () => {
      const user = userEvent.setup();
      render(
        <form>
          <Networks name="network" defaultValue="ethereum" />
          <button type="reset">Reset</button>
        </form>,
      );
      await user.click(trigger());
      await user.click(option('Base'));
      await waitFor(() => expect(trigger()).toHaveTextContent('Base'));
      await user.click(screen.getByRole('button', { name: 'Reset' }));
      await waitFor(() => expect(trigger()).toHaveTextContent('Ethereum'));
    });

    it('blocks the submission while a required select is empty', async () => {
      const user = userEvent.setup();
      const onSubmit = vi.fn((event: React.FormEvent<HTMLFormElement>) => event.preventDefault());
      const { container } = render(
        <form onSubmit={onSubmit}>
          <Networks name="network" required />
          <button type="submit">Save</button>
        </form>,
      );
      expect(trigger()).toHaveAttribute('aria-required', 'true');
      const native = container.querySelector('select') as HTMLSelectElement;
      expect(native).toBeRequired();
      expect(native).toHaveAttribute('aria-hidden', 'true');
      expect(native.checkValidity()).toBe(false);
      await user.click(screen.getByRole('button', { name: 'Save' }));
      expect(onSubmit).not.toHaveBeenCalled();
      await user.click(trigger());
      await user.click(option('Polygon'));
      await waitFor(() => expect(native.checkValidity()).toBe(true));
      await user.click(screen.getByRole('button', { name: 'Save' }));
      expect(onSubmit).toHaveBeenCalledTimes(1);
    });

    it('does not submit a disabled select', () => {
      const { container } = render(
        <form>
          <Networks name="network" defaultValue="ethereum" disabled />
        </form>,
      );
      const form = container.querySelector('form') as HTMLFormElement;
      expect(Object.fromEntries(new FormData(form))).toEqual({});
    });
  });

  it.each(selectSides)('opens on the %s side', (side) => {
    render(<Networks defaultOpen side={side} />);
    expect(screen.getByRole('listbox')).toHaveAttribute('data-side', side);
  });

  it.each(selectAligns)('aligns to the %s', (align) => {
    render(<Networks defaultOpen align={align} />);
    expect(screen.getByRole('listbox')).toHaveAttribute('data-align', align);
  });

  it('forwards ref, className and attributes to an option', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Select aria-label="Network" defaultOpen>
        <Select.Item ref={ref} value="ethereum" className="row" data-testid="eth">
          Ethereum
        </Select.Item>
      </Select>,
    );
    expect(ref.current).toBe(screen.getByTestId('eth'));
    expect(ref.current).toHaveClass('root', 'menu', 'row');
    expect(ref.current).toHaveAttribute('role', 'option');
  });

  it('portals into the given container', () => {
    const host = document.createElement('div');
    document.body.append(host);
    render(<Networks defaultOpen container={host} />);
    expect(within(host).getByRole('listbox')).toBeInTheDocument();
    host.remove();
  });

  it('carries the theme of its provider into the portal', () => {
    render(
      <ThemeProvider theme="dark">
        <Networks defaultOpen />
      </ThemeProvider>,
    );
    expect(screen.getByRole('listbox')).toHaveAttribute('data-az-theme', 'dark');
  });

  it('has no accessibility violations while closed', async () => {
    const { container } = render(
      <>
        <Networks />
        <Networks aria-label={undefined} label="Network" hint="Where the funds go" defaultValue="base" />
        <Networks aria-label={undefined} label="Network" error="Pick a network" />
        <Networks disabled />
      </>,
    );
    await expectNoA11yViolations(container);
  });

  it('has no accessibility violations while open', async () => {
    const user = userEvent.setup();
    const { baseElement } = render(
      <Networks aria-label={undefined} label="Network" defaultValue="polygon" />,
    );
    await user.click(trigger());
    await expectNoA11yViolations(baseElement);
  });

  it('has no accessibility violations while open and named with aria-label', async () => {
    const user = userEvent.setup();
    const { baseElement } = render(<Networks />);
    await user.click(trigger());
    await expectNoA11yViolations(baseElement);
  });
});
