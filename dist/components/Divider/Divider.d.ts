import { type HTMLAttributes } from 'react';
export declare const dividerOrientations: readonly ["horizontal", "vertical"];
/** Positions Figma draws for the line of a horizontal divider. */
export declare const dividerHorizontalAligns: readonly ["top", "center", "bottom"];
/** Positions Figma draws for the line of a vertical divider. */
export declare const dividerVerticalAligns: readonly ["left", "center", "right"];
export declare const dividerEnds: readonly ["pointed", "rounded"];
export type DividerOrientation = (typeof dividerOrientations)[number];
export type DividerHorizontalAlign = (typeof dividerHorizontalAligns)[number];
export type DividerVerticalAlign = (typeof dividerVerticalAligns)[number];
export type DividerAlign = DividerHorizontalAlign | DividerVerticalAlign;
export type DividerEnds = (typeof dividerEnds)[number];
interface DividerBaseProps extends Omit<HTMLAttributes<HTMLHRElement>, 'children'> {
    /** Shape of the two ends of the line: cut square (`pointed`) or `rounded`. */
    ends?: DividerEnds;
    /**
     * Marks the divider as purely visual: it is removed from the accessibility
     * tree. Leave it off when the divider separates two groups of content, so
     * assistive tech announces a separator.
     */
    decorative?: boolean;
}
interface DividerHorizontalProps extends DividerBaseProps {
    /**
     * Direction of the line. A horizontal divider is as wide as its container; a
     * vertical one stretches to the height of its flex or grid row (give it a
     * `block-size` anywhere else).
     */
    orientation?: 'horizontal';
    /**
     * Where the 1px line sits inside the 8px the divider occupies: `top`,
     * `center` or `bottom` when horizontal, `left`, `center` or `right` when
     * vertical (`left` is the start side, so it mirrors in right-to-left layouts).
     */
    align?: DividerHorizontalAlign;
}
interface DividerVerticalProps extends DividerBaseProps {
    /** Direction of the line. A vertical divider stretches to the height of its flex or grid row. */
    orientation: 'vertical';
    /** Where the 1px line sits inside the 8px the divider occupies: `left`, `center` or `right`. */
    align?: DividerVerticalAlign;
}
export type DividerProps = DividerHorizontalProps | DividerVerticalProps;
/**
 * A thin line that separates content, horizontal or vertical. It occupies 8px
 * across, so it brings its own spacing, and `align` moves the line inside it.
 */
export declare const Divider: import("react").ForwardRefExoticComponent<DividerProps & import("react").RefAttributes<HTMLHRElement>>;
export {};
