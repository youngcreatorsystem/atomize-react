import {
  cloneElement,
  createContext,
  forwardRef,
  isValidElement,
  useContext,
  useMemo,
  type AnchorHTMLAttributes,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Slot } from 'radix-ui';
import clsx from 'clsx';
import styles from './TopNav.module.css';

export const topNavSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
/** Looks Figma draws for the current item ("Type" `active_*`; `default` is the plain `active`). */
export const topNavActiveVariants = [
  'primary',
  'primary-light',
  'secondary',
  'default',
  'naked',
  'neutral',
] as const;
/** Looks Figma draws for the other items ("Type" `inactive` and `inactive_outlined`). */
export const topNavInactiveVariants = ['default', 'outlined'] as const;

export type TopNavSize = (typeof topNavSizes)[number];
export type TopNavActiveVariant = (typeof topNavActiveVariants)[number];
export type TopNavInactiveVariant = (typeof topNavInactiveVariants)[number];

interface TopNavContextValue {
  size: TopNavSize;
  activeVariant: TopNavActiveVariant;
  inactiveVariant: TopNavInactiveVariant;
}

const TopNavContext = createContext<TopNavContextValue>({
  size: 'md',
  activeVariant: 'primary-light',
  inactiveVariant: 'default',
});

export interface TopNavProps extends HTMLAttributes<HTMLElement> {
  /** Height, paddings, radius and type scale of the items, and the gap between them. */
  size?: TopNavSize;
  /**
   * How the current item is painted (Figma "Type" `active_*`). `default` is the
   * plain Figma `active`: a raised neutral surface. An item can override it.
   */
  activeVariant?: TopNavActiveVariant;
  /**
   * How the other items are painted (Figma "Type" `inactive` or
   * `inactive_outlined`). An item can override it.
   */
  inactiveVariant?: TopNavInactiveVariant;
  /** The destinations: `TopNav.Item` elements, laid out in a row. */
  children?: ReactNode;
  /**
   * Names the landmark for assistive technology, e.g. "Main". Needed as soon as
   * a page holds more than one navigation; `aria-labelledby` works too.
   */
  'aria-label'?: string;
}

export interface TopNavItemProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'aria-current'
> {
  /**
   * Marks the item as the page the user is on (Figma "Type" `active_*`): it is
   * painted with the active variant and exposed as `aria-current="page"`.
   */
  current?: boolean;
  /** Primary label. With `asChild`, the single link element to render, wrapping the label. */
  children?: ReactNode;
  /** Quieter text shown after the label, e.g. a count. */
  secondaryText?: ReactNode;
  /** Icon before the label. Sized by the item; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** Icon after the label. */
  rightIcon?: ReactNode;
  /** URL of a round image shown before the label (avatar, logo…). */
  imageSrc?: string;
  /** Overrides the navigation's `activeVariant` for this item. */
  activeVariant?: TopNavActiveVariant;
  /** Overrides the navigation's `inactiveVariant` for this item. */
  inactiveVariant?: TopNavInactiveVariant;
  /**
   * Render the single child element instead of an `<a>`, keeping the item's
   * look and props. Use it for router links:
   * `<TopNav.Item asChild current><Link to="/">Home</Link></TopNav.Item>`.
   */
  asChild?: boolean;
}

const activeClass: Record<TopNavActiveVariant, string | undefined> = {
  primary: styles.primary,
  'primary-light': styles.primaryLight,
  secondary: styles.secondary,
  default: styles.active,
  naked: styles.naked,
  neutral: styles.neutral,
};

const inactiveClass: Record<TopNavInactiveVariant, string | undefined> = {
  default: undefined,
  outlined: styles.outlined,
};

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false;

const TopNavRoot = forwardRef<HTMLElement, TopNavProps>(function TopNav(
  { size = 'md', activeVariant = 'primary-light', inactiveVariant = 'default', className, children, ...rest },
  ref,
) {
  const context = useMemo(
    () => ({ size, activeVariant, inactiveVariant }),
    [size, activeVariant, inactiveVariant],
  );

  return (
    <nav ref={ref} className={clsx(styles.root, styles[size], className)} {...rest}>
      <ul className={styles.list}>
        <TopNavContext.Provider value={context}>{children}</TopNavContext.Provider>
      </ul>
    </nav>
  );
});

/**
 * One destination of a `TopNav`: a link inside a list item. The ref,
 * `className` and every other attribute go to the link.
 */
export const TopNavItem = forwardRef<HTMLAnchorElement, TopNavItemProps>(function TopNavItem(
  {
    current = false,
    secondaryText,
    leftIcon,
    rightIcon,
    imageSrc,
    activeVariant,
    inactiveVariant,
    asChild = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  const context = useContext(TopNavContext);
  const hasLeft = Boolean(imageSrc) || isFilled(leftIcon);
  const classes = clsx(
    styles.link,
    styles[context.size],
    current
      ? activeClass[activeVariant ?? context.activeVariant]
      : inactiveClass[inactiveVariant ?? context.inactiveVariant],
    className,
  );

  const content = (label: ReactNode) => (
    <>
      {hasLeft ? (
        <span className={styles.left}>
          {imageSrc ? <img className={styles.image} src={imageSrc} alt="" /> : null}
          {leftIcon}
        </span>
      ) : null}
      {isFilled(label) ? (
        <span className={styles.text}>
          <span className={styles.primaryText}>{label}</span>
          {isFilled(secondaryText) ? (
            <>
              {/* Collapsed by the flex layout; keeps the two texts apart in the accessible name. */}{' '}
              <span className={styles.secondaryText}>{secondaryText}</span>
            </>
          ) : null}
        </span>
      ) : null}
      {isFilled(rightIcon) ? <span className={styles.right}>{rightIcon}</span> : null}
    </>
  );

  if (asChild && isValidElement(children)) {
    // The child keeps its own element (a router link) and receives the item's
    // structure as children.
    const child = children as ReactElement<{ children?: ReactNode }>;
    return (
      <li className={styles.item}>
        <Slot.Root
          ref={ref as never}
          className={classes}
          aria-current={current ? 'page' : undefined}
          {...rest}
        >
          {cloneElement(child, undefined, content(child.props.children))}
        </Slot.Root>
      </li>
    );
  }

  return (
    <li className={styles.item}>
      <a ref={ref} className={classes} aria-current={current ? 'page' : undefined} {...rest}>
        {content(children)}
      </a>
    </li>
  );
});

/**
 * Horizontal navigation between the main sections of a site or an app: a
 * `<nav>` landmark holding a list of links. Five sizes; the current item takes
 * one of six active looks, the others are plain or outlined.
 */
export const TopNav = Object.assign(TopNavRoot, { Item: TopNavItem });
