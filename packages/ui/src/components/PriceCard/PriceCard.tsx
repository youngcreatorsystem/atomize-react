import {
  Children,
  Fragment,
  createElement,
  forwardRef,
  isValidElement,
  useId,
  type HTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import { IconVerificationTick } from '../../icons';
import { FeatureIcon } from '../FeatureIcon';
import { Tag } from '../Tag';
import styles from './PriceCard.module.css';

/**
 * Figma "Type": `1` lists the features first and closes with the actions, `2`
 * puts the actions right under the price, before the features.
 */
export const priceCardVariants = ['1', '2'] as const;
/**
 * How the actions are laid out. `stacked` is Figma "Horizontal_CTAs": full-width
 * buttons one under the other. `inline` is Figma "Vertical_CTAs": buttons side
 * by side, sharing the width.
 */
export const priceCardActionsLayouts = ['stacked', 'inline'] as const;
export const priceCardHeadingLevels = [1, 2, 3, 4, 5, 6] as const;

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

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/** The children as a flat list of nodes, looking through fragments. */
function flatten(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) =>
    isValidElement(child) && child.type === Fragment
      ? flatten((child as ReactElement<{ children?: ReactNode }>).props.children)
      : [child],
  );
}

/**
 * A pricing plan on a card: name, price and period, an optional icon and
 * "recommended" tag, the list of features and the calls to action. Two
 * arrangements, with the actions at the bottom or right under the price.
 */
export const PriceCard = forwardRef<HTMLElement, PriceCardProps>(function PriceCard(
  {
    variant = '1',
    name,
    headingLevel = 3,
    description,
    price,
    period,
    emoji,
    icon,
    recommended,
    subHeader,
    actions,
    actionsLayout = 'stacked',
    actionDescription,
    className,
    children,
    ...rest
  },
  ref,
) {
  const nameId = useId();
  const features = flatten(children);
  const hasEmoji = isFilled(emoji);
  const hasIcon = isFilled(icon);
  // The types already keep the note out of variant 2, where Figma does not draw
  // it; untyped callers get the card Figma draws instead of an invented layout.
  const hasActionDescription = variant === '1' && isFilled(actionDescription);

  const actionsSection =
    isFilled(actions) || hasActionDescription ? (
      <div className={styles.actions}>
        {hasActionDescription ? <p className={styles.actionDescription}>{actionDescription}</p> : null}
        {isFilled(actions) ? (
          <div className={clsx(styles.ctas, actionsLayout === 'inline' ? styles.inline : styles.stacked)}>
            {actions}
          </div>
        ) : null}
      </div>
    ) : null;

  return (
    <article
      ref={ref}
      // Named by its heading, unless the caller names it.
      aria-labelledby={rest['aria-label'] === undefined ? nameId : undefined}
      className={clsx(styles.root, variant === '2' ? styles.type2 : styles.type1, className)}
      {...rest}
    >
      <header className={styles.header}>
        {hasEmoji || hasIcon ? (
          // Figma pins this row to the "Round" radius mode, whatever the theme.
          <div className={styles.icon} data-az-radius="round">
            {hasEmoji ? (
              <span className={styles.emoji} aria-hidden="true">
                {emoji}
              </span>
            ) : null}
            {hasIcon ? (
              <FeatureIcon variant="tertiary" size="md">
                {icon}
              </FeatureIcon>
            ) : null}
          </div>
        ) : null}
        <div
          className={clsx(
            styles.headerText,
            isFilled(recommended) && !hasEmoji && !hasIcon && styles.belowTag,
          )}
        >
          <div className={styles.info}>
            {createElement(`h${headingLevel}`, { id: nameId, className: styles.name }, name)}
            {isFilled(description) ? <p className={styles.description}>{description}</p> : null}
          </div>
          <p className={styles.price}>
            <span className={styles.amount}>{price}</span>
            {isFilled(period) ? (
              <>
                {/* Collapsed by the flex layout; keeps price and period apart when read aloud. */}{' '}
                <span className={styles.period}>{period}</span>
              </>
            ) : null}
          </p>
        </div>
        {isFilled(recommended) ? (
          // Also pinned to the "Round" radius mode in Figma: the tag is always a pill.
          <span className={styles.recommended} data-az-radius="round">
            <Tag variant="primary-light" size="md" rightIcon={<IconVerificationTick />}>
              {recommended}
            </Tag>
          </span>
        ) : null}
      </header>
      {variant === '2' ? actionsSection : null}
      {isFilled(subHeader) ? <p className={styles.subHeader}>{subHeader}</p> : null}
      {features.length > 0 ? (
        <ul className={styles.features}>
          {features.map((feature, index) => (
            <li key={isValidElement(feature) && feature.key !== null ? feature.key : index}>{feature}</li>
          ))}
        </ul>
      ) : null}
      {variant === '1' ? actionsSection : null}
    </article>
  );
});
