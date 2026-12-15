import { type AnchorHTMLAttributes, type ReactNode } from 'react';
export declare const linkVariants: readonly ["primary", "secondary"];
export declare const linkSizes: readonly ["xs", "sm", "md", "lg", "xl"];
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
/**
 * Navigates to another page or place. Two colours and five sizes, with
 * optional icons on either side of the underlined text.
 */
export declare const Link: import("react").ForwardRefExoticComponent<LinkProps & import("react").RefAttributes<HTMLAnchorElement>>;
