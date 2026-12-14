import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Keyboard } from '../Keyboard';
import { MobileBrowserWindow } from '../MobileBrowserWindow';
import { StatusBar } from '../StatusBar';
import { MobileDevice, mobileDeviceVariants } from './MobileDevice';

const part = (root: HTMLElement, name: string) =>
  root.querySelector<HTMLElement>(`[data-part="${name}"]`) as HTMLElement;

describe('MobileDevice', () => {
  it('renders a black phone with a status bar and a browser bar over an empty screen', () => {
    render(<MobileDevice data-testid="device" />);
    const root = screen.getByTestId('device');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('root', 'black');
    expect(root).toHaveAttribute('data-variant', 'black');
    expect(root).not.toHaveAttribute('role');
    expect(part(root, 'screen')).toBeEmptyDOMElement();
    expect(within(part(root, 'status-bar')).getByText('12.27')).toBeInTheDocument();
    expect(within(part(root, 'bottom-bar')).getByDisplayValue('yoursite.com')).toBeInTheDocument();
  });

  it.each(mobileDeviceVariants)('applies the %s variant', (variant) => {
    render(<MobileDevice variant={variant} data-testid="device" />);
    const root = screen.getByTestId('device');
    expect(root).toHaveClass(variant);
    expect(root).toHaveAttribute('data-variant', variant);
    mobileDeviceVariants
      .filter((other) => other !== variant)
      .forEach((other) => expect(root).not.toHaveClass(other));
  });

  it('draws the hardware as a hidden picture: three side buttons, the body and the bezel', () => {
    render(<MobileDevice data-testid="device" />);
    const root = screen.getByTestId('device');
    const buttons = root.querySelector('.buttons') as HTMLElement;
    expect(buttons).toHaveAttribute('aria-hidden', 'true');
    expect(buttons.children).toHaveLength(3);
    expect(root.querySelector('.body > .bezel > .screen')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('hides the status bar from assistive technology and exposes the screen', () => {
    render(
      <MobileDevice data-testid="device">
        <h2>Wallet</h2>
      </MobileDevice>,
    );
    const root = screen.getByTestId('device');
    expect(part(root, 'status-bar')).toHaveAttribute('aria-hidden', 'true');
    expect(part(root, 'screen')).not.toHaveAttribute('aria-hidden');
    expect(part(root, 'bottom-bar')).not.toHaveAttribute('aria-hidden');
    expect(screen.getByRole('heading', { name: 'Wallet' })).toBeInTheDocument();
    expect(screen.getByRole('figure', { name: 'yoursite.com' })).toBeInTheDocument();
  });

  it('pins the mobile type scale on the screen, bars included', () => {
    const { container } = render(<MobileDevice>Screen</MobileDevice>);
    const pinned = container.querySelector('[data-az-scale="mobile"]');
    expect(pinned).toContainElement(container.querySelector('[data-part="screen"]') as HTMLElement);
    expect(pinned).toContainElement(container.querySelector('[data-part="status-bar"]') as HTMLElement);
  });

  it('puts the screen first, then the status bar and the bottom bar over it', () => {
    render(<MobileDevice data-testid="device">Screen</MobileDevice>);
    const display = screen.getByTestId('device').querySelector('.screen') as HTMLElement;
    expect([...display.children].map((child) => child.getAttribute('data-part'))).toEqual([
      'screen',
      'status-bar',
      'bottom-bar',
    ]);
  });

  it('keeps what is on the screen operable', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <MobileDevice>
        <button type="button" onClick={onClick}>
          Send
        </button>
      </MobileDevice>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Send' })).toHaveFocus();
    await user.keyboard('{Enter}');
    await user.click(screen.getByRole('button', { name: 'Send' }));
    expect(onClick).toHaveBeenCalledTimes(2);
    // Nothing else in the phone takes focus: the bars are pictures.
    await user.tab();
    expect(document.body).toHaveFocus();
  });

  it('takes another status bar', () => {
    render(<MobileDevice statusBar={<StatusBar time="9:41" />} data-testid="device" />);
    const bar = part(screen.getByTestId('device'), 'status-bar');
    expect(within(bar).getByText('9:41')).toBeInTheDocument();
    expect(within(bar).queryByText('12.27')).not.toBeInTheDocument();
  });

  it('takes another bottom bar', () => {
    render(<MobileDevice bottomBar={<MobileBrowserWindow url="atomizedesign.com" />} data-testid="device" />);
    const bar = part(screen.getByTestId('device'), 'bottom-bar');
    expect(within(bar).getByDisplayValue('atomizedesign.com')).toBeInTheDocument();
  });

  it('takes a keyboard as the bottom bar', () => {
    render(<MobileDevice bottomBar={<Keyboard label="Keyboard" />} data-testid="device" />);
    const bar = part(screen.getByTestId('device'), 'bottom-bar');
    expect(within(bar).getByRole('img', { name: 'Keyboard' })).toBeInTheDocument();
  });

  it.each([null, false, ''])('leaves out a bar given as %j', (empty) => {
    render(<MobileDevice statusBar={empty} bottomBar={empty} data-testid="device" />);
    const root = screen.getByTestId('device');
    expect(root.querySelector('[data-part="status-bar"]')).not.toBeInTheDocument();
    expect(root.querySelector('[data-part="bottom-bar"]')).not.toBeInTheDocument();
    expect(root.querySelector('[data-part="screen"]')).toBeInTheDocument();
  });

  it('forwards ref, className and native attributes to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MobileDevice ref={ref} className="custom" id="phone" data-testid="device" />);
    const root = screen.getByTestId('device');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('custom', 'root');
    expect(root).toHaveAttribute('id', 'phone');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        {mobileDeviceVariants.map((variant) => (
          <MobileDevice key={variant} variant={variant}>
            <p>The screen.</p>
          </MobileDevice>
        ))}
        <MobileDevice statusBar={null} bottomBar={null} />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
