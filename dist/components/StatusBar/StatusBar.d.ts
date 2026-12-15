import { type HTMLAttributes, type ReactNode } from 'react';
export interface StatusBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * The clock at the start of the bar. Defaults to `"12.27"`, the time Figma
     * writes. It is the only part of the bar that is read as text: the island
     * and the signal, Wi-Fi and battery glyphs are decorative.
     */
    time?: ReactNode;
}
/**
 * The status bar at the top of a phone screen, for device mock-ups: the clock,
 * the camera island and the signal, Wi-Fi and battery glyphs. It is a picture
 * of the system bar: it reports nothing about the real device.
 */
export declare const StatusBar: import("react").ForwardRefExoticComponent<StatusBarProps & import("react").RefAttributes<HTMLDivElement>>;
