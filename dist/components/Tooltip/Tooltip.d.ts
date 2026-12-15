import { type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
export declare const tooltipSides: readonly ["top", "right", "bottom", "left"];
export declare const tooltipAligns: readonly ["start", "center", "end"];
export type TooltipSide = (typeof tooltipSides)[number];
export type TooltipAlign = (typeof tooltipAligns)[number];
export interface TooltipProviderProps {
    /** The part of the app whose tooltips share their timing. */
    children: ReactNode;
    /** Time in ms the pointer rests on a trigger before its tooltip opens. Focus opens it at once. */
    delayDuration?: number;
    /**
     * Time in ms after a tooltip closes during which the next one opens without
     * delay, so that moving along a toolbar does not wait on every button.
     */
    skipDelayDuration?: number;
    /** Close as soon as the pointer leaves the trigger, instead of letting it travel onto the tooltip. */
    disableHoverableContent?: boolean;
}
/**
 * Shares the open delay between the tooltips below it: once one has been
 * shown, the next ones open at once. Optional; put one around the app.
 */
export declare function TooltipProvider({ children, delayDuration, skipDelayDuration, disableHoverableContent, }: TooltipProviderProps): import("react").JSX.Element;
export interface TooltipProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'> {
    /**
     * The element the tooltip describes. It must be focusable and forward its
     * ref and props: a `Button`, an `IconButton`, a `Link`, a native control.
     */
    children: ReactElement;
    /** The tip itself, in a few words (Figma "Primary_text"). */
    title: ReactNode;
    /** Quieter text under the title. Text only: a tooltip cannot be reached to interact with it. */
    description?: ReactNode;
    /** Icon shown above the text, in a round badge. Pass an `Icon*` component; it is decorative. */
    icon?: ReactNode;
    /**
     * Illustration shown under the text (Figma "Video"): an image or a muted
     * preview as wide as the tooltip. Nothing interactive.
     */
    media?: ReactNode;
    /**
     * Side of the trigger the tooltip opens on. It flips to the opposite side
     * when there is no room. Figma names the variants after the edge that holds
     * the pointer, which is the opposite one.
     */
    side?: TooltipSide;
    /** How the tooltip lines up with the trigger along that side. */
    align?: TooltipAlign;
    /** Distance in px between the trigger and the tip of the pointer. */
    sideOffset?: number;
    /** Whether the tooltip is shown. Makes it controlled; pair it with `onOpenChange`. */
    open?: boolean;
    /** Whether the tooltip starts shown, when it keeps its own state. */
    defaultOpen?: boolean;
    /** Called with the next state when hovering, focusing, pressing Escape or scrolling changes it. */
    onOpenChange?: (open: boolean) => void;
    /** Time in ms the pointer rests on the trigger before the tooltip opens. Overrides the provider. */
    delayDuration?: number;
    /** Close as soon as the pointer leaves the trigger. Overrides the provider. */
    disableHoverableContent?: boolean;
}
/**
 * A short description that appears next to an element while it is hovered or
 * focused: a title with optional icon, description and illustration, and a
 * pointer towards the element.
 */
export declare const Tooltip: import("react").ForwardRefExoticComponent<TooltipProps & import("react").RefAttributes<HTMLDivElement>> & {
    Provider: typeof TooltipProvider;
};
