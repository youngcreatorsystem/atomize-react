import { forwardRef, useMemo, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { roundPath, squarePath, toMatrix, type QRCodeErrorCorrection } from './matrix';
import styles from './QRCode.module.css';

export const qrCodeVariants = ['square', 'round'] as const;
export type QRCodeVariant = (typeof qrCodeVariants)[number];
export const qrCodeErrorCorrections = ['L', 'M', 'Q', 'H'] as const;
export type { QRCodeErrorCorrection };

/** Figma leaves 8px around a 112px symbol: the margin is 1/14 of the symbol on every side. */
const MARGIN = 8 / 112;

export interface QRCodeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** What the code contains: a URL, a wallet address, any text. */
  value: string;
  /** Accessible name, e.g. "QR code to pay invoice 42". The value itself is not announced. */
  label: string;
  /**
   * How modules are drawn: plain squares, or dots with rounded corner markers.
   * @default 'square'
   */
  variant?: QRCodeVariant;
  /**
   * Width and height, margin included. A number is treated as px.
   * @default 128px
   */
  size?: number | string;
  /**
   * How much of the code can be damaged or covered and still be read: L 7%, M 15%, Q 25%, H 30%.
   * Higher levels make the code denser.
   * @default 'M'
   */
  errorCorrection?: QRCodeErrorCorrection;
}

/**
 * A QR code for `value`, drawn in the text colour of the theme.
 * Throws a RangeError if the value is too long for a QR code at the chosen error correction.
 */
export const QRCode = forwardRef<HTMLSpanElement, QRCodeProps>(function QRCode(
  { value, label, variant = 'square', size, errorCorrection = 'M', className, style, ...rest },
  ref,
) {
  const { path, modules } = useMemo(() => {
    const matrix = toMatrix(value, errorCorrection);
    return { path: variant === 'round' ? roundPath(matrix) : squarePath(matrix), modules: matrix.length };
  }, [value, errorCorrection, variant]);
  const margin = modules * MARGIN;
  const length = size === undefined ? undefined : typeof size === 'number' ? `${size}px` : size;
  return (
    <span
      ref={ref}
      role="img"
      aria-label={label}
      className={clsx(styles.root, className)}
      style={length ? ({ '--_size': length, ...style } as CSSProperties) : style}
      data-variant={variant}
      {...rest}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox={`${-margin} ${-margin} ${modules + margin * 2} ${modules + margin * 2}`}
        className={styles.code}
        aria-hidden
        focusable="false"
        shapeRendering={variant === 'square' ? 'crispEdges' : undefined}
      >
        <path d={path} fill="currentColor" fillRule="evenodd" />
      </svg>
    </span>
  );
});
