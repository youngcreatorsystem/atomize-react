import { type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
export declare const sidebarNavSizes: readonly ["sm", "md", "lg", "xl"];
/** Looks Figma draws for the current item ("Type" `active_*`; `default` is the plain `active`). */
export declare const sidebarNavActiveVariants: readonly ["primary", "primary-light", "secondary", "tertiary", "default", "neutral"];
export type SidebarNavSize = (typeof sidebarNavSizes)[number];
export type SidebarNavActiveVariant = (typeof sidebarNavActiveVariants)[number];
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
export interface SidebarNavItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'aria-current'> {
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
/**
 * One destination of a `SidebarNav`: a link inside a list item. The ref,
 * `className` and every other attribute go to the link.
 */
export declare const SidebarNavItem: import("react").ForwardRefExoticComponent<SidebarNavItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
/**
 * Vertical navigation for the side of an app: a `<nav>` landmark holding a
 * column of links as wide as their container. Four sizes and six looks for the
 * current item, with optional icons, secondary text and a tag.
 */
export declare const SidebarNav: import("react").ForwardRefExoticComponent<SidebarNavProps & import("react").RefAttributes<HTMLElement>> & {
    Item: import("react").ForwardRefExoticComponent<SidebarNavItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
};
