import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { MobileBrowserWindow } from './MobileBrowserWindow';

const bar = (root: HTMLElement) => root.querySelector<HTMLElement>('.bar') as HTMLElement;

describe('MobileBrowserWindow', () => {
  it('renders a figure captioned by the address Figma writes', () => {
    render(<MobileBrowserWindow />);
    const figure = screen.getByRole('figure', { name: 'yoursite.com' });
    expect(figure.tagName).toBe('FIGURE');
    expect(figure).toHaveClass('root');
    expect(figure.querySelector('figcaption')).toHaveTextContent('yoursite.com');
  });

  it('shows the address in the bar and in the caption', () => {
    render(<MobileBrowserWindow url="atomizedesign.com" />);
    const figure = screen.getByRole('figure', { name: 'atomizedesign.com' });
    expect(within(figure).getByDisplayValue('atomizedesign.com')).toBeInTheDocument();
  });

  it('draws the bar as a hidden picture: back, the address, the menu and the home indicator', () => {
    render(<MobileBrowserWindow data-testid="window" />);
    const picture = bar(screen.getByTestId('window'));
    expect(picture).toHaveAttribute('aria-hidden', 'true');
    // Figma pins the Radius collection to "Round" on the component.
    expect(picture).toHaveAttribute('data-az-radius', 'round');
    const top = picture.querySelector('.top') as HTMLElement;
    expect(top.children).toHaveLength(3);
    expect(top.children[0]).toHaveClass('iconOnly', 'secondary', 'lg');
    expect(top.children[0]?.querySelector('svg')).toBeInTheDocument();
    expect(top.children[1]).toHaveClass('address', 'lg', 'dark');
    expect(top.children[1]?.querySelectorAll('svg')).toHaveLength(2);
    expect(top.children[2]).toHaveClass('iconOnly', 'secondary', 'lg');
    expect(picture.querySelector('[data-part="home-indicator"]')).toBeInTheDocument();
  });

  it('exposes no control: the buttons are pictures and the address takes no focus', async () => {
    const user = userEvent.setup();
    render(
      <>
        <MobileBrowserWindow />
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

  it('leaves out the whole row without an address, keeping the home indicator', () => {
    render(<MobileBrowserWindow url={null} data-testid="window" />);
    const root = screen.getByTestId('window');
    expect(root.querySelector('figcaption')).not.toBeInTheDocument();
    expect(root.querySelector('.top')).not.toBeInTheDocument();
    expect(root.querySelector('input')).not.toBeInTheDocument();
    expect(root.querySelector('[data-part="home-indicator"]')).toBeInTheDocument();
  });

  it('treats an empty address like none', () => {
    render(<MobileBrowserWindow url="" data-testid="window" />);
    expect(screen.getByTestId('window').querySelector('.top')).not.toBeInTheDocument();
  });

  it('is the bar alone without children', () => {
    render(<MobileBrowserWindow data-testid="window" />);
    expect(screen.getByTestId('window').querySelector('.page')).not.toBeInTheDocument();
  });

  it('shows the page before the bar and keeps it reachable and operable', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <MobileBrowserWindow data-testid="window">
        <h2>Pricing</h2>
        <button type="button" onClick={onClick}>
          Buy
        </button>
      </MobileBrowserWindow>,
    );
    const root = screen.getByTestId('window');
    const page = root.querySelector('.page') as HTMLElement;
    expect(page).not.toHaveAttribute('aria-hidden');
    expect(page.compareDocumentPosition(bar(root)) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Pricing' })).toBeInTheDocument();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Buy' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.click(screen.getByRole('button', { name: 'Buy' }));
    expect(onClick).toHaveBeenCalledTimes(2);
  });

  it('forwards ref, className and native attributes to the figure', () => {
    const ref = createRef<HTMLElement>();
    render(<MobileBrowserWindow ref={ref} className="custom" id="window" aria-label="Checkout on a phone" />);
    const figure = screen.getByRole('figure', { name: 'Checkout on a phone' });
    expect(ref.current).toBe(figure);
    expect(figure).toHaveClass('custom', 'root');
    expect(figure).toHaveAttribute('id', 'window');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <MobileBrowserWindow />
        <MobileBrowserWindow url={null} />
        <MobileBrowserWindow url="atomizedesign.com">
          <p>The page.</p>
        </MobileBrowserWindow>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
