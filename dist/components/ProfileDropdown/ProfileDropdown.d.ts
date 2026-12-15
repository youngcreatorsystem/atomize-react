import { type ButtonHTMLAttributes, type ReactNode } from 'react';
export interface ProfileDropdownProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
    /** The name of the profile, e.g. a handle. */
    children: ReactNode;
    /** Text after the name in a lower emphasis, e.g. a shortened address. */
    secondaryText?: ReactNode;
    /** The picture of the profile, drawn in a 28px avatar. */
    imageSrc?: string;
    /**
     * An element of your own at the start instead of the picture: an `Avatar`
     * with initials, a `Wallet`, a `Network`. Avatars and marks are sized by the
     * trigger (28px).
     */
    lead?: ReactNode;
    /**
     * The icon in the round badge at the end; a chevron by default. `null`
     * removes the badge. It is decorative: the trigger is one button.
     */
    icon?: ReactNode;
}
/**
 * The trigger of a profile menu: a picture, a name with an optional secondary
 * text, and a chevron. It is a single button; pass it to `Menu.Trigger` to
 * open a menu.
 */
export declare const ProfileDropdown: import("react").ForwardRefExoticComponent<ProfileDropdownProps & import("react").RefAttributes<HTMLButtonElement>>;
