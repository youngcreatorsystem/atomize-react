import { type HTMLAttributes, type ReactNode } from 'react';
/**
 * Figma "Type": `1` lists the features first and closes with the actions, `2`
 * puts the actions right under the price, before the features.
 */
export declare const priceCardVariants: readonly ["1", "2"];
/**
 * How the actions are laid out. `stacked` is Figma "Horizontal_CTAs": full-width
 * buttons one under the other. `inline` is Figma "Vertical_CTAs": buttons side
 * by side, sharing the width.
 */
export declare const priceCardActionsLayouts: readonly ["stacked", "inline"];
export declare const priceCardHeadingLevels: readonly [1, 2, 3, 4, 5, 6];
export type PriceCardVariant = (typeof priceCardVariants)[number];
export type PriceCardActionsLayout = (typeof priceCardActionsLayouts)[number];
export type PriceCardHeadingLevel = (typeof priceCardHeadingLevels)[number];
interface PriceCardBaseProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
    /** Name of the plan, e.g. "Professional". It is the heading of the card and names it. */
    name: ReactNode;
    /**
     * Level of the heading that holds `name`, so the card fits the outline of the
     * page. It changes the element (`h1`…`h6`), not the look.
     */
    headingLevel?: PriceCardHeadingLevel;
    /** One line under the name: who the plan is for. */
    description?: ReactNode;
    /** The price, already formatted, e.g. "$59". */
    price: ReactNode;
    /** What the price buys, shown next to it, e.g. "/ one-time payment" or "/ month". */
    period?: ReactNode;
    /**
     * Emoji shown in a tinted pill above the name (Figma "Emoji_icon"). It is
     * decorative and hidden from assistive technology.
     */
    emoji?: ReactNode;
    /**
     * Icon shown above the name in a round `tertiary` `FeatureIcon`, size `md`
     * (Figma "Feature_icon"). Pass an `Icon*` component; it is decorative.
     */
    icon?: ReactNode;
    /**
     * Label of the tag in the top corner that singles the plan out, e.g.
     * "Recommended". Rendered as a `primary-light` `Tag`, size `md`, with the
     * verification tick.
     */
    recommended?: ReactNode;
    /** Small line that introduces the features, e.g. "Everything in Starter +" (Figma "Sub_header"). */
    subHeader?: ReactNode;
    /**
     * The features of the plan: `PlanFeature` elements. They are rendered as a
     * list, one item per child (fragments are flattened), so the number of
     * features is announced.
     */
    children?: ReactNode;
    /**
     * The calls to action: `Button` elements. Figma draws a `neutral` and a
     * `secondary` button: size `lg` when `stacked`, size `md` when `inline`. The
     * card stretches them.
     */
    actions?: ReactNode;
    /** How the actions are laid out: one under the other (`stacked`) or side by side (`inline`). */
    actionsLayout?: PriceCardActionsLayout;
}
interface PriceCardType1Props extends PriceCardBaseProps {
    /**
     * Order of the sections (Figma "Type"). `1`: header, features, actions. `2`:
     * header, actions, features.
     */
    variant?: '1';
    /**
     * Small centred note above the actions, e.g. a discount code. Figma draws it
     * only in variant `1`.
     */
    actionDescription?: ReactNode;
}
interface PriceCardType2Props extends PriceCardBaseProps {
    variant: '2';
    actionDescription?: undefined;
}
export type PriceCardProps = PriceCardType1Props | PriceCardType2Props;
/**
 * A pricing plan on a card: name, price and period, an optional icon and
 * "recommended" tag, the list of features and the calls to action. Two
 * arrangements, with the actions at the bottom or right under the price.
 */
export declare const PriceCard: import("react").ForwardRefExoticComponent<PriceCardProps & import("react").RefAttributes<HTMLElement>>;
export {};
