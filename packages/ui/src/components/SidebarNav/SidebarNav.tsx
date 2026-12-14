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
import { Tag, type TagSize, type TagVariant } from '../Tag';
import styles from './SidebarNav.module.css';

export const sidebarNavSizes = ['sm', 'md', 'lg', 'xl'] as const;
/** Looks Figma draws for the current item ("Type" `active_*`; `default` is the plain `active`). */
export const sidebarNavActiveVariants = [
  'primary',
  'primary-light',
  'secondary',
  'tertiary',
  'default',
  'neutral',
] as const;

export type SidebarNavSize = (typeof sidebarNavSizes)[number];
export type SidebarNavActiveVariant = (typeof sidebarNavActiveVariants)[number];

interface SidebarNavContextValue {
  size: SidebarNavSize;
  activeVariant: SidebarNavActiveVariant;
}

const SidebarNavContext = createContext<SidebarNavContextValue>({
  size: 'md',
  activeVariant: 'primary-light',
});

export interface SidebarNavProps extends HTMLAttributes<HTMLElement> {
  /** Height, paddings, radius and type scale of the items. */
  size?: SidebarNavSize;
  /**
   * How the current item is painted (Figma "Type" `active_*`). `default` is the
   * plain Figma `active`: a raised neutral surface. An item can override it.
   */
  activeVariant?: SidebarNavActiveVariant;
  /** The destinations: `SidebarNav.Item` elements, stacked in a column. */
  children?: ReactNode;
  /**
   * Names the landmark for assistive technology, e.g. "Main". Needed as soon as
   * a page holds more than one navigation; `aria-labelledby` works too.
   */
  'aria-label'?: string;
}

export interface SidebarNavItemProps extends Omit<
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
  /** Quieter text shown after the label. */
  secondaryText?: ReactNode;
  /** Icon before the label. Sized by the item; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** Icon at the end of the row, before the tag. */
  rightIcon?: ReactNode;
  /**
   * Content of a `Tag` at the end of the row, e.g. a count or "New". The item
   * picks the tag's size and variant, as Figma does for each size and look.
   */
  tag?: ReactNode;
  /** Overrides the navigation's `activeVariant` for this item. */
  activeVariant?: SidebarNavActiveVariant;
  /**
   * Render the single child element instead of an `<a>`, keeping the item's
   * look and props. Use it for router links:
   * `<SidebarNav.Item asChild current><Link to="/">Home</Link></SidebarNav.Item>`.
   */
  asChild?: boolean;
}

const activeClass: Record<SidebarNavActiveVariant, string | undefined> = {
  primary: styles.primary,
  'primary-light': styles.primaryLight,
  secondary: styles.secondary,
  tertiary: styles.tertiary,
  default: styles.active,
  neutral: styles.neutral,
};

/** Figma nests a Tag one or two steps smaller than the item. */
const tagSize: Record<SidebarNavSize, TagSize> = { sm: 'xs', md: 'sm', lg: 'sm', xl: 'md' };

/**
 * Figma swaps the nested Tag to `primary_light` on an `active_primary_light`
 * item and to `secondary` on a plain `active` one; everywhere else it is `tertiary`.
 */
const tagVariant = (current: boolean, activeVariant: SidebarNavActiveVariant): TagVariant => {
  if (current && activeVariant === 'primary-light') return 'primary-light';
  if (current && activeVariant === 'default') return 'secondary';
  return 'tertiary';
};

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false;

const SidebarNavRoot = forwardRef<HTMLElement, SidebarNavProps>(function SidebarNav(
  { size = 'md', activeVariant = 'primary-light', className, children, ...rest },
  ref,
) {
  const context = useMemo(() => ({ size, activeVariant }), [size, activeVariant]);

  return (
    <nav ref={ref} className={clsx(styles.root, styles[size], className)} {...rest}>
      <ul className={styles.list}>
        <SidebarNavContext.Provider value={context}>{children}</SidebarNavContext.Provider>
      </ul>
    </nav>
  );
});

/**
 * One destination of a `SidebarNav`: a link inside a list item. The ref,
 * `className` and every other attribute go to the link.
 */
export const SidebarNavItem = forwardRef<HTMLAnchorElement, SidebarNavItemProps>(function SidebarNavItem(
  {
    current = false,
    secondaryText,
    leftIcon,
    rightIcon,
    tag,
    activeVariant: activeVariantProp,
    asChild = false,
    className,
    children,
    ...rest
  },
  ref,
) {
  const context = useContext(SidebarNavContext);
  const activeVariant = activeVariantProp ?? context.activeVariant;
  const classes = clsx(
    styles.link,
    styles[context.size],
    current ? activeClass[activeVariant] : undefined,
    className,
  );

  const content = (label: ReactNode) => (
    <>
      {isFilled(leftIcon) ? <span className={styles.left}>{leftIcon}</span> : null}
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
      {isFilled(tag) ? (
        <>
          {/* Collapsed by the flex layout; keeps label and tag apart in the accessible name. */}{' '}
          <Tag
            className={styles.tag}
            variant={tagVariant(current, activeVariant)}
            size={tagSize[context.size]}
          >
            {tag}
          </Tag>
        </>
      ) : null}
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
 * Vertical navigation for the side of an app: a `<nav>` landmark holding a
 * column of links as wide as their container. Four sizes and six looks for the
 * current item, with optional icons, secondary text and a tag.
 */
export const SidebarNav = Object.assign(SidebarNavRoot, { Item: SidebarNavItem });
