import { forwardRef, useId, useState, type HTMLAttributes, type MouseEvent } from 'react';
import clsx from 'clsx';
import { Button } from '../../components/Button';
import { IconButton } from '../../components/IconButton';
import { ListItem } from '../../components/ListItem';
import { MobileNav } from '../../components/MobileNav';
import { Network } from '../../components/Network';
import { Token } from '../../components/Token';
import { TokenWithNetwork } from '../../components/TokenWithNetwork';
import { TopNav } from '../../components/TopNav';
import {
  IconArrowDownCircle,
  IconCashMoney,
  IconCoin,
  IconCopy,
  IconHistory,
  IconHome,
  IconNavigation,
  IconQR,
  IconWallet,
} from '../../icons';
import { MobileScreen } from '../shared/mobile';
import {
  portfolioAccount,
  portfolioAssets,
  portfolioChart,
  portfolioRanges,
  portfolioSummary,
  type PortfolioRange,
} from './data';
import { accountAvatar } from './images';
import styles from './MobilePortfolio.module.css';

/** The box Figma draws the line in. */
const PLOT_WIDTH = 354;
const PLOT_HEIGHT = 120;
/** Figma rounds the corners of the line with a 6px radius. */
const PLOT_RADIUS = 6;

const round = (value: number) => Math.round(value * 100) / 100;

/**
 * The line of the chart as SVG path data: straight segments between evenly
 * spaced points, each corner cut short and bridged by a curve through it.
 */
function plotPath(values: readonly number[]): string {
  if (values.length < 2) return '';
  const step = PLOT_WIDTH / (values.length - 1);
  const points = values.map((value, index) => ({ x: index * step, y: PLOT_HEIGHT - value }));
  const first = points[0]!;
  const last = points[points.length - 1]!;
  let d = `M${round(first.x)} ${round(first.y)}`;
  for (let index = 1; index < points.length - 1; index++) {
    const before = points[index - 1]!;
    const corner = points[index]!;
    const after = points[index + 1]!;
    const inLength = Math.hypot(corner.x - before.x, corner.y - before.y);
    const outLength = Math.hypot(after.x - corner.x, after.y - corner.y);
    // Never more than half a segment, so two neighbouring corners cannot overlap.
    const cut = Math.min(PLOT_RADIUS, inLength / 2, outLength / 2);
    const enterX = corner.x - ((corner.x - before.x) / inLength) * cut;
    const enterY = corner.y - ((corner.y - before.y) / inLength) * cut;
    const leaveX = corner.x + ((after.x - corner.x) / outLength) * cut;
    const leaveY = corner.y + ((after.y - corner.y) / outLength) * cut;
    d += `L${round(enterX)} ${round(enterY)}Q${round(corner.x)} ${round(corner.y)} ${round(leaveX)} ${round(leaveY)}`;
  }
  return `${d}L${round(last.x)} ${round(last.y)}`;
}

const chartPath = plotPath(portfolioChart);

const destinations = [
  { label: 'Home', href: '#home', icon: <IconHome /> },
  { label: 'Earn', href: '#earn', icon: <IconCoin /> },
  { label: 'History', href: '#history', icon: <IconHistory /> },
  { label: 'Assets', href: '#assets', icon: <IconWallet /> },
] as const;

export interface MobilePortfolioProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** The range picked under the chart. With it the switcher is controlled: update it from `onRangeChange`. */
  range?: PortfolioRange;
  /** The range the switcher starts on when it manages its own state. Figma draws "1H". */
  defaultRange?: PortfolioRange;
  /** Called with the range when one is picked. The template only moves the selection: load the data for it. */
  onRangeChange?: (range: PortfolioRange) => void;
  /**
   * URL of the portrait before the account name. Defaults to the one of the
   * Figma frame (`images.ts`); without one a plain surface is drawn. It is decorative.
   */
  avatarSrc?: string;
  /**
   * Draws the home indicator of the device under the navigation, as Figma
   * does. It is device chrome: leave it off where the system draws its own.
   */
  homeIndicator?: boolean;
  /** Called when the QR button at the top is pressed. */
  onShowQr?: () => void;
  /** Called when "Deposit" is pressed. */
  onDeposit?: () => void;
  /** Called when "Send" is pressed. */
  onSend?: () => void;
  /** Called when "Buy" is pressed. */
  onBuy?: () => void;
}

/**
 * Mobile template, the home of a wallet (Figma "Portfolio"): the account, the
 * balance with its chart and range switcher, the three main actions, the list
 * of assets and the docked navigation.
 */
