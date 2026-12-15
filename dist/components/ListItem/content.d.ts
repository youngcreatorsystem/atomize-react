import type { ReactNode } from 'react';
export declare const listItemLeadSizes: readonly ["sm", "md", "lg"];
export type ListItemLeadSize = (typeof listItemLeadSizes)[number];
/**
 * The content slots of a row, in reading order. Shared by everything that
 * draws the Figma "List" anatomy: `ListItem`, the items of `Menu` and `Select`,
 * and `TableCell`.
 */
export interface ListItemContentProps {
    /**
     * Control at the very start of the row (Figma "Lead_action"), e.g. a
     * `Checkbox`, a `Radio` or a `Toggle`. Give it an accessible name.
     */
    leadAction?: ReactNode;
    /** Icon before the text. Sized and coloured by the row; pass an `Icon*` component. */
    leftIcon?: ReactNode;
    /** URL of a round image shown before the text (Figma "Lead_item"). Decorative. */
    imageSrc?: string;
    /**
     * Any other mark in the place of the image, e.g. an `Avatar`, a `Token`, a
     * `Wallet` or a `Logo`. `Token`, `Network` and `Wallet` are sized by the row.
     */
    lead?: ReactNode;
    /**
     * Size of the image and of the marks in `lead` (Figma "Lead_item_sm",
     * "Lead_item_md", "Lead_item_lg"). The three steps scale with the row.
     */
    leadSize?: ListItemLeadSize;
    /** Primary text. */
    children?: ReactNode;
    /** Quieter text shown after the primary text, on the same line. */
    secondaryText?: ReactNode;
    /** Second line under the primary text. It wraps when it does not fit. */
    description?: ReactNode;
    /** Icon before the description. Sized by the row; pass an `Icon*` component. */
    descriptionIcon?: ReactNode;
    /** Primary text of the group aligned to the end of the row, e.g. an amount. */
    trailPrimaryText?: ReactNode;
    /** Quieter text shown after the trailing primary text, on the same line. */
    trailSecondaryText?: ReactNode;
    /** Second line of the trailing group. */
    trailDescription?: ReactNode;
    /** Icon before the trailing description. Sized by the row; pass an `Icon*` component. */
    trailDescriptionIcon?: ReactNode;
    /**
     * Icon, or icons, at the end of the row (Figma "Right_icon_1…3"). Sized and
     * coloured by the row; pass `Icon*` components, in a fragment when more than one.
     */
    rightIcon?: ReactNode;
    /**
     * Other content at the end of the row, after the icons: `Tag`s, an
     * `IconButton`, a `Button` (Figma "Tag_1", "Tag_2", "Icon_button", "Button").
     */
    right?: ReactNode;
}
/** Separates the content slots from the props meant for the root element. */
export declare function splitListItemContent<P extends ListItemContentProps>(props: P): [content: ListItemContentProps, rest: Omit<P, keyof ListItemContentProps>];
export declare const isFilled: (node: ReactNode) => boolean;
/**
 * The inside of a row: lead action, icon and image, the two text groups and
 * the trailing content. It renders no box of its own; the parent is the flex
 * row and sets the private custom properties (`--_gap`, `--_icon`, `--_font`…)
 * that size it. The single spaces keep the groups apart in the accessible
 * name; the flex layout collapses them.
 */
export declare function ListItemContent({ leadAction, leftIcon, imageSrc, lead, leadSize, children, secondaryText, description, descriptionIcon, trailPrimaryText, trailSecondaryText, trailDescription, trailDescriptionIcon, rightIcon, right, }: ListItemContentProps): import("react").JSX.Element;
