import { type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
import { DropdownMenu } from 'radix-ui';
import { type DividerProps } from '../Divider';
import { type ListItemProps } from '../ListItem';
export declare const menuSides: readonly ["top", "right", "bottom", "left"];
export declare const menuAligns: readonly ["start", "center", "end"];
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
export interface MenuContentProps extends Omit<RadixContentProps, 'asChild' | 'side' | 'sideOffset' | 'align' | 'alignOffset' | 'avoidCollisions' | 'collisionPadding' | 'loop'> {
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
export interface MenuItemProps extends Omit<ListItemProps, 'leadAction' | 'size' | 'active' | 'interactive' | 'onSelect'> {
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
export type MenuSeparatorProps = Omit<Extract<DividerProps, {
    orientation?: 'horizontal';
}>, 'orientation' | 'decorative'>;
/** The root: it holds the open state and renders no element of its own. */
declare function MenuRoot({ children, ...rest }: MenuProps): import("react").JSX.Element;
declare namespace MenuRoot {
    var displayName: string;
}
/** Wraps the element that opens the menu. */
export declare const MenuTrigger: import("react").ForwardRefExoticComponent<MenuTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
/**
 * The panel with the items, rendered in a portal and positioned next to the
 * trigger. Name it with `aria-label` when the trigger's own name does not
 * describe it.
 */
export declare const MenuContent: import("react").ForwardRefExoticComponent<MenuContentProps & import("react").RefAttributes<HTMLDivElement>>;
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
export declare const MenuPanel: import("react").ForwardRefExoticComponent<MenuPanelProps & import("react").RefAttributes<HTMLDivElement>>;
/**
 * An action of the menu, drawn as a `ListItem`: icon or image, text,
 * description, trailing text, icons and tags. With `asChild` it renders its
 * single child instead, e.g. a link.
 */
export declare const MenuItem: import("react").ForwardRefExoticComponent<MenuItemProps & import("react").RefAttributes<HTMLDivElement>>;
/** A line between two groups of items (Figma "Divider_horizontal", rounded ends). */
export declare const MenuSeparator: import("react").ForwardRefExoticComponent<MenuSeparatorProps & import("react").RefAttributes<HTMLHRElement>>;
/**
 * A list of actions that opens from a trigger: `Menu`, `Menu.Trigger`,
 * `Menu.Content`, `Menu.Item` and `Menu.Separator`. Radix DropdownMenu gives
 * it focus management, arrow-key navigation, typeahead and dismissal; the
 * rows are `ListItem`s.
 */
export declare const Menu: typeof MenuRoot & {
    Trigger: import("react").ForwardRefExoticComponent<MenuTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
    Content: import("react").ForwardRefExoticComponent<MenuContentProps & import("react").RefAttributes<HTMLDivElement>>;
    Item: import("react").ForwardRefExoticComponent<MenuItemProps & import("react").RefAttributes<HTMLDivElement>>;
    Separator: import("react").ForwardRefExoticComponent<MenuSeparatorProps & import("react").RefAttributes<HTMLHRElement>>;
};
export {};
