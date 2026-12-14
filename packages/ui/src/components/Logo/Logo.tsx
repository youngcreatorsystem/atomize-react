import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Logomark, toLength, type LogomarkVariant } from './Logomark';
import { Logotype } from './Logotype';
import styles from './Logo.module.css';

export interface LogoProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Variant of the mark. Figma draws the logo with `default`. */
  variant?: LogomarkVariant;
  /** Height; the width follows. A number is treated as px. Defaults to the 192px Figma draws. */
  size?: number | string;
  /** Accessible name, e.g. the brand. Without it the logo is decorative. */
  label?: string;
}

/** The full logo: mark and wordmark side by side. */
export const Logo = forwardRef<HTMLSpanElement, LogoProps>(function Logo(
  { variant = 'default', size, label, className, style, ...rest },
  ref,
) {
  const length = toLength(size);
  return (
    <span
      ref={ref}
      className={clsx(styles.root, styles.logo, className)}
      style={length ? ({ '--_size': length, ...style } as CSSProperties) : style}
      {...(label ? { role: 'img', 'aria-label': label } : {})}
      {...rest}
    >
      <Logomark variant={variant} size="100%" />
      <Logotype size="100%" />
    </span>
  );
});
