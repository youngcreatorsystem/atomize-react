import { type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
import { Toast as RadixToast } from 'radix-ui';
export declare const toastTones: readonly ["default", "info", "success", "warning", "danger"];
export declare const toastTypes: readonly ["foreground", "background"];
export declare const toasterPositions: readonly ["top-left", "top-center", "top-right", "bottom-left", "bottom-center", "bottom-right"];
export declare const toasterSwipeDirections: readonly ["up", "down", "left", "right"];
export type ToastTone = (typeof toastTones)[number];
export type ToastType = (typeof toastTypes)[number];
export type ToasterPosition = (typeof toasterPositions)[number];
export type ToasterSwipeDirection = (typeof toasterSwipeDirections)[number];
type RadixToastProps = ComponentPropsWithoutRef<typeof RadixToast.Root>;
export interface ToastProps extends Omit<RadixToastProps, 'title' | 'children' | 'forceMount' | 'asChild'> {
    /**
     * Meaning of the message (Figma "State"). It colours the icon and, for
     * `success`, `warning` and `danger`, the frame around the toast.
     */
    tone?: ToastTone;
    /** The message in a few words (Figma "Primary_text"). */
    title: ReactNode;
    /** Quieter text at the end of the title row, e.g. `• 2 min ago`. */
    secondaryText?: ReactNode;
    /** Quieter text under the title. */
    description?: ReactNode;
    /** Small centred line under the toast, e.g. when it will close by itself. */
    supportText?: ReactNode;
    /**
     * Icon shown before the text, in a round tinted badge that follows the tone.
     * Pass an `Icon*` component; it is decorative.
     */
    icon?: ReactNode;
    /**
     * Actions after the text. Figma draws a `secondary` and a `tertiary`
     * `Button`, size `sm`. Wrap each one in `Toast.Action`, which closes the
     * toast and tells screen reader users another way to do the same.
     */
    actions?: ReactNode;
    /** Shows the close button. The toast can still be closed with Escape or by swiping. */
    closable?: boolean;
    /** Accessible name of the close button. */
    closeLabel?: string;
    /** Whether the toast is shown. Makes it controlled; pair it with `onOpenChange`. */
    open?: boolean;
    /** Whether the toast starts shown, when it keeps its own state. */
    defaultOpen?: boolean;
    /** Called with the next state when the timer, the close button, an action, Escape or a swipe closes it. */
    onOpenChange?: (open: boolean) => void;
    /**
     * Time in ms before the toast closes by itself; `Infinity` keeps it until it
     * is closed. Defaults to the `duration` of the `Toaster`. The timer pauses
     * while the pointer or the focus is on the toasts, or the window is not active.
     */
    duration?: number;
    /**
     * How urgently it is announced. `foreground` (the result of something the
     * user just did) interrupts the screen reader, `background` (something that
     * happened by itself) waits for a pause.
     */
    type?: ToastType;
}
export interface ToastActionProps extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
    /**
     * What a screen reader user can do instead of reaching the button before the
     * toast closes, e.g. `"Go to Trash to restore the file"`. Read with the toast.
     */
    altText: string;
    /** The button: a `Button` in size `sm`. It keeps its own `onClick`. */
    children: ReactElement;
}
/** Options of a toast shown with `useToast`: the props of `Toast`, minus its open state. */
export interface ToastOptions extends Omit<ToastProps, 'open' | 'defaultOpen' | 'id'> {
    /**
     * Identity of the toast. Showing a toast with the id of one that is still
     * open updates it in place instead of adding another.
     */
    id?: string;
}
export interface ToasterApi {
    /** Shows a toast and returns its id. */
    toast: (options: ToastOptions) => string;
    /** Closes the toast with that id, or every toast when called without one. */
    dismiss: (id?: string) => void;
}
export interface ToasterProps extends Omit<ComponentPropsWithoutRef<'ol'>, 'children'> {
    /** The part of the app that shows toasts, with `useToast` or by rendering `Toast` elements. */
    children?: ReactNode;
    /** Corner or edge of the viewport the toasts stack in. The newest is the closest to that edge. */
    position?: ToasterPosition;
    /** Time in ms a toast stays before it closes by itself, unless it sets its own. */
    duration?: number;
    /** Direction of the swipe that closes a toast. Defaults to the nearest edge of `position`. */
    swipeDirection?: ToasterSwipeDirection;
    /** Distance in px a swipe must cover to close the toast. */
    swipeThreshold?: number;
    /** Word read by screen readers before each toast. */
    label?: string;
    /** Keys that move focus to the toasts, as `event.code` values or modifier names (`altKey`, `KeyT`). */
    hotkey?: string[];
    /** Accessible name of the region that holds the toasts; `{hotkey}` is replaced by the keys. */
    viewportLabel?: string;
    /** Element the toasts are rendered into instead of `<body>`. */
    container?: Element | DocumentFragment | null;
}
export interface ToastCardProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'>, Pick<ToastProps, 'tone' | 'title' | 'secondaryText' | 'description' | 'supportText' | 'icon' | 'closable' | 'closeLabel'> {
    /** Actions after the text: plain `Button`s in size `sm`, with their own `onClick`. */
    actions?: ReactNode;
    /** Called when the close button is pressed. The card does not go away by itself: remove it. */
    onClose?: () => void;
}
/**
 * The look of a toast on its own, in the flow of the page and outside a
 * `Toaster`: for a picture of the component in documentation or on a marketing
 * page. It is not announced, has no timer and does not close by itself. For
 * feedback to the user, use `Toast`.
 */
export declare const ToastCard: import("react").ForwardRefExoticComponent<ToastCardProps & import("react").RefAttributes<HTMLDivElement>>;
/**
 * An action of a toast. Renders the `Button` passed as its child, closes the
 * toast when it is pressed and announces `altText` in place of the button.
 */
export declare const ToastAction: import("react").ForwardRefExoticComponent<ToastActionProps & import("react").RefAttributes<HTMLButtonElement>>;
/**
 * Brief feedback that appears over the page and goes away by itself: a title
 * with optional icon, description, actions, close button and support text, in
 * five tones. It lives inside a `Toaster`.
 */
export declare const Toast: import("react").ForwardRefExoticComponent<ToastProps & import("react").RefAttributes<HTMLLIElement>> & {
    Action: import("react").ForwardRefExoticComponent<ToastActionProps & import("react").RefAttributes<HTMLButtonElement>>;
};
/**
 * Shows toasts from anywhere under a `Toaster`:
 * `const { toast, dismiss } = useToast(); toast({ title: 'Saved' })`.
 */
export declare function useToast(): ToasterApi;
/**
 * Holds the toasts of the app: put one around it. It stacks them in a corner
 * of the viewport, times them, announces them and lets the keyboard reach
 * them. Show a toast with `useToast`, or render a `Toast` anywhere inside.
 */
export declare const Toaster: import("react").ForwardRefExoticComponent<ToasterProps & import("react").RefAttributes<HTMLOListElement>>;
export {};
