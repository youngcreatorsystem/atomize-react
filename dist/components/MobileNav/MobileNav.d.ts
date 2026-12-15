import { type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
export declare const mobileNavVariants: readonly ["default", "floating"];
export declare const mobileNavSizes: readonly ["md", "lg"];
/** Sizes Figma draws for the `default` variant. */
export declare const mobileNavDefaultSizes: readonly ["lg"];
/** Looks Figma draws for the current item ("Type" `active_*`; `default` is the plain `active`). */
export declare const mobileNavActiveVariants: readonly ["primary", "primary-light", "primary-naked", "neutral", "default", "naked"];
export type MobileNavVariant = (typeof mobileNavVariants)[number];
export type MobileNavSize = (typeof mobileNavSizes)[number];
export type MobileNavDefaultSize = (typeof mobileNavDefaultSizes)[number];
export type MobileNavActiveVariant = (typeof mobileNavActiveVariants)[number];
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
export interface MobileNavItemProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'aria-current'> {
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
/**
 * One destination of a `MobileNav`: a link inside a list item, with an icon or
 * an image above a short label. The ref, `className` and every other attribute
 * go to the link.
 */
export declare const MobileNavItem: import("react").ForwardRefExoticComponent<MobileNavItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
/**
 * Bottom navigation for small screens: a `<nav>` landmark holding a row of
 * links that share the width equally, each an icon above a short label. Docked
 * (`default`) or detached (`floating`), with six looks for the current item.
 */
export declare const MobileNav: import("react").ForwardRefExoticComponent<MobileNavProps & import("react").RefAttributes<HTMLElement>> & {
    Item: import("react").ForwardRefExoticComponent<MobileNavItemProps & import("react").RefAttributes<HTMLAnchorElement>>;
};
export {};
