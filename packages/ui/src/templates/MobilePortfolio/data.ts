import type { NetworkName } from '../../components/Network';
import type { TokenName } from '../../components/Token';

/** The ranges of the switcher under the chart, as Figma writes them ("3M" is hidden in the frame). */
export const portfolioRanges = ['1H', '1D', '1W', '1M', 'YTD', 'All'] as const;

export type PortfolioRange = (typeof portfolioRanges)[number];

export interface PortfolioAccount {
  /** Name shown at the top of the screen. */
  name: string;
  /** The address of the wallet, shortened as it is shown. */
  address: string;
}

export interface PortfolioAsset {
  /** Name of the asset. */
  name: string;
  /** Ticker, shown under the name. */
  symbol: string;
  /** Mark of the token. */
  token: TokenName;
  /** Network the token lives on, drawn as a badge on the mark. */
  network: NetworkName;
  /** Amount held, already formatted. */
  amount: string;
  /** Value of the amount, already formatted. */
  value: string;
}

export const portfolioAccount: PortfolioAccount = { name: 'akashtyagi', address: '0x...23c5' };

export const portfolioSummary = {
  balance: '$17212.49',
  change: '+0.71% ( $52.24)',
  earnings: '+$226.88',
} as const;

/**
 * The line Figma draws (22108:27796): 23 evenly spaced points in a 354×120
 * box, as heights above the baseline.
 */
export const portfolioChart: readonly number[] = [
  0, 10.35, 44.96, 23.61, 14.38, 19.61, 42.71, 43.93, 58.11, 30.07, 36.3, 24.61, 46.54, 47.85, 81.3, 103.67,
  71.77, 70.82, 27.09, 26.22, 94.65, 90.33, 120,
];

export const portfolioAssets: readonly PortfolioAsset[] = [
  {
    name: 'USD Coin',
    symbol: 'USDC',
    token: 'usdc',
    network: 'ethereum',
    amount: '7042.599',
    value: '~$7042.59',
  },
  { name: 'Dai', symbol: 'DAI', token: 'dai', network: 'gnosis', amount: '42.41', value: '~$42.94' },
  { name: 'Aave', symbol: 'AAVE', token: 'aave', network: 'base', amount: '1200', value: '~$2560.70' },
];
