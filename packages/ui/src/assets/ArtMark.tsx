import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import type { ArtComponent } from './createArt';
import styles from './ArtMark.module.css';

export interface ArtMarkProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Width and height. A number is treated as px. Defaults to the
   * `--az-mark-size` custom property (set by parent components) or 24px.
   */
  size?: number | string;
  /** Accessible name. Without it the mark is decorative and hidden from assistive tech. */
  label?: string;
}

/** Internal: the element shared by Token, Network and Wallet. */
export const ArtMark = forwardRef<HTMLSpanElement, ArtMarkProps & { art: ArtComponent }>(function ArtMark(
  { art: Art, size, label, className, style, ...rest },
  ref,
) {
  const length = size === undefined ? undefined : typeof size === 'number' ? `${size}px` : size;
  return (
    <span
      ref={ref}
      className={clsx(styles.root, className)}
      style={length ? ({ '--_size': length, ...style } as CSSProperties) : style}
      {...(label ? { role: 'img', 'aria-label': label } : {})}
      {...rest}
    >
      <Art className={styles.art} />
    </span>
  );
});
