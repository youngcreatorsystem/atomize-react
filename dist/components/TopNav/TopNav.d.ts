import { type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
export declare const topNavSizes: readonly ["xs", "sm", "md", "lg", "xl"];
/** Looks Figma draws for the current item ("Type" `active_*`; `default` is the plain `active`). */
export declare const topNavActiveVariants: readonly ["primary", "primary-light", "secondary", "default", "naked", "neutral"];
/** Looks Figma draws for the other items ("Type" `inactive` and `inactive_outlined`). */
export declare const topNavInactiveVariants: readonly ["default", "outlined"];
export type TopNavSize = (typeof topNavSizes)[number];
export type TopNavActiveVariant = (typeof topNavActiveVariants)[number];
export type TopNavInactiveVariant = (typeof topNavInactiveVariants)[number];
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
export interface TopNavItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'aria-current'> {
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
/**
 * One destination of a `TopNav`: a link inside a list item. The ref,
 * `className` and every other attribute go to the link.
 */
export declare const TopNavItem: import("react").ForwardRefExoticComponent<TopNavItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
/**
 * Horizontal navigation between the main sections of a site or an app: a
 * `<nav>` landmark holding a list of links. Five sizes; the current item takes
 * one of six active looks, the others are plain or outlined.
 */
export declare const TopNav: import("react").ForwardRefExoticComponent<TopNavProps & import("react").RefAttributes<HTMLElement>> & {
    Item: import("react").ForwardRefExoticComponent<TopNavItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
};
