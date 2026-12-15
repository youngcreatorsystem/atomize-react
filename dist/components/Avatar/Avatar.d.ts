import { type HTMLAttributes, type ReactNode } from 'react';
export declare const avatarSizes: readonly ["xxs", "xs", "sm", "md", "lg", "xl"];
export type AvatarSize = (typeof avatarSizes)[number];
export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Diameter, with the type scale of the text and the size of the icons that follow it. */
    size?: AvatarSize;
    /**
     * URL of the picture (Figma Type "image"). Until it has loaded, and if it
     * fails, the avatar shows `children` when given, otherwise the user icon.
     */
    src?: string;
    /**
     * Accessible name: who the avatar represents. Leave it out when the name is
     * already visible next to the avatar, which is then decorative.
     */
    alt?: string;
    /**
     * Text shown when there is no picture, typically one or two initials
     * (Figma Type "text"). Without it the avatar shows the user icon (Type "icon").
     */
    children?: ReactNode;
    /**
     * Icon over the top end corner, e.g. `<IconVerificationTick />` (Figma "Icon"
     * and "Select_icon"). Sized by the avatar. Not drawn at `xxs`, where Figma has none.
     */
    icon?: ReactNode;
    /**
     * Content of the bottom end corner, e.g. a `Status` dot (Figma "Status").
     * The avatar places it and reserves the box Figma draws for it.
     */
    status?: ReactNode;
}
/**
 * Represents a person or an entity with a picture, initials or an icon, in six
 * sizes, with optional corner icon and status. The picture falls back to the
 * initials or the icon while it loads and when it fails.
 */
export declare const Avatar: import("react").ForwardRefExoticComponent<AvatarProps & import("react").RefAttributes<HTMLSpanElement>>;
