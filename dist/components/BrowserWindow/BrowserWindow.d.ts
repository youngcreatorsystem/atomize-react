import { type HTMLAttributes, type ReactNode } from 'react';
export interface BrowserWindowProps extends HTMLAttributes<HTMLElement> {
    /**
     * The address shown in the bar. Defaults to `"yoursite.com"`, the one Figma
     * writes. It is also the caption of the frame, the one thing in the bar that
     * assistive technology reads.
     */
    url?: string;
    /**
     * The page shown in the window, under the bar. Without children the
     * component is the bar alone, as Figma draws it.
     */
    children?: ReactNode;
}
/**
 * The toolbar of a desktop browser, for mock-ups of a page: window controls,
 * the sidebar and history buttons, the address and the page actions, above
 * the page given as `children`. The toolbar is a picture: nothing in it can be
 * pressed or focused.
 */
export declare const BrowserWindow: import("react").ForwardRefExoticComponent<BrowserWindowProps & import("react").RefAttributes<HTMLElement>>;
