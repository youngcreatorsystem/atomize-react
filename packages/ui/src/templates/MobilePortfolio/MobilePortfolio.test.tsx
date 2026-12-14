import { createRef, useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { portfolioRanges, type PortfolioRange } from './data';
import { MobilePortfolio } from './MobilePortfolio';

// The raster behind images.ts is generated later: the tests do not depend on it being there.
vi.mock('./images', () => ({ accountAvatar: undefined }));

describe('MobilePortfolio', () => {
  it('renders the landmarks and the headings of the screen', () => {
    render(<MobilePortfolio />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('navigation', { name: 'Chart range' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Portfolio' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: 'Your assets' })).toBeInTheDocument();
  });

  it('shows the account, the balance and the earnings Figma writes', () => {
    render(<MobilePortfolio />);
    const banner = screen.getByRole('banner');
    expect(within(banner).getByText('akashtyagi')).toBeInTheDocument();
    expect(within(banner).getByText('0x...23c5')).toBeInTheDocument();
    expect(screen.getByText('$17212.49')).toBeInTheDocument();
    expect(screen.getByText('+0.71% ( $52.24)')).toBeInTheDocument();
    expect(screen.getByText('Total earnings:')).toBeInTheDocument();
    expect(screen.getByText('+$226.88')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Chart of the portfolio value' })).toBeInTheDocument();
  });

  it('draws the line of the chart through every point', () => {
    render(<MobilePortfolio />);
    const path = screen.getByRole('img', { name: 'Chart of the portfolio value' }).querySelector('path');
    const d = path?.getAttribute('d') ?? '';
    expect(d.startsWith('M0 120')).toBe(true);
    expect(d.endsWith('L354 0')).toBe(true);
    // 23 points: one corner for each of the 21 between the first and the last.
    expect(d.match(/Q/g)).toHaveLength(21);
  });

  it('lists the assets as a list named by its heading', () => {
    render(<MobilePortfolio />);
    const section = screen.getByRole('region', { name: 'Your assets' });
    const rows = within(section).getAllByRole('listitem');
    expect(rows).toHaveLength(3);
    expect(rows[0]).toHaveTextContent(/USD Coin\s*USDC\s*7042\.599\s*~\$7042\.59/);
    expect(rows[1]).toHaveTextContent(/Dai\s*DAI\s*42\.41\s*~\$42\.94/);
    expect(rows[2]).toHaveTextContent(/Aave\s*AAVE\s*1200\s*~\$2560\.70/);
  });

  it('draws every range and starts on 1H', () => {
    render(<MobilePortfolio />);
    const nav = screen.getByRole('navigation', { name: 'Chart range' });
    expect(
      within(nav)
        .getAllByRole('link')
        .map((link) => link.textContent),
    ).toEqual([...portfolioRanges]);
    expect(within(nav).getByRole('link', { name: '1H' })).toHaveAttribute('aria-current', 'page');
  });

  it('moves the selection when a range is picked, with the pointer and the keyboard', async () => {
    const onRangeChange = vi.fn();
    render(<MobilePortfolio onRangeChange={onRangeChange} />);
    const nav = screen.getByRole('navigation', { name: 'Chart range' });
    await userEvent.click(within(nav).getByRole('link', { name: '1W' }));
    expect(onRangeChange).toHaveBeenLastCalledWith('1W');
    expect(within(nav).getByRole('link', { name: '1W' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: '1H' })).not.toHaveAttribute('aria-current');
    within(nav).getByRole('link', { name: 'All' }).focus();
    await userEvent.keyboard('{Enter}');
    expect(onRangeChange).toHaveBeenLastCalledWith('All');
    expect(within(nav).getByRole('link', { name: 'All' })).toHaveAttribute('aria-current', 'page');
  });

  it('starts on the range it is given', () => {
    render(<MobilePortfolio defaultRange="YTD" />);
    expect(screen.getByRole('link', { name: 'YTD' })).toHaveAttribute('aria-current', 'page');
  });

  it('follows a controlled range', async () => {
    const onRangeChange = vi.fn();
    function Controlled() {
      const [range, setRange] = useState<PortfolioRange>('1D');
      return (
        <>
          <MobilePortfolio range={range} onRangeChange={onRangeChange} />
          <button type="button" onClick={() => setRange('1M')}>
            Set 1M
          </button>
        </>
      );
    }
    render(<Controlled />);
    expect(screen.getByRole('link', { name: '1D' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('link', { name: 'All' }));
    expect(onRangeChange).toHaveBeenCalledWith('All');
    // The parent did not take the change: the selection stays.
    expect(screen.getByRole('link', { name: '1D' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: 'Set 1M' }));
    expect(screen.getByRole('link', { name: '1M' })).toHaveAttribute('aria-current', 'page');
  });

  it('calls the callback of each action', async () => {
    const onShowQr = vi.fn();
    const onDeposit = vi.fn();
    const onSend = vi.fn();
    const onBuy = vi.fn();
    render(<MobilePortfolio onShowQr={onShowQr} onDeposit={onDeposit} onSend={onSend} onBuy={onBuy} />);
    await userEvent.click(screen.getByRole('button', { name: 'Show QR code' }));
    await userEvent.click(screen.getByRole('button', { name: 'Deposit' }));
    await userEvent.click(screen.getByRole('button', { name: 'Send' }));
    await userEvent.click(screen.getByRole('button', { name: 'Buy' }));
    expect(onShowQr).toHaveBeenCalledTimes(1);
    expect(onDeposit).toHaveBeenCalledTimes(1);
    expect(onSend).toHaveBeenCalledTimes(1);
    expect(onBuy).toHaveBeenCalledTimes(1);
  });

  it('docks the main navigation with Home as the current page', () => {
    render(<MobilePortfolio />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Home', 'Earn', 'History', 'Assets']);
    expect(links[0]).toHaveAttribute('aria-current', 'page');
    expect(links[1]).not.toHaveAttribute('aria-current');
  });

  it('leaves the home indicator to the device unless asked for it', () => {
    const { rerender } = render(<MobilePortfolio />);
    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(nav.querySelector('.homeIndicator')).toBeNull();
    rerender(<MobilePortfolio homeIndicator />);
    expect(nav.querySelector('.homeIndicator')).not.toBeNull();
  });

  it('draws a plain surface for the portrait until it is given one', () => {
    const { container, rerender } = render(<MobilePortfolio />);
    expect(container.querySelector('img')).toBeNull();
    rerender(<MobilePortfolio avatarSrc="/portrait.jpg" />);
    const portrait = container.querySelector('img');
    expect(portrait).toHaveAttribute('src', '/portrait.jpg');
    expect(portrait).toHaveAttribute('alt', '');
  });

  it('forwards ref, className and attributes to the screen', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MobilePortfolio ref={ref} className="custom" data-testid="screen" />);
    expect(ref.current).toBe(screen.getByTestId('screen'));
    expect(ref.current).toHaveClass('screen', 'root', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<MobilePortfolio />);
    await expectNoA11yViolations(container);
  });
});
