import type { ChartDatum } from '../../components/Chart';

export interface NavLink {
  /** Text of the link, as Figma writes it. */
  label: string;
  /** Where the link goes. */
  href: string;
}

/** The four items of the Top_nav. Figma draws none of them as the current page. */
export const navLinks: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'Examples', href: '#examples' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Affiliate program', href: '#affiliate-program' },
];

/**
 * The twelve points of the line Figma draws in the Chart, as dollars earned
 * per day (the heights of the vertices of the vector, scaled like in the
 * stories of `Chart`).
 */
export const earnings: ChartDatum[] = [
  0, 21.84, 27.98, 13.41, 61.32, 86.56, 70.9, 73.68, 44.07, 105.39, 128, 113.82,
].map((height, index) => ({
  label: `Day ${index + 1}`,
  value: Math.round((8 + height / 8) * 100) / 100,
}));

/** The items of the Top_nav under the plot. Figma draws the first as the current one. */
export const chartRanges = ['1H', '1D', '1W', '1M', '3M', 'YTD', 'All'] as const;

/** The day Figma selects in the Datepicker: 17 September 2025. */
export const pickedDay = new Date(2025, 8, 17);
