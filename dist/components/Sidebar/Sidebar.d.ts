import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { type ButtonVariant } from '../Button';
import { type SidebarNavActiveVariant, type SidebarNavItemProps } from '../SidebarNav';
/** What the parts of a sidebar, and your own content inside it, can read with `useSidebar`. */
export interface SidebarState {
    /** Whether the sidebar is reduced to its rail of icons. */
    collapsed: boolean;
    /** Collapses or expands the sidebar; calls `onCollapsedChange`. */
    setCollapsed: (collapsed: boolean) => void;
}
/**
 * The state of the sidebar around the caller: use it to adapt your own content
 * (the profile, a custom action) to the collapsed rail. Outside a `Sidebar` it
 * reports an expanded one.
 */
export declare function useSidebar(): SidebarState;
export interface SidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
    /** Whether the sidebar is reduced to its rail, when controlled (Figma "State"). Use with `onCollapsedChange`. */
    collapsed?: boolean;
    /** Whether the sidebar starts reduced to its rail, when uncontrolled. */
    defaultCollapsed?: boolean;
    /** Called with the new state when the user collapses or expands the sidebar. */
    onCollapsedChange?: (collapsed: boolean) => void;
    /**
     * The brand mark at the start of the header: a `Logomark` with `size="100%"`,
     * an `Avatar`, a `Token`. The sidebar sizes its box: 36px, 28px on the rail.
     */
    logo?: ReactNode;
    /** The name next to the mark, e.g. the product or the workspace. Not shown on the rail. */
    title?: ReactNode;
    /**
     * Icon of the button that collapses the sidebar. Figma leaves the placeholder
     * there; the panel icon by default. Without a `logo` it also stands in for the
     * mark on the rail.
     */
    collapseIcon?: ReactNode;
    /** Accessible name of the button that collapses the sidebar. */
    collapseLabel?: string;
    /** Accessible name of the button that expands the rail: the header itself. */
    expandLabel?: string;
    /**
     * The main actions, under the header (Figma "CTAs"): one or more
     * `Sidebar.Action`, which turn into icon buttons on the rail.
     */
    actions?: ReactNode;
    /** The navigation: `Sidebar.Section` elements. It scrolls when it does not fit. */
    children?: ReactNode;
    /**
     * Content pinned to the bottom (Figma "Bottom"): typically a `Sidebar.Section`
     * without a heading and a `Sidebar.Theme`.
     */
    footer?: ReactNode;
    /**
     * The signed-in user, under the footer (Figma "Show_profile"): an `Avatar`,
     * or the trigger of a profile menu. Figma draws it on the rail only; it is
     * rendered in both states, centred. Read `useSidebar` to adapt it.
     */
    profile?: ReactNode;
    /**
     * How the current item of every section is painted. Figma draws the sidebar
     * with `tertiary`; an item can override it.
     */
    activeVariant?: SidebarNavActiveVariant;
    /** Names the landmark for assistive technology. */
    'aria-label'?: string;
}
export interface SidebarSectionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * Heading of the group, e.g. "General". It names the navigation; on the rail
     * it is hidden visually and keeps its room, so the items do not move.
     */
    heading?: ReactNode;
    /** The destinations: `Sidebar.Item` elements. */
    children?: ReactNode;
    /** Names the navigation of a section without a `heading`, e.g. "Support". */
    'aria-label'?: string;
    /** Id of the element that names the navigation, instead of the heading. */
    'aria-labelledby'?: string;
}
/**
 * The props of `SidebarNav.Item`. On the rail only `leftIcon` is drawn; the
 * label, the secondary text and the tag stay in the accessible name.
 */
export type SidebarItemProps = SidebarNavItemProps;
export interface SidebarActionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** Icon after the label, and the only content of the button on the rail. Pass an `Icon*` component. */
    icon: ReactNode;
    /** Label of the button. On the rail it becomes the accessible name, when it is a string. */
    children: ReactNode;
    /** Visual emphasis. Figma draws the action as `primary`. */
    variant?: ButtonVariant;
    /**
     * Accessible name on the rail, when the label is not a plain string. Expanded,
     * the visible label is the name and this is not applied.
     */
    'aria-label'?: string;
}
export interface SidebarThemeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange'> {
    /** Text before the switcher. It names the group of options, also on the rail, where it is not shown. */
    label?: ReactNode;
    /** Value of the selected option, when controlled. Use with `onValueChange`. */
    value?: string;
    /** Value of the option selected at first, when uncontrolled. */
    defaultValue?: string;
    /** Called with the value of the option the user selects. */
    onValueChange?: (value: string) => void;
    /** Name the selected value is submitted under, inside a form. */
    name?: string;
    /** Id of the form the switcher belongs to, when it is rendered outside of it. */
    form?: string;
    /** Disables every option. */
    disabled?: boolean;
    /**
     * The options: `Switcher.Item` elements, as direct children, typically with
     * an icon and an `aria-label` each. On the rail only the selected one is drawn.
     */
    children?: ReactNode;
}
/**
 * A group of destinations: an optional heading over a `SidebarNav`, which is a
 * navigation landmark named by the heading. The ref, `className` and other
 * attributes go to the wrapper; `aria-label` and `aria-labelledby` to the navigation.
 */
export declare const SidebarSection: import("react").ForwardRefExoticComponent<SidebarSectionProps & import("react").RefAttributes<HTMLDivElement>>;
/**
 * One destination: a `SidebarNav.Item` that follows the sidebar. Expanded, it
 * is the item as it is. On the rail it draws only its `leftIcon`, and keeps the
 * label, the secondary text and the tag in its accessible name. An item
 * without an icon keeps its label, cut to the width of the rail.
 */
export declare const SidebarItem: import("react").ForwardRefExoticComponent<SidebarNavItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
/**
 * A main action of the sidebar (Figma "CTAs"): a full-width `Button` with the
 * icon after its label, and an `IconButton` with the same icon on the rail.
 * The ref and every button attribute go to the button.
 */
export declare const SidebarAction: import("react").ForwardRefExoticComponent<SidebarActionProps & import("react").RefAttributes<HTMLButtonElement>>;
/**
 * The theme switch of the footer (Figma "Theme"): a label and a small
 * `Switcher`, which is a radio group named by the label. On the rail only the
 * selected option is drawn, as in Figma: expand the sidebar to change it.
 */
export declare const SidebarTheme: import("react").ForwardRefExoticComponent<SidebarThemeProps & import("react").RefAttributes<HTMLDivElement>>;
/**
 * The side panel of an app: a header with the brand and the control that
 * collapses it, the main actions, sections of navigation that scroll, and a
 * footer with secondary links, the theme switch and the profile. Collapsed, it
 * becomes a rail of icons. It is a complementary landmark; each section is a
 * navigation landmark.
 */
export declare const Sidebar: import("react").ForwardRefExoticComponent<SidebarProps & import("react").RefAttributes<HTMLElement>> & {
    Section: import("react").ForwardRefExoticComponent<SidebarSectionProps & import("react").RefAttributes<HTMLDivElement>>;
    Item: import("react").ForwardRefExoticComponent<SidebarNavItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
    Action: import("react").ForwardRefExoticComponent<SidebarActionProps & import("react").RefAttributes<HTMLButtonElement>>;
    Theme: import("react").ForwardRefExoticComponent<SidebarThemeProps & import("react").RefAttributes<HTMLDivElement>>;
};
