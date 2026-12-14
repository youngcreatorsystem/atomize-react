import { useState } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { IconWallet } from '../../icons';
import { TopNav } from '../TopNav';
import { Chart, type ChartDatum, type ChartProps, type ChartSummary } from './Chart';

/** The width Figma draws the card at; in a page it fills its container. */
const column = { inlineSize: '100%', maxInlineSize: 400 } as const;

/** The twelve points of the line Figma draws, as dollars earned per day. */
const figmaSeries: ChartDatum[] = [
  0, 21.84, 27.98, 13.41, 61.32, 86.56, 70.9, 73.68, 44.07, 105.39, 128, 113.82,
].map((height, index) => ({
  label: 'Day ' + (index + 1),
  value: Math.round((8 + height / 8) * 100) / 100,
}));

const ranges = ['1H', '1D', '1W', '1M', '3M', 'YTD', 'All'] as const;
type Range = (typeof ranges)[number];

/** A different, repeatable series per range, so switching visibly redraws the line. */
const rangeSeries = Object.fromEntries(
  ranges.map((range, seed) => [
    range,
    Array.from({ length: 12 }, (_, index) => ({
      label: range + ' · ' + (index + 1),
      value:
        Math.round((20 + index * (seed + 1) + 12 * Math.sin(index * (0.9 + seed * 0.35) + seed)) * 100) / 100,
    })),
  ]),
) as Record<Range, ChartDatum[]>;

const dollars = (value: number) => '$' + value.toFixed(2);

/** The switcher Figma draws under the plot: a TopNav, size sm. */
function RangeNav({ value, onChange }: { value: Range; onChange?: (range: Range) => void }) {
  return (
    <TopNav size="sm" aria-label="Time range">
      {ranges.map((range) => (
        <TopNav.Item
          key={range}
          href={'#' + range.toLowerCase()}
          current={range === value}
          onClick={(event) => {
            event.preventDefault();
            onChange?.(range);
          }}
        >
          {range}
        </TopNav.Item>
      ))}
    </TopNav>
  );
}

/** The chart follows the range picked in the switcher: the page owns the selection. */
function SwitchingChart() {
  const [range, setRange] = useState<Range>('1H');
  const data = rangeSeries[range];
  const total = data.reduce((sum, datum) => sum + datum.value, 0);
  return (
    <Chart
      style={column}
      data={data}
      label="Total earnings:"
      value={dollars(total)}
      change="+24%"
      formatValue={dollars}
      tableHeaders={['Period', 'Earnings']}
      nav={<RangeNav value={range} onChange={setRange} />}
    />
  );
}

const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' });
const riepilogo = ({ count, first, last, min, max }: ChartSummary) =>
  first && last && min && max
    ? 'Grafico a linea con ' +
      count +
      ' punti, da ' +
      first.label +
      ' (' +
      first.formattedValue +
      ') a ' +
      last.label +
      ' (' +
      last.formattedValue +
      '). Minimo ' +
      min.formattedValue +
      ', massimo ' +
      max.formattedValue +
      '.'
    : 'Grafico a linea, nessun dato.';

const rising: ChartDatum[] = [4, 9, 7, 14, 12, 20].map((value, index) => ({
  label: 'Week ' + (index + 1),
  value,
}));

