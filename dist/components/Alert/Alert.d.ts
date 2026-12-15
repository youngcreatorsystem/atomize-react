import { type HTMLAttributes, type MouseEvent, type ReactNode } from 'react';
export declare const alertTones: readonly ["default", "info", "success", "warning", "danger"];
export type AlertTone = (typeof alertTones)[number];
export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title' | 'children'> {
    /**
     * Meaning of the message (Figma "State"). It colours the icon and decides how
     * the alert is announced when it appears: `warning` and `danger` interrupt
     * (`role="alert"`), the others wait for a pause (`role="status"`). Pass
     * `role` to change that.
     */
    tone?: AlertTone;
    /** The message in a few words (Figma "Primary_text"). */
    title: ReactNode;
    /** Quieter text under the title: what happened and what to do about it. */
    description?: ReactNode;
    /**
     * Icon shown above the text, in a round tinted badge that follows the tone.
     * Pass an `Icon*` component; it is decorative.
     */
    icon?: ReactNode;
    /**
     * Actions at the start of the bottom row. Figma draws a `tertiary` `Button`
     * and a `secondary` `Link`, both size `sm`.
     */
    leftActions?: ReactNode;
    /**
     * Actions at the end of the bottom row. Figma draws a `secondary` and a
     * `primary-light` `Button`, size `sm`; the second takes the `success` or
     * `danger` tone in the alerts of that tone.
     */
    rightActions?: ReactNode;
    /**
     * Adds a close button in the top corner and is called when it is activated.
     * The alert does not hide itself: stop rendering it in the handler.
     */
    onClose?: (event: MouseEvent<HTMLButtonElement>) => void;
    /** Accessible name of the close button. */
    closeLabel?: string;
}
/**
 * A message that stays in the page until it is dealt with: a title with
 * optional icon, description, actions and close button, in five tones.
 */
export declare const Alert: import("react").ForwardRefExoticComponent<AlertProps & import("react").RefAttributes<HTMLDivElement>>;
