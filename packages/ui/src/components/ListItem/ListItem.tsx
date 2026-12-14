import {
  cloneElement,
  forwardRef,
  isValidElement,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Slot } from 'radix-ui';
import clsx from 'clsx';
import { ListItemContent, splitListItemContent, type ListItemContentProps } from './content';
import styles from './ListItem.module.css';

export const listItemSizes = ['md', 'lg', 'xl'] as const;

export type ListItemSize = (typeof listItemSizes)[number];

export const listItemVariants = ['list', 'menu'] as const;

export type ListItemVariant = (typeof listItemVariants)[number];

export interface ListItemProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'children'>, ListItemContentProps {
  /** Paddings, gaps, icon and image sizes and type scale. */
  size?: ListItemSize;
  /**
   * `menu` is the look Figma's Dropmenu gives the rows it holds, in a menu, a
   * select or a panel of links: 8px above and below whatever the size, and
   * rounded corners. `Menu` and `Select` set it on their items.
   */
  variant?: ListItemVariant;
  /**
   * Marks the row as the current one (Figma State "active"): the selected
   * entry of a list, the page you are on. It only paints: expose the state too,
   * with `aria-current`, `aria-selected` or `aria-pressed` as fits the element.
   */
  active?: boolean;
  /**
   * Paints the hover and pressed states and shows a pointer cursor. On by
   * default when the row is rendered as another element with `asChild` (a
   * link, a button), off for the plain `<div>`, which does nothing when clicked.
   */
  interactive?: boolean;
  /**
   * Render the single child element instead of a `<div>`, keeping the row's
   * look and content: `<ListItem asChild><a href="…">Profile</a></ListItem>`.
   * The child's own children become the primary text. Use it for links,
   * buttons and `<li>` elements.
   */
  asChild?: boolean;
}

/**
 * A row of a list, a menu or a select: a primary text with optional secondary
 * text and description, an icon, image or control at the start, and a trailing
 * text group, icons, tags and actions at the end. Three sizes.
 */
export const ListItem = forwardRef<HTMLDivElement, ListItemProps>(function ListItem(
  {
    size = 'md',
    variant = 'list',
    leadSize = 'md',
    active = false,
    interactive,
    asChild = false,
    className,
    ...props
  },
  ref,
) {
  const [{ children, ...slots }, rest] = splitListItemContent(props);
  const classes = clsx(
    styles.root,
    styles[size],
    variant === 'menu' && styles.menu,
    (interactive ?? asChild) && styles.interactive,
    active && styles.active,
    className,
  );

  if (asChild && isValidElement(children)) {
    // The child keeps its own element (e.g. <a>, <button>, <li>) and receives
    // the row's structure as children.
    const child = children as ReactElement<{ children?: ReactNode }>;
    return (
      <Slot.Root ref={ref as never} className={classes} {...rest}>
        {cloneElement(
          child,
          undefined,
          <ListItemContent leadSize={leadSize} {...slots}>
            {child.props.children}
          </ListItemContent>,
        )}
      </Slot.Root>
    );
  }

  return (
    <div ref={ref} className={classes} {...rest}>
      <ListItemContent leadSize={leadSize} {...slots}>
        {children}
      </ListItemContent>
    </div>
  );
});