export default defineStories<ChartProps>({
  title: 'Chart',
  level: 'organisms',
  component: Chart,
  description:
    'A figure of a dashboard with its trend: label, value and change above a line chart drawn from data, with room for a range switcher under it.',
  usage: [
    'Figma draws one series as a line, without axes, legend or tooltip: use it to show the direction of a figure, not to read exact values. The exact values are in the headline and, for assistive technology, in a hidden data table.',
    'Pass the series in order. The line spans the plot from the lowest to the highest value; set domain to compare charts on the same scale or to start from zero.',
    'Pass value and change already formatted, and formatValue for the numbers of the text alternative: the chart does not know the currency or the locale. Translate the summary with the summary prop.',
    'Put a TopNav size sm in nav to switch the range, and change data when the selection changes.',
  ],
  figma: { page: 'Dashboard', components: ['Chart'] },
  args: {
    data: figmaSeries,
    label: 'Total earnings:',
    value: '$226.88',
    change: '+24%',
    nav: <RangeNav value="1H" />,
    style: column,
  },
  controls: {
    label: { type: 'text' },
    value: { type: 'text' },
    change: { type: 'text' },
    labelIcon: { type: 'icon' },
    icon: { type: 'icon' },
    summary: { type: 'text', description: 'Text alternative of the plot; generated when empty.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'The props that are text or icons, editable from the Controls panel.',
    },
    {
      name: 'Default',
      description:
        'The card as Figma draws it: the same twelve points, the headline figure and the range switcher.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Chart
          style={column}
          data={figmaSeries}
          label="Total earnings:"
          value="$226.88"
          change="+24%"
          formatValue={dollars}
          tableHeaders={['Day', 'Earnings']}
          nav={<RangeNav value="1H" />}
        />
      ),
    },
    {
      name: 'Range switcher',
      description: 'The switcher is content: the page keeps the selection and hands the chart new data.',
      layout: 'padded',
      controls: false,
      render: () => <SwitchingChart />,
    },
    {
      name: 'Slots',
      description: 'Value, change, icons and navigation are optional; the icons can be replaced.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          <Labeled label="Label and plot only">
            <Chart style={column} data={figmaSeries} label="Total earnings:" labelIcon={null} icon={null} />
          </Labeled>
          <Labeled label="Without navigation">
            <Chart style={column} data={figmaSeries} label="Total earnings:" value="$226.88" change="+24%" />
          </Labeled>
          <Labeled label="Other icons">
            <Chart
              style={column}
              data={figmaSeries}
              label="Balance:"
              value="$1,204.00"
              labelIcon={<IconWallet />}
              icon={<IconWallet />}
            />
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'Data',
      description:
        'How the scales treat edge cases: a custom domain, equal values, a single point, missing values and no data.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          <Labeled label="Data extent (default)">
            <Chart style={column} data={rising} label="Orders:" value="20" />
          </Labeled>
          <Labeled label="Domain from 0 to 40">
            <Chart style={column} data={rising} domain={[0, 40]} label="Orders:" value="20" />
          </Labeled>
          <Labeled label="Equal values">
            <Chart
              style={column}
              data={rising.map((datum) => ({ ...datum, value: 5 }))}
              label="Orders:"
              value="5"
            />
          </Labeled>
          <Labeled label="Single point">
            <Chart style={column} data={rising.slice(0, 1)} label="Orders:" value="4" />
          </Labeled>
          <Labeled label="A value that is not a number is left out">
            <Chart
              style={column}
              data={rising.map((datum, index) => (index === 2 ? { ...datum, value: Number.NaN } : datum))}
              label="Orders:"
              value="20"
            />
          </Labeled>
          <Labeled label="No data">
            <Chart style={column} data={[]} label="Orders:" value="—" />
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'Responsive',
      description:
        'The plot is redrawn at the width of the card: the line keeps its 3px and its rounded vertices at any size.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {[280, 400, 720].map((width) => (
            <Labeled key={width} label={width + 'px'}>
              <Chart
                style={{ inlineSize: '100%', maxInlineSize: width }}
                data={figmaSeries}
                label="Total earnings:"
                value="$226.88"
                change="+24%"
              />
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Localised',
      description:
        'formatValue, summary and tableHeaders translate everything assistive technology reads: here in Italian, in euros.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Chart
          style={column}
          lang="it"
          data={figmaSeries.map((datum, index) => ({ ...datum, label: 'Giorno ' + (index + 1) }))}
          label="Guadagni totali:"
          value={euro.format(226.88)}
          change="+24%"
          formatValue={(value) => euro.format(value)}
          summary={riepilogo}
          tableHeaders={['Giorno', 'Guadagni']}
        />
      ),
    },
  ],
});
