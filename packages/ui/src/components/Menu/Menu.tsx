import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type KeyboardEvent,
  type ReactElement,
  type ReactNode,
} from 'react';
import { DropdownMenu } from 'radix-ui';
import clsx from 'clsx';
import { Divider, type DividerProps } from '../Divider';
import { ListItem, type ListItemProps } from '../ListItem';
import { Scroller } from '../Scroller';
import styles from './Menu.module.css';
import { usePortalTheme } from '../../theme/usePortalTheme';

export const menuSides = ['top', 'right', 'bottom', 'left'] as const;
export const menuAligns = ['start', 'center', 'end'] as const;

export type MenuSide = (typeof menuSides)[number];
export type MenuAlign = (typeof menuAligns)[number];

export interface MenuProps {
  /** `Menu.Trigger` and `Menu.Content`. */
  children?: ReactNode;
  /** Controlled open state. Pair it with `onOpenChange`. */
  open?: boolean;
  /** Whether the menu starts open, when uncontrolled. */
  defaultOpen?: boolean;
  /** Called when the menu opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /**
   * While open, keeps the rest of the page out of reach: no scrolling and no
   * interaction outside the menu, and assistive technology only sees the menu.
   * Turn it off to leave the page usable around the open menu.
   */
  modal?: boolean;
  /** Reading direction, for the arrow keys and the placement. Inherited from Radix's `Direction.Provider` when not set. */
  dir?: 'ltr' | 'rtl';
}

export interface MenuTriggerProps {
  /**
   * The element that opens the menu: a single `Button`, `IconButton` or other
   * button-like element. It is rendered as is and receives the trigger
   * behaviour and ARIA attributes.
   */
  children: ReactElement;
  /** Prevents the trigger from opening the menu. */
  disabled?: boolean;
}

type RadixContentProps = ComponentPropsWithoutRef<typeof DropdownMenu.Content>;

export interface MenuContentProps extends Omit<
  RadixContentProps,
  | 'asChild'
  | 'side'
  | 'sideOffset'
  | 'align'
  | 'alignOffset'
  | 'avoidCollisions'
  | 'collisionPadding'
  | 'loop'
> {
  /** The items: `Menu.Item` and `Menu.Separator`. They scroll when they do not fit. */
  children?: ReactNode;
  /**
   * Field shown above the items (Figma "Search"), typically a small `Input`
   * with a search icon and an `aria-label`. It stays in place while the items
   * scroll. Filtering is up to you: render the items that match. From the
   * field, Arrow Down moves to the first item; Arrow Up on the first item
   * moves back.
   */
  search?: ReactNode;
  /** Side of the trigger the menu opens on. It flips when there is no room. */
  side?: MenuSide;
  /** Distance from the trigger, in pixels. */
  sideOffset?: number;
  /** How the menu lines up with the trigger along that side. */
  align?: MenuAlign;
  /** Shift from the `start` or `end` alignment, in pixels. */
  alignOffset?: number;
  /** Flips the side and shifts the menu to keep it inside the viewport. */
  avoidCollisions?: boolean;
  /** Distance to keep from the edges of the viewport when avoiding collisions, in pixels. */
  collisionPadding?: RadixContentProps['collisionPadding'];
  /** Makes the arrow keys wrap from the last item to the first and back. */
  loop?: boolean;
  /** Element the menu is portalled into. Defaults to `document.body`. */
  container?: Element | DocumentFragment | null;
}

export interface MenuItemProps extends Omit<
  ListItemProps,
  'leadAction' | 'size' | 'active' | 'interactive' | 'onSelect'
> {
  /**
   * Other content at the end of the row, after the icons: a `Tag`, a shortcut.
   * A menu item is one control: nothing interactive goes inside it.
   */
  right?: ReactNode;
  /** Skips the item with the keyboard and the pointer, and paints it as unavailable. */
  disabled?: boolean;
  /**
   * Called when the item is chosen, with the pointer or the keyboard. The menu
   * then closes; call `event.preventDefault()` to keep it open.
   */
  onSelect?: (event: Event) => void;
  /**
   * Text used for typeahead, when it should differ from what the item shows.
   * By default the whole text of the row.
   */
  textValue?: string;
}

export type MenuSeparatorProps = Omit<
  Extract<DividerProps, { orientation?: 'horizontal' }>,
  'orientation' | 'decorative'
>;

const ITEM = '[role^="menuitem"]:not([data-disabled])';
const FIELD = 'input:not([disabled]), textarea:not([disabled])';

/** Id shared by the trigger and the content it names. */
const TriggerIdContext = createContext<string | undefined>(undefined);

/** The root: it holds the open state and renders no element of its own. */
function MenuRoot({ children, ...rest }: MenuProps) {
  const triggerId = useId();
  return (
    <TriggerIdContext.Provider value={triggerId}>
      <DropdownMenu.Root {...rest}>{children}</DropdownMenu.Root>
    </TriggerIdContext.Provider>
  );
}
MenuRoot.displayName = 'Menu';

/** Wraps the element that opens the menu. */
export const MenuTrigger = forwardRef<HTMLButtonElement, MenuTriggerProps>(function MenuTrigger(
  { children, disabled = false, ...rest },
  ref,
) {
  const triggerId = useContext(TriggerIdContext);
  return (
    <DropdownMenu.Trigger ref={ref} asChild id={triggerId} disabled={disabled} {...rest}>
      {children}
    </DropdownMenu.Trigger>
  );
});

/**
 * The panel with the items, rendered in a portal and positioned next to the
 * trigger. Name it with `aria-label` when the trigger's own name does not
 * describe it.
 */