export const MobilePortfolio = forwardRef<HTMLDivElement, MobilePortfolioProps>(function MobilePortfolio(
  {
    range: rangeProp,
    defaultRange = '1H',
    onRangeChange,
    avatarSrc = accountAvatar,
    homeIndicator = false,
    onShowQr,
    onDeposit,
    onSend,
    onBuy,
    className,
    ...rest
  },
  ref,
) {
  const assetsId = useId();
  const [ownRange, setOwnRange] = useState(defaultRange);
  const range = rangeProp ?? ownRange;
  const pickRange = (next: PortfolioRange) => (event: MouseEvent<HTMLAnchorElement>) => {
    // The items of a TopNav are links; here they switch the range in place.
    event.preventDefault();
    if (rangeProp === undefined) setOwnRange(next);
    onRangeChange?.(next);
  };
  return (
    <MobileScreen ref={ref} className={clsx(styles.root, className)} {...rest}>
      <header className={styles.account}>
        <span className={styles.avatar} aria-hidden="true">
          {avatarSrc ? <img className={styles.avatarImage} src={avatarSrc} alt="" /> : null}
        </span>
        <div className={styles.accountText}>
          <p className={styles.accountName}>{portfolioAccount.name}</p>
          <p className={styles.accountAddress}>
            {portfolioAccount.address}
            <span className={styles.copyIcon}>
              <IconCopy />
            </span>
          </p>
        </div>
        <IconButton variant="tertiary" size="lg" aria-label="Show QR code" onClick={onShowQr}>
          <IconQR />
        </IconButton>
      </header>

      <main className={styles.main}>
        <h1 className={styles.srOnly}>Portfolio</h1>
        <div className={styles.summary}>
          <div className={styles.balance}>
            <p className={styles.balanceValue}>{portfolioSummary.balance}</p>
            <p className={styles.balanceChange}>{portfolioSummary.change}</p>
          </div>
          <div className={styles.chart}>
            <svg
              className={styles.plot}
              viewBox={`0 0 ${PLOT_WIDTH} ${PLOT_HEIGHT}`}
              preserveAspectRatio="none"
              role="img"
              aria-label="Chart of the portfolio value"
              focusable="false"
            >
              <path d={chartPath} vectorEffect="non-scaling-stroke" />
            </svg>
            <p className={styles.earnings}>
              <span className={styles.earningsLabel}>Total earnings:</span>{' '}
              <span className={styles.earningsValue}>{portfolioSummary.earnings}</span>
            </p>
            <div className={styles.ranges}>
              <TopNav size="sm" activeVariant="default" aria-label="Chart range">
                {portfolioRanges.map((item) => (
                  <TopNav.Item
                    key={item}
                    href={`#range-${item.toLowerCase()}`}
                    current={item === range}
                    onClick={pickRange(item)}
                  >
                    {item}
                  </TopNav.Item>
                ))}
              </TopNav>
            </div>
          </div>
          <div className={styles.actions}>
            <Button variant="secondary" size="lg" leftIcon={<IconArrowDownCircle />} onClick={onDeposit}>
              Deposit
            </Button>
            <Button
              className={styles.action}
              variant="secondary"
              size="lg"
              leftIcon={<IconNavigation />}
              onClick={onSend}
            >
              Send
            </Button>
            <Button
              className={styles.action}
              variant="secondary"
              size="lg"
              leftIcon={<IconCashMoney />}
              onClick={onBuy}
            >
              Buy
            </Button>
          </div>
        </div>

        <section className={styles.assets} aria-labelledby={assetsId}>
          <h2 id={assetsId} className={styles.assetsTitle}>
            Your assets
          </h2>
          <ul className={styles.assetList}>
            {portfolioAssets.map((asset) => (
              <ListItem
                key={asset.symbol}
                asChild
                interactive={false}
                size="xl"
                leadSize="lg"
                lead={
                  <TokenWithNetwork size="xl" network={<Network name={asset.network} />}>
                    <Token name={asset.token} />
                  </TokenWithNetwork>
                }
                description={asset.symbol}
                trailPrimaryText={asset.amount}
                trailDescription={asset.value}
              >
                <li>{asset.name}</li>
              </ListItem>
            ))}
          </ul>
        </section>
      </main>

      <div className={styles.dock}>
        <MobileNav activeVariant="naked" homeIndicator={homeIndicator} aria-label="Main">
          {destinations.map((destination, index) => (
            <MobileNav.Item
              key={destination.label}
              href={destination.href}
              icon={destination.icon}
              current={index === 0}
            >
              {destination.label}
            </MobileNav.Item>
          ))}
        </MobileNav>
      </div>
    </MobileScreen>
  );
});
