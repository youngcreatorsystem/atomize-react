import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
export declare const avatarGroupSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export type AvatarGroupSize = (typeof avatarGroupSizes)[number];
export interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * Diameter of the avatars, how much they overlap and the size of the "+N"
     * button: xs 20px, sm 32px, md 40px, lg 48px, xl 56px.
     */
    size?: AvatarGroupSize;
    /**
     * The avatars, in order: each one overlaps the one before it. Pass `Avatar`
     * elements as direct children; the group sets their `size`.
     */
    children?: ReactNode;
    /**
     * The most avatars to draw. The ones left out are counted by the "+N" button.
     * Without it every avatar is drawn.
     */
    max?: number;
    /**
     * How many people the group stands for, when that is more than the avatars
     * passed (a long list of which only the first few are loaded). The "+N"
     * button counts up to it.
     */
    total?: number;
    /**
     * Attributes for the "+N" button: `onClick` to reveal the rest, an
     * `aria-label` that says what the number counts, `aria-expanded`…
     */
    moreProps?: Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;
}
/**
 * A row of overlapping avatars for the people behind something, in five sizes.
 * When there are more people than avatars shown, a "+N" button closes the row.
 */
export declare const AvatarGroup: import("react").ForwardRefExoticComponent<AvatarGroupProps & import("react").RefAttributes<HTMLDivElement>>;
