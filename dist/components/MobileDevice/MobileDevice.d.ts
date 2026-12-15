import { type HTMLAttributes, type ReactNode } from 'react';
export declare const mobileDeviceVariants: readonly ["black", "white"];
export type MobileDeviceVariant = (typeof mobileDeviceVariants)[number];
export interface MobileDeviceProps extends HTMLAttributes<HTMLDivElement> {
    /** Colour of the phone's body, bezel and side buttons (Figma "Style"). */
    variant?: MobileDeviceVariant;
    /**
     * What lies over the top of the screen (Figma "Status_bar"). Defaults to a
     * `StatusBar`; pass your own, e.g. `<StatusBar time="9:41" />`, or `null` to
     * leave it out. It is a picture of the system bar and is hidden from
     * assistive technology.
     */
    statusBar?: ReactNode;
    /**
     * What lies over the bottom of the screen (Figma "Bottom_bar"). Defaults to
     * a `MobileBrowserWindow` bar with its home indicator; pass your own, e.g.
     * `<MobileBrowserWindow url="atomizedesign.com" />` or a `Keyboard`, or
     * `null` to leave it out.
     */
    bottomBar?: ReactNode;
    /**
     * The screen: what the phone is showing. It fills the 402×874 display from
     * edge to edge, under the status bar and the bottom bar, and is clipped to
     * the rounded corners. It stays ordinary, reachable content.
     */
    children?: ReactNode;
}
/**
 * A phone, for mock-ups of a mobile screen: the body, the bezel and the side
 * buttons around a 402×874 display that shows `children`, with a status bar
 * and a browser bar over it. The hardware is a picture; the screen is real
 * content.
 */
export declare const MobileDevice: import("react").ForwardRefExoticComponent<MobileDeviceProps & import("react").RefAttributes<HTMLDivElement>>;
