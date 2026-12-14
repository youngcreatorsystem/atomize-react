import { forwardRef, type HTMLAttributes, type ReactNode, type Ref, type UIEventHandler } from 'react';
import { ScrollArea } from 'radix-ui';
import clsx from 'clsx';
import styles from './Scroller.module.css';

export const scrollerOrientations = ['vertical', 'horizontal', 'both'] as const;
export const scrollerTypes = ['hover', 'scroll', 'auto', 'always'] as const;

export type ScrollerOrientation = (typeof scrollerOrientations)[number];
export type ScrollerType = (typeof scrollerTypes)[number];

export interface ScrollerProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'dir' | 'onScroll' | 'aria-label' | 'aria-labelledby'
> {
  /**
   * Axes the content scrolls on, each with its scrollbar (Figma "Type":
   * `vertical`, `horizontal`). `both` scrolls on the two axes. Content that
   * overflows on an axis that does not scroll is clipped.
   */
  orientation?: ScrollerOrientation;
  /**
   * When the scrollbars show: `hover` while the pointer is over the scroller,
   * `scroll` while the content is being scrolled, `auto` whenever the content
   * overflows, `always` even when it does not.
   */
  type?: ScrollerType;
  /**
   * Milliseconds the scrollbars stay visible after the pointer leaves
   * (`hover`) or the scrolling stops (`scroll`).
   */
  scrollHideDelay?: number;
  /**
   * Reading direction; puts the vertical scrollbar on the end side. It is not
   * inherited from the DOM: pass `rtl`, or wrap the app in Radix's
   * `Direction.Provider`, for right-to-left layouts.
   */
  dir?: 'ltr' | 'rtl';
  /**
   * Makes the scrolling area a tab stop, so it can be scrolled with the arrow
   * keys, Page Up/Down, Home/End and Space. Turn it off only when the content
   * has focusable elements of its own that reach every part of it.
   */
  focusable?: boolean;
  /**
   * Names the scrolling area for assistive technology, which then exposes it as
   * a region. Give a name (this or `aria-labelledby`) whenever the area is
   * focusable, so a screen reader says what the keyboard has landed on.
   */
  'aria-label'?: string;
  /** Id of the element that names the scrolling area, e.g. its visible heading. */
  'aria-labelledby'?: string;
  /** Called while the content scrolls. Attached to the scrolling element, where the event fires. */
  onScroll?: UIEventHandler<HTMLDivElement>;
  /**
   * Ref to the element that actually scrolls, to read or set `scrollTop` /
   * `scrollLeft` or call `scrollTo`. The component's own `ref` is the outer box.
   */
  viewportRef?: Ref<HTMLDivElement>;
  /** The content to scroll. Size the scroller itself (height, max-height, width) with `className` or `style`. */
  children?: ReactNode;
}

/**
 * A scroll container with the Atomize scrollbars in place of the native ones.
 * The content still scrolls natively — wheel, touch, keyboard — and the area
 * is a named, focusable region for keyboard and screen-reader users.
 */
export const Scroller = forwardRef<HTMLDivElement, ScrollerProps>(function Scroller(
  {
    orientation = 'vertical',
    type = 'hover',
    scrollHideDelay = 600,
    dir,
    focusable = true,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    onScroll,
    viewportRef,
    className,
    children,
    ...rest
  },
  ref,
) {
  const vertical = orientation !== 'horizontal';
  const horizontal = orientation !== 'vertical';
  const named = Boolean(ariaLabel) || Boolean(ariaLabelledby);

  return (
    <ScrollArea.Root
      ref={ref}
      type={type}
      scrollHideDelay={scrollHideDelay}
      dir={dir}
      className={clsx(styles.root, className)}
      {...rest}
    >
      <ScrollArea.Viewport
        ref={viewportRef}
        className={styles.viewport}
        // A scrolling area nobody can focus cannot be scrolled from the keyboard.
        tabIndex={focusable ? 0 : undefined}
        role={named ? 'region' : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledby}
        onScroll={onScroll}
      >
        {children}
      </ScrollArea.Viewport>
      {vertical ? (
        <ScrollArea.Scrollbar orientation="vertical" className={clsx(styles.scrollbar, styles.vertical)}>
          <ScrollArea.Thumb className={styles.thumb} />
        </ScrollArea.Scrollbar>
      ) : null}
      {horizontal ? (
        <ScrollArea.Scrollbar orientation="horizontal" className={clsx(styles.scrollbar, styles.horizontal)}>
          <ScrollArea.Thumb className={styles.thumb} />
        </ScrollArea.Scrollbar>
      ) : null}
      {vertical && horizontal ? <ScrollArea.Corner /> : null}
    </ScrollArea.Root>
  );
});
