import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { BrowserWindow } from './BrowserWindow';

const chrome = (root: HTMLElement) => root.querySelector<HTMLElement>('.chrome') as HTMLElement;

describe('BrowserWindow', () => {
  it('renders a figure captioned by the address Figma writes', () => {
    render(<BrowserWindow />);
    const figure = screen.getByRole('figure', { name: 'yoursite.com' });
    expect(figure.tagName).toBe('FIGURE');
    expect(figure).toHaveClass('root');
    expect(figure.querySelector('figcaption')).toHaveTextContent('yoursite.com');
  });

  it('shows the address in the bar and in the caption', () => {
    render(<BrowserWindow url="atomizedesign.com/pricing" />);
    const figure = screen.getByRole('figure', { name: 'atomizedesign.com/pricing' });
    const address = within(figure).getByDisplayValue('atomizedesign.com/pricing');
    expect(address.closest('.address')).toHaveClass('md');
    expect(address.closest('.address')?.querySelectorAll('svg')).toHaveLength(2);
  });

  it('has no caption without an address', () => {
    render(<BrowserWindow url="" data-testid="window" />);
    const root = screen.getByTestId('window');
    expect(root.querySelector('figcaption')).not.toBeInTheDocument();
    expect(root.querySelector('input')).toHaveValue('');
  });

  it('draws the toolbar as a hidden picture, with the pills of the Round radius', () => {
    render(<BrowserWindow data-testid="window" />);
    const toolbar = chrome(screen.getByTestId('window'));
    expect(toolbar).toHaveAttribute('aria-hidden', 'true');
    expect(toolbar).toHaveAttribute('data-az-radius', 'round');
  });

  it('draws three window controls, the sidebar dropdown and two history buttons before the address', () => {
    render(<BrowserWindow data-testid="window" />);
    const toolbar = chrome(screen.getByTestId('window'));
    const controls = toolbar.querySelector('[data-part="controls"]') as HTMLElement;
    expect([...controls.children].map((control) => control.className)).toEqual([
      'control close',
      'control minimize',
      'control zoom',
    ]);
    const nav = toolbar.querySelector('[data-part="nav"]') as HTMLElement;
    expect(nav.querySelector('.sidebar')?.querySelectorAll('svg')).toHaveLength(2);
    const history = nav.querySelectorAll('.iconOnly');
    expect(history).toHaveLength(2);
    history.forEach((button) => expect(button).toHaveClass('secondary', 'md'));
    expect(history[0]?.parentElement).toHaveClass('combined');
  });

  it('draws three joined action buttons after the address', () => {
    render(<BrowserWindow data-testid="window" />);
    const actions = chrome(screen.getByTestId('window')).querySelector(
      '[data-part="actions"]',
    ) as HTMLElement;
    expect(actions).toHaveClass('combined', 'actions');
    expect(actions.children).toHaveLength(3);
    [...actions.children].forEach((button) => {
      expect(button.tagName).toBe('SPAN');
      expect(button).toHaveClass('iconOnly', 'secondary', 'md');
      expect(button.querySelector('svg')).toBeInTheDocument();
    });
  });

  it('exposes no control: the buttons are pictures and the address takes no focus', async () => {
    const user = userEvent.setup();
    render(
      <>
        <BrowserWindow />
        <button type="button">After</button>
      </>,
    );
    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
    const address = screen.getByDisplayValue('yoursite.com');
    expect(address).toHaveAttribute('readonly');
    expect(address).toHaveAttribute('tabindex', '-1');
    await user.tab();
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus();
  });

  it('is the toolbar alone without children', () => {
    render(<BrowserWindow data-testid="window" />);
    expect(screen.getByTestId('window').querySelector('.page')).not.toBeInTheDocument();
  });

  it('shows the page under the toolbar and keeps it reachable and operable', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <BrowserWindow data-testid="window">
        <h2>Pricing</h2>
        <button type="button" onClick={onClick}>
          Buy
        </button>
      </BrowserWindow>,
    );
    const root = screen.getByTestId('window');
    const page = root.querySelector('.page') as HTMLElement;
    expect(page).not.toHaveAttribute('aria-hidden');
    expect(chrome(root).compareDocumentPosition(page) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Pricing' })).toBeInTheDocument();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Buy' })).toHaveFocus();
    await user.keyboard(' ');
    await user.click(screen.getByRole('button', { name: 'Buy' }));
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('forwards ref, className and native attributes to the figure', () => {
    const ref = createRef<HTMLElement>();
    render(<BrowserWindow ref={ref} className="custom" id="window" aria-label="The pricing page" />);
    const figure = screen.getByRole('figure', { name: 'The pricing page' });
    expect(ref.current).toBe(figure);
    expect(figure).toHaveClass('custom', 'root');
    expect(figure).toHaveAttribute('id', 'window');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <BrowserWindow />
        <BrowserWindow url="atomizedesign.com">
          <p>The page.</p>
        </BrowserWindow>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
