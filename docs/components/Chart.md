# Chart

Organism · [live examples and controls](https://atomize-react-explorer.vercel.app/?path=organisms-chart)

A figure of a dashboard with its trend: label, value and change above a line chart drawn from data, with room for a range switcher under it.

## When and how

- Figma draws one series as a line, without axes, legend or tooltip: use it to show the direction of a figure, not to read exact values. The exact values are in the headline and, for assistive technology, in a hidden data table.
- Pass the series in order. The line spans the plot from the lowest to the highest value; set domain to compare charts on the same scale or to start from zero.
- Pass value and change already formatted, and formatValue for the numbers of the text alternative: the chart does not know the currency or the locale. Translate the summary with the summary prop.
- Put a TopNav size sm in nav to switch the range, and change data when the selection changes.

## Import

```tsx
import { Chart } from '@youngcreatorsystem/atomize-react';
```

Types: `ChartDatum`, `ChartProps`, `ChartSummary`, `ChartSummaryPoint`.

## Props

### Chart

A figure of a dashboard with its trend: label, value and change above a line chart drawn from `data`, and room for a range switcher under it. The plot follows the width of the card and comes with a text alternative and a visually hidden data table.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` (required) | `readonly ChartDatum[]` |  | The series, in order: one point per entry, evenly spaced from the start to the end of the plot. |
| `label` (required) | `ReactNode` |  | What the chart measures, e.g. "Total earnings:". It is the caption of the figure. |
| `change` | `ReactNode` |  | How much the figure moved, already formatted and signed, e.g. "+24%". Painted in the success colour, the only one Figma draws. |
| `domain` | `readonly [min: number, max: number]` |  | Values at the bottom and at the top of the plot. Defaults to the lowest and the highest value of `data`, as Figma draws it: the line touches both edges. Values outside the domain are drawn on the edge. |
| `formatValue` | `((value: number, datum: ChartDatum, index: number) => string)` | `String` | Formats a value for the text alternative and the data table. Defaults to `String(value)`: pass your own for currencies, units and locales, e.g. `(value) => currency.format(value)`. |
| `icon` | `ReactNode` | `<IconArrowRightUp />` | Icon in the round badge of the top corner; pass an `Icon*` component. Defaults to the arrow Figma draws; `null` removes the badge. It is decorative: the card is not interactive. |
| `labelIcon` | `ReactNode` | `<IconInfo />` | Small icon before the label; pass an `Icon*` component, sized and coloured by the card. Defaults to the info icon Figma draws; `null` removes it. |
| `nav` | `ReactNode` |  | Navigation under the plot, centred: Figma draws a `TopNav` size `sm` that switches the time range (1H, 1D, 1W…). The chart only lays it out: change `data` when the selection changes. |
| `summary` | `string \| ((summary: ChartSummary) => string)` |  | Text alternative of the plot, read as the name of the image. By default an English sentence with the number of points, the first, last, lowest and highest value. Pass a string, or a function of the same facts to translate it. |
| `tableHeaders` | `readonly [label: string, value: string]` |  | Column headers of the visually hidden data table: the name of the horizontal axis and of the values, e.g. `['Day', 'Earnings']`. Without them the table has row headers only. |
| `value` | `ReactNode` |  | The headline figure, already formatted, e.g. "$226.88" (Figma "Primary_text"). |

Components also take the attributes of the element they render (`className`, `style`, `aria-*`, `data-*`, event handlers) and forward their ref, unless a prop above says otherwise.

## Examples in the explorer

- [Playground](https://atomize-react-explorer.vercel.app/?path=organisms-chart--playground): The props that are text or icons, editable from the Controls panel.
- [Default](https://atomize-react-explorer.vercel.app/?path=organisms-chart--default): The card as Figma draws it: the same twelve points, the headline figure and the range switcher.
- [Range switcher](https://atomize-react-explorer.vercel.app/?path=organisms-chart--range-switcher): The switcher is content: the page keeps the selection and hands the chart new data.
- [Slots](https://atomize-react-explorer.vercel.app/?path=organisms-chart--slots): Value, change, icons and navigation are optional; the icons can be replaced.
- [Data](https://atomize-react-explorer.vercel.app/?path=organisms-chart--data): How the scales treat edge cases: a custom domain, equal values, a single point, missing values and no data.
- [Responsive](https://atomize-react-explorer.vercel.app/?path=organisms-chart--responsive): The plot is redrawn at the width of the card: the line keeps its 3px and its rounded vertices at any size.
- [Localised](https://atomize-react-explorer.vercel.app/?path=organisms-chart--localised): formatValue, summary and tableHeaders translate everything assistive technology reads: here in Italian, in euros.

Their source: https://github.com/youngcreatorsystem/atomize-react/blob/main/packages/ui/src/components/Chart/Chart.stories.tsx
