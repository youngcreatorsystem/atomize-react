import { forwardRef, useEffect, useId, useRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { IconArrowRightUp, IconInfo } from '../../icons';
import { FeatureIcon } from '../FeatureIcon';
import styles from './Chart.module.css';

/** One point of the series. */
export interface ChartDatum {
  /** Name of the point on the horizontal axis: a date, an hour, a category. Read in the text alternative. */
  label: string;
  /** Value of the point. Points whose value is not a finite number are left out of the line. */
  value: number;
}

/** A point of the series with its value already formatted, as handed to `summary`. */
export interface ChartSummaryPoint extends ChartDatum {
  /** `value` passed through `formatValue`. */
  formattedValue: string;
}

/** What the default text alternative is built from; a `summary` function receives it. */
export interface ChartSummary {
  /** Number of points drawn. */
  count: number;
  /** First and last point drawn, in the order of `data`. Missing when there is no data. */
  first?: ChartSummaryPoint;
  last?: ChartSummaryPoint;
  /** Points with the lowest and the highest value. Missing when there is no data. */
  min?: ChartSummaryPoint;
  max?: ChartSummaryPoint;
}

export interface ChartProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /**
   * The series, in order: one point per entry, evenly spaced from the start to
   * the end of the plot.
   */
  data: readonly ChartDatum[];
  /** What the chart measures, e.g. "Total earnings:". It is the caption of the figure. */
  label: ReactNode;
  /**
   * Small icon before the label; pass an `Icon*` component, sized and coloured
   * by the card. Defaults to the info icon Figma draws; `null` removes it.
   */
  labelIcon?: ReactNode;
  /** The headline figure, already formatted, e.g. "$226.88" (Figma "Primary_text"). */
  value?: ReactNode;
  /**
   * How much the figure moved, already formatted and signed, e.g. "+24%".
   * Painted in the success colour, the only one Figma draws.
   */
  change?: ReactNode;
  /**
   * Icon in the round badge of the top corner; pass an `Icon*` component.
   * Defaults to the arrow Figma draws; `null` removes the badge. It is
   * decorative: the card is not interactive.
   */
  icon?: ReactNode;
  /**
   * Navigation under the plot, centred: Figma draws a `TopNav` size `sm` that
   * switches the time range (1H, 1D, 1W…). The chart only lays it out: change
   * `data` when the selection changes.
   */
  nav?: ReactNode;
  /**
   * Values at the bottom and at the top of the plot. Defaults to the lowest
   * and the highest value of `data`, as Figma draws it: the line touches both
   * edges. Values outside the domain are drawn on the edge.
   */
  domain?: readonly [min: number, max: number];
  /**
   * Formats a value for the text alternative and the data table. Defaults to
   * `String(value)`: pass your own for currencies, units and locales, e.g.
   * `(value) => currency.format(value)`.
   */
  formatValue?: (value: number, datum: ChartDatum, index: number) => string;
  /**
   * Text alternative of the plot, read as the name of the image. By default an
   * English sentence with the number of points, the first, last, lowest and
   * highest value. Pass a string, or a function of the same facts to translate it.
   */
  summary?: string | ((summary: ChartSummary) => string);
  /**
   * Column headers of the visually hidden data table: the name of the
   * horizontal axis and of the values, e.g. `['Day', 'Earnings']`. Without
   * them the table has row headers only.
   */
  tableHeaders?: readonly [label: string, value: string];
}

/** The plot Figma draws, used until the real size is measured (and where it cannot be). */
const FIGMA_PLOT = { width: 352, height: 160 } as const;
/** Figma rounds the vertices of the line with a 6px radius. */
const CORNER_RADIUS = 6;

