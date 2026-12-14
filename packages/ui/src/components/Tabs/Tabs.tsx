import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { Tabs as TabsPrimitive } from 'radix-ui';
import clsx from 'clsx';
import styles from './Tabs.module.css';

export const tabsSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
export const tabsActivationModes = ['automatic', 'manual'] as const;

export type TabsSize = (typeof tabsSizes)[number];
export type TabsActivationMode = (typeof tabsActivationModes)[number];

export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'dir'> {
  /** Height, spacing, icon size and type scale of the tab list. */
  size?: TabsSize;
  /** Value of the selected tab, when controlled. Use with `onValueChange`. */
  value?: string;
  /** Value of the tab selected at first, when uncontrolled. */
  defaultValue?: string;
  /** Called with the value of the tab the user selects. */
  onValueChange?: (value: string) => void;
  /**
   * `automatic` selects a tab as soon as the arrow keys focus it; `manual`
   * waits for Enter or Space. Use `manual` when showing a panel is expensive.
   */
  activationMode?: TabsActivationMode;
  /** Reading direction, for arrow-key navigation. Inherited from the document by default. */
  dir?: 'ltr' | 'rtl';
  /** A `Tabs.List` and one `Tabs.Panel` per tab. */
  children?: ReactNode;
}

export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
  /** Whether arrow-key navigation wraps from the last tab to the first. */
  loop?: boolean;
  /** The `Tabs.Tab` elements. */
  children?: ReactNode;
}

export interface TabsTabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'children'> {
  /** Links the tab to the `Tabs.Panel` with the same value. */
  value: string;
  /** Primary label. */
  children?: ReactNode;
  /** Quieter text shown after the label, e.g. a count. */
  secondaryText?: ReactNode;
  /** Icon before the label. Sized by the tabs; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** Icon after the label. */
  rightIcon?: ReactNode;
  /** URL of a round image shown before the label (avatar, token logo…). */
  imageSrc?: string;
}

export interface TabsPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** Links the panel to the `Tabs.Tab` with the same value. */
  value: string;
  /**
   * Keeps the panel in the DOM while its tab is not selected (it stays
   * hidden), e.g. to preserve the state of a form inside it.
   */
  forceMount?: boolean;
  /** Content shown while the tab is selected. */
  children?: ReactNode;
}

const isContent = (node: ReactNode) => node !== undefined && node !== null && node !== false;

const TabsRoot = forwardRef<HTMLDivElement, TabsProps>(function Tabs(
  { size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <TabsPrimitive.Root ref={ref} className={clsx(styles.root, styles[size], className)} {...rest}>
      {children}
    </TabsPrimitive.Root>
  );
});

/** The row of tabs. Name it with `aria-label` or `aria-labelledby`. */
export const TabsList = forwardRef<HTMLDivElement, TabsListProps>(function TabsList(
  { className, children, ...rest },
  ref,
) {
  return (
    <TabsPrimitive.List ref={ref} className={clsx(styles.list, className)} {...rest}>
      {children}
    </TabsPrimitive.List>
  );
});

/** One tab of a `Tabs.List`. Selecting it shows the panel with the same value. */
export const TabsTab = forwardRef<HTMLButtonElement, TabsTabProps>(function TabsTab(
  { value, secondaryText, leftIcon, rightIcon, imageSrc, className, children, ...rest },
  ref,
) {
  const hasLeft = Boolean(imageSrc) || isContent(leftIcon);
  const hasLabel = isContent(children);
  const hasSecondary = isContent(secondaryText);
  return (
    <TabsPrimitive.Trigger ref={ref} value={value} className={clsx(styles.tab, className)} {...rest}>
      {hasLeft ? (
        <span className={styles.left}>
          {imageSrc ? <img className={styles.image} src={imageSrc} alt="" /> : null}
          {leftIcon}
        </span>
      ) : null}
      {hasLabel || hasSecondary ? (
        <span className={styles.text}>
          {hasLabel ? <span className={styles.primaryText}>{children}</span> : null}
          {/* The space is collapsed by the flex layout; it keeps the two texts apart in the accessible name. */}
          {hasLabel && hasSecondary ? ' ' : null}
          {hasSecondary ? <span className={styles.secondaryText}>{secondaryText}</span> : null}
        </span>
      ) : null}
      {isContent(rightIcon) ? <span className={styles.right}>{rightIcon}</span> : null}
    </TabsPrimitive.Trigger>
  );
});

/** The content of one tab. Only the panel of the selected tab is rendered. */
export const TabsPanel = forwardRef<HTMLDivElement, TabsPanelProps>(function TabsPanel(
  { value, forceMount = false, className, children, ...rest },
  ref,
) {
  return (
    <TabsPrimitive.Content
      ref={ref}
      value={value}
      forceMount={forceMount || undefined}
      className={clsx(styles.panel, className)}
      {...rest}
    >
      {children}
    </TabsPrimitive.Content>
  );
});

/**
 * Switches between panels of related content with a row of tabs. The arrow
 * keys move between tabs, Home and End jump to the first and the last, and Tab
 * moves into the selected panel.
 */
export const Tabs = Object.assign(TabsRoot, { List: TabsList, Tab: TabsTab, Panel: TabsPanel });
