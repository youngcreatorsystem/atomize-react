import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import {
  LogomarkCustomArt,
  LogomarkDefaultArt,
  LogomarkNakedArt,
  LogomarkPlaceholderArt,
  LogomarkPlusArt,
} from '../../assets/generated/logos';
import type { ArtComponent } from '../../assets/createArt';
import styles from './Logo.module.css';

export const logomarkVariants = ['default', 'naked', 'plus', 'custom', 'placeholder'] as const;
export type LogomarkVariant = (typeof logomarkVariants)[number];

const art: Record<LogomarkVariant, ArtComponent> = {
  default: LogomarkDefaultArt,
  naked: LogomarkNakedArt,
  plus: LogomarkPlusArt,
  custom: LogomarkCustomArt,
  placeholder: LogomarkPlaceholderArt,
};

/** A number is treated as px. */
export const toLength = (size: number | string | undefined) =>
  size === undefined ? undefined : typeof size === 'number' ? `${size}px` : size;

export interface LogomarkProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Figma "type". `default`, `plus` and `custom` sit on a tile (neutral, brand
   * colour, or the colour in the `--az-logomark-color` custom property);
   * `naked` is the glyph alone; `placeholder` stands in until a brand mark exists.
   */
  variant?: LogomarkVariant;
  /** Height and width. A number is treated as px. Defaults to the 192px Figma draws. */
  size?: number | string;
  /** Accessible name, e.g. the brand. Without it the mark is decorative. */
  label?: string;
}

/** The brand symbol on its own. */
export const Logomark = forwardRef<HTMLSpanElement, LogomarkProps>(function Logomark(
  { variant = 'default', size, label, className, style, ...rest },
  ref,
) {
  const Art = art[variant];
  const length = toLength(size);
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