export const MenuContent = forwardRef<HTMLDivElement, MenuContentProps>(function MenuContent(
  {
    search,
    container,
    forceMount,
    className,
    children,
    onKeyDownCapture,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    ...rest
  },
  ref,
) {
  const theme = usePortalTheme();
  const triggerId = useContext(TriggerIdContext);
  const searchRef = useRef<HTMLDivElement>(null);
  const hasSearch = search !== undefined && search !== null && search !== false;
  // Named by the trigger unless the caller names it.
  const name = {
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby ?? (ariaLabel ? undefined : triggerId),
  };
  // A text field is not a valid child of a menu. With one, the panel becomes a
  // plain group that holds the field and the menu proper, which is the list.
  const panelRole = hasSearch ? ({ role: 'group', 'aria-orientation': undefined } as const) : undefined;
  const listRole = hasSearch ? ({ role: 'menu', ...name } as const) : undefined;

  // Arrow Up on the first item goes back to the search field, which is not a
  // menu item and so not part of Radix's arrow-key loop.
  const handleKeyDownCapture = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDownCapture?.(event);
    if (event.defaultPrevented || event.key !== 'ArrowUp' || !hasSearch) return;
    const field = searchRef.current?.querySelector<HTMLElement>(FIELD);
    if (field && event.target === event.currentTarget.querySelector(ITEM)) {
      event.preventDefault();
      event.stopPropagation();
      field.focus();
    }
  };

  const handleSearchKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const content = event.currentTarget.closest('[data-radix-menu-content]');
    // Radix reads every printable key pressed inside the menu as typeahead and
    // would pull focus out of the field. Tab and Escape keep their menu meaning.
    if (event.key !== 'Tab' && event.key !== 'Escape') event.stopPropagation();
    if (event.key === 'ArrowDown') {
      const first = content?.querySelector<HTMLElement>(ITEM);
      if (first) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  return (
    <DropdownMenu.Portal container={container} forceMount={forceMount}>
      <DropdownMenu.Content
        ref={ref}
        {...theme}
        className={clsx(styles.surface, styles.content, className)}
        onKeyDownCapture={handleKeyDownCapture}
        {...name}
        {...panelRole}
        {...rest}
      >
        {hasSearch ? (
          // The wrapper only keeps the keys typed in the field away from the menu.
          // eslint-disable-next-line jsx-a11y/no-static-element-interactions
          <div ref={searchRef} className={styles.search} onKeyDown={handleSearchKeyDown}>
            {search}
          </div>
        ) : null}
        {/* The items are focusable themselves and reach every part of the list. */}
        <Scroller className={styles.scroller} focusable={false}>
          <div className={styles.list} {...listRole}>
            {children}
          </div>
        </Scroller>
      </DropdownMenu.Content>
    </DropdownMenu.Portal>
  );
});

export interface MenuPanelProps extends ComponentPropsWithoutRef<'div'> {
  /** A field above the rows (Figma "Search"): an `Input` in size `sm`. */
  search?: ReactNode;
  /** The rows: `ListItem`s with `variant="menu"`, and `Divider`s between groups. */
  children?: ReactNode;
}

/**
 * The panel of a menu on its own, in the flow of the page: the surface, the
 * optional search field and the list. For a picture of the component, or for a
 * panel you open and place yourself. It has no menu role and no keyboard
 * behaviour: its rows are whatever you render them as (links, buttons). For a
 * menu that opens from a trigger, use `Menu`.
 */
export const MenuPanel = forwardRef<HTMLDivElement, MenuPanelProps>(function MenuPanel(
  { search, className, children, ...rest },
  ref,
) {
  const hasSearch = search !== undefined && search !== null && search !== false;
  return (
    <div ref={ref} className={clsx(styles.surface, styles.panel, className)} {...rest}>
      {hasSearch ? <div className={styles.search}>{search}</div> : null}
      <div className={styles.list}>{children}</div>
    </div>
  );
});

/**
 * An action of the menu, drawn as a `ListItem`: icon or image, text,
 * description, trailing text, icons and tags. With `asChild` it renders its
 * single child instead, e.g. a link.
 */
export const MenuItem = forwardRef<HTMLDivElement, MenuItemProps>(function MenuItem(
  { disabled = false, onSelect, textValue, className, ...rest },
  ref,
) {
  return (
    <DropdownMenu.Item asChild disabled={disabled} onSelect={onSelect} textValue={textValue}>
      <ListItem ref={ref} variant="menu" interactive className={className} {...rest} />
    </DropdownMenu.Item>
  );
});

/** A line between two groups of items (Figma "Divider_horizontal", rounded ends). */
export const MenuSeparator = forwardRef<HTMLHRElement, MenuSeparatorProps>(function MenuSeparator(
  { ends = 'rounded', ...rest },
  ref,
) {
  return (
    <DropdownMenu.Separator asChild>
      <Divider ref={ref} ends={ends} {...rest} />
    </DropdownMenu.Separator>
  );
});

/**
 * A list of actions that opens from a trigger: `Menu`, `Menu.Trigger`,
 * `Menu.Content`, `Menu.Item` and `Menu.Separator`. Radix DropdownMenu gives
 * it focus management, arrow-key navigation, typeahead and dismissal; the
 * rows are `ListItem`s.
 */
export const Menu = Object.assign(MenuRoot, {
  Trigger: MenuTrigger,
  Content: MenuContent,
  Item: MenuItem,
  Separator: MenuSeparator,
});
