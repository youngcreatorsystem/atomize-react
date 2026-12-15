import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './SiteHeader.module.css';

/**
 * The header bars the desktop example screens draw. `bar` is the edge-to-edge
 * gradient bar of "Example 1 — Portfolio", `plain` the taller bar with only a
 * hairline under it of "Example 3 — Portfolio", `floating` the rounded bar
 * inset from the edges of "Example 4 — Pricing", `raised` the bar lifted by a
 * shadow of "Example 5 — Landing".
 */
export const siteHeaderVariants = ['bar', 'plain', 'floating', 'raised'] as const;

export type SiteHeaderVariant = (typeof siteHeaderVariants)[number];

export interface SiteHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Surface, paddings, height and radius of the bar, as one of the example screens draws it. */
  variant?: SiteHeaderVariant;
  /** Content at the start of the bar: a logo, or the navigation when there is no logo. */
  start?: ReactNode;
  /**
   * Content kept in the middle of the bar, whatever the width of the two sides:
   * the navigation. Below 768px it moves to a row of its own, under the sides.
   */
  center?: ReactNode;
  /** Content at the end of the bar: actions, or the navigation. */
  end?: ReactNode;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false;

/**
 * The header of an example screen: a `<header>` landmark with a blurred
 * surface and up to three groups of content. Figma draws these bars in the
 * frames themselves, not as a component, so they live with the templates.
 * A group that does not fit the bar scrolls sideways instead of widening the page.
 */
export const SiteHeader = forwardRef<HTMLElement, SiteHeaderProps>(function SiteHeader(
  { variant = 'bar', start, center, end, className, ...rest },
  ref,
) {
  const centered = isFilled(center);
  return (
    <header
      ref={ref}
      className={clsx(styles.root, styles[variant], centered && styles.centered, className)}
      {...rest}
    >
      {/* With a centred group the two sides always exist: they keep it in the middle. */}
      {centered || isFilled(start) ? <div className={clsx(styles.group, styles.start)}>{start}</div> : null}
      {centered ? <div className={clsx(styles.group, styles.center)}>{center}</div> : null}
      {centered || isFilled(end) ? <div className={clsx(styles.group, styles.end)}>{end}</div> : null}
    </header>
  );
});
