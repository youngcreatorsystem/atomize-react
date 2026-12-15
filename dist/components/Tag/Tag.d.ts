import { type HTMLAttributes, type ReactNode } from 'react';
export declare const tagVariants: readonly ["primary", "primary-light", "secondary", "tertiary", "neutral", "info", "success", "warning", "danger"];
export declare const tagSizes: readonly ["xs", "sm", "md"];
/** Sizes Figma draws for a tag with an avatar (Tag_special). */
export declare const tagAvatarSizes: readonly ["sm", "md"];
export type TagVariant = (typeof tagVariants)[number];
export type TagSize = (typeof tagSizes)[number];
export type TagAvatarSize = (typeof tagAvatarSizes)[number];
interface TagBaseProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** Colour and emphasis (Figma "Type"): five neutral or brand levels and four semantic tones. */
    variant?: TagVariant;
    /** Primary label. */
    children?: ReactNode;
    /** Quieter text shown after the label, e.g. a count. */
    secondaryText?: ReactNode;
    /** Icon after the label. Sized by the tag; pass an `Icon*` component. */
    rightIcon?: ReactNode;
    /**
     * Paints the tag as unavailable. A tag is a static label, so this is visual
     * only: the reason must also be clear from the text around it.
     */
    disabled?: boolean;
}
interface TagPlainProps extends TagBaseProps {
    /** Height, paddings, radius and type scale. `xs` is not available with an `avatar`. */
    size?: TagSize;
    /** Icon before the label. Sized by the tag; pass an `Icon*` component. */
    leftIcon?: ReactNode;
    /** URL of a small round image shown before the label (logo, flag…). */
    imageSrc?: string;
    /**
     * Avatar shown at the start (Figma "Tag_special"). The tag becomes a pill and
     * sizes the avatar; pass an `Avatar` or an `<img>`. Takes the place of
     * `leftIcon` and `imageSrc`, and needs `size` `sm` or `md`.
     */
    avatar?: undefined;
}
interface TagAvatarProps extends TagBaseProps {
    size?: TagAvatarSize;
    avatar: ReactNode;
    leftIcon?: undefined;
    imageSrc?: undefined;
}
export type TagProps = TagPlainProps | TagAvatarProps;
/**
 * A static label that classifies or qualifies the content next to it. Nine
 * variants and three sizes, with optional icons, image, avatar and secondary text.
 */
export declare const Tag: import("react").ForwardRefExoticComponent<TagProps & import("react").RefAttributes<HTMLSpanElement>>;
export {};
