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
import styles from './MobileNav.module.css';

export const mobileNavVariants = ['default', 'floating'] as const;
export const mobileNavSizes = ['md', 'lg'] as const;
/** Sizes Figma draws for the `default` variant. */
export const mobileNavDefaultSizes = ['lg'] as const;
/** Looks Figma draws for the current item ("Type" `active_*`; `default` is the plain `active`). */
export const mobileNavActiveVariants = [
  'primary',
  'primary-light',
  'primary-naked',
  'neutral',
  'default',
  'naked',
] as const;

export type MobileNavVariant = (typeof mobileNavVariants)[number];
export type MobileNavSize = (typeof mobileNavSizes)[number];
export type MobileNavDefaultSize = (typeof mobileNavDefaultSizes)[number];
export type MobileNavActiveVariant = (typeof mobileNavActiveVariants)[number];

interface MobileNavContextValue {
  size: MobileNavSize;
  activeVariant: MobileNavActiveVariant;
}

const MobileNavContext = createContext<MobileNavContextValue>({ size: 'lg', activeVariant: 'default' });

interface MobileNavBaseProps extends HTMLAttributes<HTMLElement> {
  /**
   * How the current item is painted (Figma "Type" `active_*`). `default` is the
   * plain Figma `active`: a raised neutral surface. An item can override it.
   */
  activeVariant?: MobileNavActiveVariant;
  /** The destinations: `MobileNav.Item` elements, sharing the width equally. */
  children?: ReactNode;
  /**
   * Names the landmark for assistive technology, e.g. "Main". Needed as soon as
   * a page holds more than one navigation; `aria-labelledby` works too.
   */
  'aria-label'?: string;
}

interface MobileNavDefaultProps extends MobileNavBaseProps {
  /**
   * Shape of the bar (Figma "Type"). `default` is docked to the bottom of the
   * screen, with room for the home indicator; `floating` is a detached pill.
   */
  variant?: 'default';
  /** Size of the items and radius of the bar. The `default` variant only exists in `lg`. */
  size?: MobileNavDefaultSize;
  /**
   * Draws the home indicator of the device under the items, as Figma does for
   * the `default` variant. Turn it off where the system draws its own.
   */
  homeIndicator?: boolean;
}

interface MobileNavFloatingProps extends MobileNavBaseProps {
  variant: 'floating';
  size?: MobileNavSize;
  homeIndicator?: undefined;
}

export type MobileNavProps = MobileNavDefaultProps | MobileNavFloatingProps;

export interface MobileNavItemProps extends Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  'children' | 'aria-current'
> {
  /**
   * Marks the item as the page the user is on (Figma "Type" `active_*`): it is
   * painted with the active variant and exposed as `aria-current="page"`.
   */
  current?: boolean;
  /** Label under the icon. With `asChild`, the single link element to render, wrapping the label. */
  children?: ReactNode;
  /** Icon above the label. Sized by the item; pass an `Icon*` component. */
  icon?: ReactNode;
  /** URL of a round image shown above the label (avatar, logo…). */
  imageSrc?: string;
  /** Overrides the navigation's `activeVariant` for this item. */
  activeVariant?: MobileNavActiveVariant;
  /**
   * Render the single child element instead of an `<a>`, keeping the item's
   * look and props. Use it for router links:
   * `<MobileNav.Item asChild current><Link to="/">Home</Link></MobileNav.Item>`.
   */
  asChild?: boolean;
}

const activeClass: Record<MobileNavActiveVariant, string | undefined> = {
  primary: styles.primary,
  'primary-light': styles.primaryLight,
  'primary-naked': styles.primaryNaked,
  neutral: styles.neutral,
  default: styles.active,
  naked: styles.naked,
};

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false;

const MobileNavRoot = forwardRef<HTMLElement, MobileNavProps>(function MobileNav(
  {
    variant = 'default',
    size: sizeProp = 'lg',
    activeVariant = 'default',
    homeIndicator = true,
    className,
    children,
    ...rest
  },
  ref,
) {
  // The types already forbid a size Figma does not draw for the default
  // variant; untyped callers fall back to `lg` instead of a half-styled bar.
  const size: MobileNavSize = variant === 'default' ? 'lg' : sizeProp;
  const context = useMemo(() => ({ size, activeVariant }), [size, activeVariant]);

  return (
    <nav ref={ref} className={clsx(styles.root, styles[variant], styles[size], className)} {...rest}>
      <ul className={styles.list}>
        <MobileNavContext.Provider value={context}>{children}</MobileNavContext.Provider>
      </ul>
      {variant === 'default' && homeIndicator ? (
        <span className={styles.homeIndicator} aria-hidden="true" />
      ) : null}
    </nav>
  );
});

/**
 * One destination of a `MobileNav`: a link inside a list item, with an icon or
 * an image above a short label. The ref, `className` and every other attribute
 * go to the link.
 */
export const MobileNavItem = forwardRef<HTMLAnchorElement, MobileNavItemProps>(function MobileNavItem(
  { current = false, icon, imageSrc, activeVariant, asChild = false, className, children, ...rest },
  ref,
) {
  const context = useContext(MobileNavContext);
  const hasTop = Boolean(imageSrc) || isFilled(icon);
  const classes = clsx(
    styles.link,
    styles[context.size],
    current ? activeClass[activeVariant ?? context.activeVariant] : styles.inactive,
    className,
  );

  const content = (label: ReactNode) => (
    <>
      {hasTop ? (
        <span className={styles.top}>
          {imageSrc ? <img className={styles.image} src={imageSrc} alt="" /> : null}
          {icon}
        </span>
      ) : null}
      {isFilled(label) ? <span className={styles.text}>{label}</span> : null}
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
 * Bottom navigation for small screens: a `<nav>` landmark holding a row of
 * links that share the width equally, each an icon above a short label. Docked
 * (`default`) or detached (`floating`), with six looks for the current item.
 */
export const MobileNav = Object.assign(MobileNavRoot, { Item: MobileNavItem });
