import { type HTMLAttributes, type ReactNode } from 'react';
export interface MobileBrowserWindowProps extends HTMLAttributes<HTMLElement> {
    /**
     * The address shown in the bar. Defaults to `"yoursite.com"`, the one Figma
     * writes. It is also the caption of the frame, the one thing in the bar that
     * assistive technology reads. Pass `null` to leave out the whole row — back,
     * address and menu — and keep only the home indicator (Figma "URL" off).
     */
    url?: string | null;
    /**
     * The page shown in the browser. The bar floats over its bottom edge, as in
     * Figma, so leave room there for anything that must not be covered. Without
     * children the component is the bar alone.
     */
    children?: ReactNode;
}
/**
 * The bar of a mobile browser, for device mock-ups: back, the address, a menu
 * and the home indicator, floating over the bottom of the page given as
 * `children`. The bar is a picture: nothing in it can be pressed or focused.
 */
export declare const MobileBrowserWindow: import("react").ForwardRefExoticComponent<MobileBrowserWindowProps & import("react").RefAttributes<HTMLElement>>;
