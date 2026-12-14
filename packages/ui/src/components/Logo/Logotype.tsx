import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { LogotypeArt } from '../../assets/generated/logos';
import { toLength } from './Logomark';
import styles from './Logo.module.css';

export interface LogotypeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Height; the width follows. A number is treated as px. Defaults to the 192px Figma draws. */
  size?: number | string;
  /** Accessible name, e.g. the brand. Without it the wordmark is decorative. */
  label?: string;
}

/** The brand name as a wordmark. */
export const Logotype = forwardRef<HTMLSpanElement, LogotypeProps>(function Logotype(
  { size, label, className, style, ...rest },
  ref,
) {
  const length = toLength(size);
  return (
    <span
      ref={ref}
      className={clsx(styles.root, className)}
      style={length ? ({ '--_size': length, ...style } as CSSProperties) : style}
      {...(label ? { role: 'img', 'aria-label': label } : {})}
      {...rest}
    >
      <LogotypeArt className={styles.art} />
    </span>
  );
});
