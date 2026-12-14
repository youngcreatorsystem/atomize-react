import { createRef } from 'react';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { IconWallet } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { TopNav } from '../TopNav';
import { Chart, type ChartDatum, type ChartSummary } from './Chart';

const week: ChartDatum[] = [
  { label: 'Mon', value: 10 },
  { label: 'Tue', value: 30 },
  { label: 'Wed', value: 20 },
  { label: 'Thu', value: 50 },
];

// The line of the plot, not the paths of the icons.
const getPath = (container: HTMLElement) =>
  container.querySelector('svg[role="img"] path')?.getAttribute('d') ?? null;

/** A ResizeObserver that reports the size the test gives it. */
function stubResizeObserver() {
  const callbacks: ResizeObserverCallback[] = [];
  const disconnect = vi.fn();
  vi.stubGlobal(
    'ResizeObserver',
    class {
      constructor(callback: ResizeObserverCallback) {
        callbacks.push(callback);
      }
      observe() {}
      unobserve() {}
      disconnect = disconnect;
    },
  );
  const resize = (width: number, height: number) =>
    act(() => {
      callbacks.forEach((callback) =>
        callback([{ contentRect: { width, height } } as ResizeObserverEntry], {} as ResizeObserver),
      );
    });
  return { resize, disconnect };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('Chart', () => {
  it('renders a figure captioned by the label, value and change', () => {
    render(<Chart data={week} label="Total earnings:" value="$226.88" change="+24%" />);
    const figure = screen.getByRole('figure');
    expect(figure.tagName).toBe('FIGURE');
    expect(figure).toHaveClass('root');
    // The caption is what names a figure; value and change stay apart when read aloud.
    expect(figure.firstElementChild?.tagName).toBe('FIGCAPTION');
    expect(figure.firstElementChild).toHaveTextContent(/^Total earnings:\s*\$226\.88 \+24%$/);
    expect(screen.getByText('$226.88')).toHaveClass('value');
    expect(screen.getByText('+24%')).toHaveClass('change');
  });

  it('honours the modes Figma pins: typeface 2 on the value, round radius on the badge and the nav', () => {
    const { container } = render(
      <Chart data={week} label="Total earnings:" value="$226.88" nav={<span>Range</span>} />,
    );
    expect(screen.getByText('$226.88')).toHaveAttribute('data-az-typeface', '2');
    expect(container.querySelector('.badge')).toHaveAttribute('data-az-radius', 'round');
    expect(container.querySelector('.badge')?.firstElementChild).toHaveClass('tertiary', 'xs');
    expect(screen.getByText('Range').parentElement).toHaveClass('nav');
    expect(screen.getByText('Range').parentElement).toHaveAttribute('data-az-radius', 'round');
  });

  it('renders only the label and the plot when nothing else is given', () => {
    const { container } = render(<Chart data={week} label="Total earnings:" labelIcon={null} icon={null} />);
    expect(container.querySelector('.primary')).not.toBeInTheDocument();
    expect(container.querySelector('.badge')).not.toBeInTheDocument();
    expect(container.querySelector('.labelIcon')).not.toBeInTheDocument();
    expect(container.querySelector('.nav')).not.toBeInTheDocument();
    expect(container.querySelectorAll('svg')).toHaveLength(1);
  });

  it('replaces the label icon and the badge icon', () => {
    render(
      <Chart
        data={week}
        label="Balance"
        labelIcon={<IconWallet data-testid="label-icon" />}
        icon={<IconWallet data-testid="badge-icon" />}
      />,
    );
    expect(screen.getByTestId('label-icon').closest('.label')).toBeInTheDocument();
    expect(screen.getByTestId('badge-icon').closest('.badge')).toBeInTheDocument();
  });

  describe('plot', () => {
    it('draws the series on the plot Figma draws: 352 by 160, lowest value at the bottom, highest at the top', () => {
      const { container } = render(
        <Chart
          data={[
            { label: 'a', value: 0 },
            { label: 'b', value: 10 },
          ]}
          label="Series"
        />,
      );
      expect(screen.getByRole('img')).toHaveAttribute('viewBox', '0 0 352 160');
      expect(getPath(container)).toBe('M0 160L352 0');
    });

    it('spaces the points evenly and rounds the vertices with arcs', () => {
      const { container } = render(
        <Chart
          data={[
            { label: 'a', value: 0 },
            { label: 'b', value: 10 },
            { label: 'c', value: 0 },
          ]}
          label="Series"
        />,
      );
      const path = getPath(container) ?? '';
      // Starts bottom left, ends bottom right, turns once at the top: one arc, clockwise.
      expect(path.startsWith('M0 160L')).toBe(true);
      expect(path.endsWith('L352 160')).toBe(true);
      expect(path.match(/A/g)).toHaveLength(1);
      expect(path).toMatch(/A[\d.]+ [\d.]+ 0 0 1 /);
      // The arc replaces the vertex: the line never reaches the very top.
      expect(path).not.toContain('L176 0');
    });

    it('rounds a valley the other way', () => {
      const { container } = render(
        <Chart
          data={[
            { label: 'a', value: 10 },
            { label: 'b', value: 0 },
            { label: 'c', value: 10 },
          ]}
          label="Series"
        />,
      );
      expect(getPath(container)).toMatch(/A[\d.]+ [\d.]+ 0 0 0 /);
    });

    it('keeps points on a straight line as plain vertices', () => {
      const { container } = render(
        <Chart
          data={[
            { label: 'a', value: 0 },
            { label: 'b', value: 5 },
            { label: 'c', value: 10 },
          ]}
          label="Series"
        />,
      );
      expect(getPath(container)).toBe('M0 160L176 80L352 0');
    });

    it('draws a flat line in the middle when every value is the same', () => {
      const { container } = render(
        <Chart
          data={[
            { label: 'a', value: 7 },
            { label: 'b', value: 7 },
          ]}
          label="Series"
        />,
      );
      expect(getPath(container)).toBe('M0 80L352 80');
    });

    it('draws a single point as a dot in the middle', () => {
      const { container } = render(<Chart data={[{ label: 'a', value: 7 }]} label="Series" />);
      expect(getPath(container)).toBe('M176 80h0');
    });

    it('draws nothing without data, and says so', () => {
      const { container } = render(<Chart data={[]} label="Series" />);
      expect(getPath(container)).toBeNull();
      expect(screen.getByRole('img', { name: 'Line chart, no data.' })).toBeInTheDocument();
      expect(screen.queryByRole('table')).not.toBeInTheDocument();
    });

    it('uses a custom domain and keeps values outside it on the edge', () => {
      const { container } = render(
        <Chart
          data={[
            { label: 'a', value: 5 },
            { label: 'b', value: 30 },
          ]}
          domain={[0, 20]}
          label="Series"
        />,
      );
      // 5 of 20 is a quarter of the way up; 30 is clamped to the top.
      expect(getPath(container)).toBe('M0 120L352 0');
    });

    it('leaves out values that are not finite, keeping the others in place', () => {
      const { container } = render(
        <Chart
          data={[
            { label: 'a', value: 0 },
            { label: 'b', value: Number.NaN },
            { label: 'c', value: 10 },
          ]}
          label="Series"
        />,
      );
      expect(getPath(container)).toBe('M0 160L352 0');
      expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('2 points'));
    });

    it('redraws in real pixels when the plot is resized', () => {
      const { resize } = stubResizeObserver();
      const { container } = render(
        <Chart
          data={[
            { label: 'a', value: 0 },
            { label: 'b', value: 10 },
          ]}
          label="Series"
        />,
      );
      expect(getPath(container)).toBe('M0 160L352 0');
      resize(600, 200);
      expect(screen.getByRole('img')).toHaveAttribute('viewBox', '0 0 600 200');
      expect(getPath(container)).toBe('M0 200L600 0');
      // A box that is not laid out yet is ignored.
      resize(0, 0);
      expect(screen.getByRole('img')).toHaveAttribute('viewBox', '0 0 600 200');
    });

    it('stops observing when it unmounts', () => {
      const { disconnect } = stubResizeObserver();
      const { unmount } = render(<Chart data={week} label="Series" />);
      unmount();
      expect(disconnect).toHaveBeenCalledTimes(1);
    });
  });

  describe('text alternative', () => {
    it('names the plot with a generated summary', () => {
      render(<Chart data={week} label="Total earnings:" />);
      expect(
        screen.getByRole('img', {
          name: 'Line chart with 4 points, from Mon (10) to Thu (50). Lowest 10 at Mon, highest 50 at Thu.',
        }),
      ).toBeInTheDocument();
    });

    it('summarises a single point', () => {
      render(<Chart data={[{ label: 'Mon', value: 10 }]} label="Series" />);
      expect(screen.getByRole('img', { name: 'Line chart with 1 point: Mon, 10.' })).toBeInTheDocument();
    });

    it('formats values with formatValue, in the summary and in the table', () => {
      const formatValue = vi.fn((value: number) => `$${value.toFixed(2)}`);
      render(<Chart data={week} label="Total earnings:" formatValue={formatValue} />);
      expect(screen.getByRole('img')).toHaveAccessibleName(
        'Line chart with 4 points, from Mon ($10.00) to Thu ($50.00). Lowest $10.00 at Mon, highest $50.00 at Thu.',
      );
      expect(screen.getByRole('cell', { name: '$30.00' })).toBeInTheDocument();
      expect(formatValue).toHaveBeenCalledWith(30, week[1], 1);
    });

    it('takes the summary as a string', () => {
      render(<Chart data={week} label="Series" summary="Guadagni in crescita da lunedì a giovedì." />);
      expect(
        screen.getByRole('img', { name: 'Guadagni in crescita da lunedì a giovedì.' }),
      ).toBeInTheDocument();
    });

    it('takes the summary as a function of the facts', () => {
      const summary = vi.fn(
        ({ count, min, max }: ChartSummary) =>
          `${count} punti, da ${min?.formattedValue} a ${max?.formattedValue}`,
      );
      render(<Chart data={week} label="Series" summary={summary} formatValue={(value) => `${value} €`} />);
      expect(screen.getByRole('img', { name: '4 punti, da 10 € a 50 €' })).toBeInTheDocument();
      expect(summary).toHaveBeenCalledWith({
        count: 4,
        first: { label: 'Mon', value: 10, formattedValue: '10 €' },
        last: { label: 'Thu', value: 50, formattedValue: '50 €' },
        min: { label: 'Mon', value: 10, formattedValue: '10 €' },
        max: { label: 'Thu', value: 50, formattedValue: '50 €' },
      });
    });

    it('repeats the data in a table named by the label, with a row header per point', () => {
      render(<Chart data={week} label="Total earnings:" />);
      const table = screen.getByRole('table', { name: 'Total earnings:' });
      const rows = within(table).getAllByRole('row');
      expect(rows).toHaveLength(4);
      expect(within(rows[1] as HTMLElement).getByRole('rowheader')).toHaveTextContent('Tue');
      expect(within(rows[1] as HTMLElement).getByRole('cell')).toHaveTextContent('30');
      expect(within(table).queryByRole('columnheader')).not.toBeInTheDocument();
    });

    it('adds column headers when they are given', () => {
      render(<Chart data={week} label="Total earnings:" tableHeaders={['Day', 'Earnings']} />);
      expect(screen.getByRole('columnheader', { name: 'Day' })).toBeInTheDocument();
      expect(screen.getByRole('columnheader', { name: 'Earnings' })).toBeInTheDocument();
      expect(screen.getAllByRole('row')).toHaveLength(5);
    });
  });

  it('lays out the navigation and leaves it interactive, with mouse and keyboard', async () => {
    const user = userEvent.setup();
    const onRange = vi.fn();
    render(
      <Chart
        data={week}
        label="Total earnings:"
        nav={
          <>
            <button type="button" aria-pressed="true" onClick={() => onRange('1H')}>
              1H
            </button>
            <button type="button" aria-pressed="false" onClick={() => onRange('1D')}>
              1D
            </button>
          </>
        }
      />,
    );
    await user.click(screen.getByRole('button', { name: '1D' }));
    expect(onRange).toHaveBeenLastCalledWith('1D');
    await user.tab({ shift: true });
    expect(screen.getByRole('button', { name: '1H' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onRange).toHaveBeenLastCalledWith('1H');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLElement>();
    render(<Chart ref={ref} className="custom" id="earnings" data-range="1w" data={week} label="Series" />);
    expect(ref.current).toBe(screen.getByRole('figure'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'earnings');
    expect(ref.current).toHaveAttribute('data-range', '1w');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <Chart
          data={week}
          label="Total earnings:"
          value="$226.88"
          change="+24%"
          tableHeaders={['Day', 'Earnings']}
          nav={
            <TopNav size="sm" aria-label="Range">
              <TopNav.Item href="#1h" current>
                1H
              </TopNav.Item>
              <TopNav.Item href="#1d">1D</TopNav.Item>
            </TopNav>
          }
        />
        <Chart data={[]} label="No data yet" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
