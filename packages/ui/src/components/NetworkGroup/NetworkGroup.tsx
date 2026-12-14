import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { Button } from '../Button';
import { flattenChildren } from '../ButtonGroup/flattenChildren';
import styles from './NetworkGroup.module.css';

export const networkGroupSizes = ['xxs', 'xs', 'icon'] as const;

export type NetworkGroupSize = (typeof networkGroupSizes)[number];

/** Figma fills the 24px box of the `icon` size with a two by two grid. */
const ICON_CAPACITY = 4;

export interface NetworkGroupProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * `xxs` and `xs` are rows of overlapping 16px and 24px networks. `icon`
   * packs the first four networks into a 24px square, to stand where an icon
   * would.
   */
  size?: NetworkGroupSize;
  /**
   * The networks, in order: each one overlaps the one before it. Pass
   * `Network` elements; the group sizes them.
   */
  children?: ReactNode;
  /**
   * The most networks to draw. The ones left out are counted by the "+N"
   * button. Without it every network is drawn. The `icon` size never draws
   * more than four, and has no button.
   */
  max?: number;
  /**
   * How many networks the group stands for, when that is more than the ones
   * passed. The "+N" button counts up to it.
   */
  total?: number;
  /**
   * Attributes for the "+N" button: `onClick` to reveal the rest, an
   * `aria-label` that says what the number counts, `aria-expanded`…
   */
  moreProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;
}

/**
 * The networks something is available on: a row of overlapping marks closed by
 * a "+N" button when there are more, or four marks packed into the space of an icon.
 */
export const NetworkGroup = forwardRef<HTMLSpanElement, NetworkGroupProps>(function NetworkGroup(
  { size = 'xs', max, total, moreProps, className, children, ...rest },
  ref,
) {
  const networks = flattenChildren(children);
  const limit = size === 'icon' ? Math.min(max ?? ICON_CAPACITY, ICON_CAPACITY) : max;
  const shown = limit === undefined ? networks : networks.slice(0, Math.max(0, limit));
  // Figma draws no "+N" in the icon: there the surplus is not shown.
  const surplus = size === 'icon' ? 0 : Math.max(total ?? 0, networks.length) - shown.length;
  // A group is only worth announcing when it has a name.
  const labelled = Boolean(rest['aria-label'] ?? rest['aria-labelledby']);

  return (
    <span
      ref={ref}
      role={labelled ? 'group' : undefined}
      className={clsx(styles.root, styles[size], className)}
      {...rest}
    >
      {shown}
      {surplus > 0 ? (
        <Button
          {...moreProps}
          variant="secondary"
          size="xs"
          className={clsx(styles.more, moreProps?.className)}
        >
          +{surplus}
        </Button>
      ) : null}
    </span>
  );
});
