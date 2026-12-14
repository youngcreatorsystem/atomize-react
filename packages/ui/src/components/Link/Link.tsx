import {
  cloneElement,
  forwardRef,
  isValidElement,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Slot } from 'radix-ui';
import clsx from 'clsx';
import styles from './Link.module.css';

export const linkVariants = ['primary', 'secondary'] as const;
export const linkSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export type LinkVariant = (typeof linkVariants)[number];
export type LinkSize = (typeof linkSizes)[number];

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  /** Colour (Figma "Type"): `primary` uses the brand colour, `secondary` the neutral text colour. */
  variant?: LinkVariant;
  /** Type scale and icon size. The link is as tall as one line of its text. */
  size?: LinkSize;
  /** Link text. It is underlined; the icons are not. */
  children?: ReactNode;
  /** Icon before the text. Sized by the link; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** Icon after the text. */
  rightIcon?: ReactNode;
  /**
   * Shows the link as unavailable and makes it inert: it loses its `href`,
   * leaves the tab order, ignores clicks and is announced as a disabled link.
   */
  disabled?: boolean;
  /**
   * Render the single child element instead of an `<a>`, keeping the link's
   * look and props. Use it for router links: `<Link asChild><RouterLink to="…">…</RouterLink></Link>`.
   */
  asChild?: boolean;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/** Stops a disabled link rendered through `asChild` from navigating. */
const preventNavigation = (event: MouseEvent<HTMLElement>) => event.preventDefault();

/**
 * Navigates to another page or place. Two colours and five sizes, with
 * optional icons on either side of the underlined text.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    disabled = false,
    asChild = false,
    className,
    children,
    href,
    onClick,
    ...rest
  },
  ref,
) {
  const classes = clsx(styles.root, styles[size], styles[variant], className);

  const content = (label: ReactNode) => (
    <>
      {leftIcon ? <span className={styles.left}>{leftIcon}</span> : null}
      {hasContent(label) ? <span className={styles.text}>{label}</span> : null}
      {rightIcon ? <span className={styles.right}>{rightIcon}</span> : null}
    </>
  );

  if (asChild && isValidElement(children)) {
    // The child keeps its own element (a router link, usually) and receives the
    // link's structure as children.
    const child = children as ReactElement<{ children?: ReactNode; href?: string; role?: string }>;
    const label = content(child.props.children);
    if (disabled) {
      // A native anchor is made inert the same way as our own: without an href it
      // cannot be followed at all. A component child owns its destination, so its
      // navigation is cancelled on click instead.
      const inert = typeof child.type === 'string' ? { href: undefined, role: 'link' } : undefined;
      return (
        <Slot.Root
          ref={ref as never}
          className={classes}
          aria-disabled="true"
          tabIndex={-1}
          {...rest}
          onClick={preventNavigation}
        >
          {cloneElement(child, inert, label)}
        </Slot.Root>
      );
    }
    // Only what was actually passed is handed down: an explicit `href={undefined}`
    // would reach a router link as a prop and could blank the href it computes.
    const passed = { ...(href === undefined ? null : { href }), ...(onClick ? { onClick } : null) };
    return (
      <Slot.Root ref={ref as never} className={classes} {...passed} {...rest}>
        {cloneElement(child, undefined, label)}
      </Slot.Root>
    );
  }

  return (
    // An anchor cannot be natively disabled. Without an href it is neither
    // focusable nor followable; role="link" keeps it announced as a link.
    <a
      ref={ref}
      className={classes}
      href={disabled ? undefined : href}
      role={disabled ? 'link' : undefined}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onClick}
      {...rest}
    >
      {content(children)}
    </a>
  );
});