interface Point {
  x: number;
  y: number;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';
const round = (value: number) => Math.round(value * 100) / 100;
const at = (point: Point) => `${round(point.x)} ${round(point.y)}`;

/**
 * Point scale on x (first point on the start edge, last on the end edge) and
 * linear scale on y (domain minimum on the bottom edge, maximum on the top).
 */
function scalePoints(
  data: readonly ChartDatum[],
  [min, max]: readonly [number, number],
  width: number,
  height: number,
): Point[] {
  const span = max - min;
  const points: Point[] = [];
  data.forEach((datum, index) => {
    if (!Number.isFinite(datum.value)) return;
    const ratio = span > 0 ? Math.min(1, Math.max(0, (datum.value - min) / span)) : 0.5;
    points.push({
      x: data.length > 1 ? (index / (data.length - 1)) * width : width / 2,
      y: height - ratio * height,
    });
  });
  return points;
}

/** A polyline through the points, each vertex rounded by an arc of the given radius. */
function linePath(points: readonly Point[], radius: number): string {
  const first = points[0];
  if (!first) return '';
  // A single point: a zero-length line, which the round cap turns into a dot.
  if (points.length === 1) return `M${at(first)}h0`;
  let path = `M${at(first)}`;
  for (let index = 1; index < points.length; index++) {
    const previous = points[index - 1] as Point;
    const current = points[index] as Point;
    const next = points[index + 1];
    if (!next) {
      path += `L${at(current)}`;
      break;
    }
    const inLength = Math.hypot(previous.x - current.x, previous.y - current.y);
    const outLength = Math.hypot(next.x - current.x, next.y - current.y);
    if (inLength === 0 || outLength === 0) continue;
    // Unit vectors from the vertex back along the incoming arm and on along the outgoing one.
    const ux = (previous.x - current.x) / inLength;
    const uy = (previous.y - current.y) / inLength;
    const vx = (next.x - current.x) / outLength;
    const vy = (next.y - current.y) / outLength;
    const angle = Math.acos(Math.min(1, Math.max(-1, ux * vx + uy * vy)));
    const half = Math.tan(angle / 2);
    // The arc touches both arms at the same distance from the vertex, never past the middle of either.
    const tangent = Math.min(radius / half, inLength / 2, outLength / 2);
    const arcRadius = tangent * half;
    if (!Number.isFinite(arcRadius) || arcRadius < 0.01 || Math.PI - angle < 0.001) {
      path += `L${at(current)}`;
      continue;
    }
    const start = { x: current.x + ux * tangent, y: current.y + uy * tangent };
    const end = { x: current.x + vx * tangent, y: current.y + vy * tangent };
    const sweep = ux * vy - uy * vx < 0 ? 1 : 0;
    path += `L${at(start)}A${round(arcRadius)} ${round(arcRadius)} 0 0 ${sweep} ${at(end)}`;
  }
  return path;
}

function defaultSummary({ count, first, last, min, max }: ChartSummary): string {
  if (!first || !last || !min || !max) return 'Line chart, no data.';
  if (count === 1) return `Line chart with 1 point: ${first.label}, ${first.formattedValue}.`;
  return (
    `Line chart with ${count} points, from ${first.label} (${first.formattedValue}) ` +
    `to ${last.label} (${last.formattedValue}). ` +
    `Lowest ${min.formattedValue} at ${min.label}, highest ${max.formattedValue} at ${max.label}.`
  );
}

/**
 * A figure of a dashboard with its trend: label, value and change above a
 * line chart drawn from `data`, and room for a range switcher under it. The
 * plot follows the width of the card and comes with a text alternative and a
 * visually hidden data table.
 */
export const Chart = forwardRef<HTMLElement, ChartProps>(function Chart(
  {
    data,
    label,
    labelIcon = <IconInfo />,
    value,
    change,
    icon = <IconArrowRightUp />,
    nav,
    domain,
    formatValue = String,
    summary,
    tableHeaders,
    className,
    ...rest
  },
  ref,
) {
  const labelId = useId();
  const plotRef = useRef<HTMLDivElement>(null);
  const [plot, setPlot] = useState<{ width: number; height: number }>(FIGMA_PLOT);

  // The plot is drawn in real pixels, so the stroke and the rounded vertices
  // keep their size at any width: follow the size of the box.
  useEffect(() => {
    const element = plotRef.current;
    if (!element || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      const { width, height } = entry.contentRect;
      if (width <= 0 || height <= 0) return;
      setPlot((current) =>
        current.width === width && current.height === height ? current : { width, height },
      );
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const rows: ChartSummaryPoint[] = data.map((datum, index) => ({
    ...datum,
    formattedValue: formatValue(datum.value, datum, index),
  }));
  const drawn = rows.filter((row) => Number.isFinite(row.value));
  const lowest = drawn.reduce<ChartSummaryPoint | undefined>(
    (found, datum) => (found && found.value <= datum.value ? found : datum),
    undefined,
  );
  const highest = drawn.reduce<ChartSummaryPoint | undefined>(
    (found, datum) => (found && found.value >= datum.value ? found : datum),
    undefined,
  );
  const facts: ChartSummary = {
    count: drawn.length,
    first: drawn[0],
    last: drawn[drawn.length - 1],
    min: lowest,
    max: highest,
  };
  const description =
    typeof summary === 'string' ? summary : summary ? summary(facts) : defaultSummary(facts);

  const extent: readonly [number, number] = domain ?? [lowest?.value ?? 0, highest?.value ?? 0];
  const path = linePath(scalePoints(data, extent, plot.width, plot.height), CORNER_RADIUS);

  return (
    <figure ref={ref} className={clsx(styles.root, className)} {...rest}>
      <figcaption className={styles.header}>
        <div className={styles.text}>
          <div className={styles.label}>
            {isFilled(labelIcon) ? <span className={styles.labelIcon}>{labelIcon}</span> : null}
            <span id={labelId} className={styles.labelText}>
              {label}
            </span>
          </div>
          {isFilled(value) || isFilled(change) ? (
            <div className={styles.primary}>
              {isFilled(value) ? (
                // Figma pins this text to "Typeface_2", whatever the theme.
                <span className={styles.value} data-az-typeface="2">
                  {value}
                </span>
              ) : null}
              {isFilled(value) && isFilled(change) ? ' ' : null}
              {isFilled(change) ? <span className={styles.change}>{change}</span> : null}
            </div>
          ) : null}
        </div>
        {isFilled(icon) ? (
          // Figma pins the header to the "Round" radius mode: the badge is always a circle.
          <span className={styles.badge} data-az-radius="round">
            <FeatureIcon variant="tertiary" size="xs">
              {icon}
            </FeatureIcon>
          </span>
        ) : null}
      </figcaption>
      <div className={styles.body}>
        <div className={styles.panel}>
          <div ref={plotRef} className={styles.plot}>
            <svg
              className={styles.svg}
              viewBox={`0 0 ${plot.width} ${plot.height}`}
              // Until the box is measured the Figma plot is stretched to fit it.
              preserveAspectRatio="none"
              role="img"
              aria-label={description}
              focusable="false"
            >
              {path ? <path className={styles.line} d={path} /> : null}
            </svg>
          </div>
          {rows.length > 0 ? (
            <table className={styles.table} aria-labelledby={labelId}>
              {tableHeaders ? (
                <thead>
                  <tr>
                    <th scope="col">{tableHeaders[0]}</th>
                    <th scope="col">{tableHeaders[1]}</th>
                  </tr>
                </thead>
              ) : null}
              <tbody>
                {rows.map((row, index) => (
                  <tr key={index}>
                    <th scope="row">{row.label}</th>
                    <td>{row.formattedValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}
          {isFilled(nav) ? (
            // Also pinned to the "Round" radius mode in Figma: the switcher is a pill.
            <div className={styles.nav} data-az-radius="round">
              {nav}
            </div>
          ) : null}
        </div>
      </div>
    </figure>
  );
});
