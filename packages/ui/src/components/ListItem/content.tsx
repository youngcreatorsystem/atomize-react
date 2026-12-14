import type { ReactNode } from 'react';
import clsx from 'clsx';
import styles from './ListItem.module.css';

export const listItemLeadSizes = ['sm', 'md', 'lg'] as const;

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

const contentKeys = [
  'leadAction',
  'leftIcon',
  'imageSrc',
  'lead',
  'leadSize',
  'children',
  'secondaryText',
  'description',
  'descriptionIcon',
  'trailPrimaryText',
  'trailSecondaryText',
  'trailDescription',
  'trailDescriptionIcon',
  'rightIcon',
  'right',
] as const satisfies readonly (keyof ListItemContentProps)[];

/** Separates the content slots from the props meant for the root element. */
export function splitListItemContent<P extends ListItemContentProps>(
  props: P,
): [content: ListItemContentProps, rest: Omit<P, keyof ListItemContentProps>] {
  const content: Record<string, unknown> = {};
  const rest: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    ((contentKeys as readonly string[]).includes(key) ? content : rest)[key] = value;
  }
  return [content as ListItemContentProps, rest as Omit<P, keyof ListItemContentProps>];
}

export const isFilled = (node: ReactNode) =>
  node !== undefined && node !== null && node !== false && node !== '';

const leadSizeClass: Record<ListItemLeadSize, string | undefined> = {
  sm: styles.leadSm,
  md: styles.leadMd,
  lg: styles.leadLg,
};

/**
 * The inside of a row: lead action, icon and image, the two text groups and
 * the trailing content. It renders no box of its own; the parent is the flex
 * row and sets the private custom properties (`--_gap`, `--_icon`, `--_font`…)
 * that size it. The single spaces keep the groups apart in the accessible
 * name; the flex layout collapses them.
 */
export function ListItemContent({
  leadAction,
  leftIcon,
  imageSrc,
  lead,
  leadSize = 'md',
  children,
  secondaryText,
  description,
  descriptionIcon,
  trailPrimaryText,
  trailSecondaryText,
  trailDescription,
  trailDescriptionIcon,
  rightIcon,
  right,
}: ListItemContentProps) {
  const hasLeft = isFilled(leftIcon) || Boolean(imageSrc) || isFilled(lead);
  const hasHeading = isFilled(children) || isFilled(secondaryText);
  const hasText = hasHeading || isFilled(description);
  const hasTrailHeading = isFilled(trailPrimaryText) || isFilled(trailSecondaryText);
  const hasTrail = hasTrailHeading || isFilled(trailDescription);
  const hasRight = isFilled(rightIcon) || isFilled(right);

  return (
    <>
      {isFilled(leadAction) ? <span className={styles.leadAction}>{leadAction}</span> : null}
      {hasLeft ? (
        <span className={clsx(styles.left, leadSizeClass[leadSize])}>
          {isFilled(leftIcon) ? <span className={styles.icon}>{leftIcon}</span> : null}
          {imageSrc ? <img className={styles.image} src={imageSrc} alt="" /> : null}
          {isFilled(lead) ? <span className={styles.lead}>{lead}</span> : null}
        </span>
      ) : null}
      {hasText ? (
        <span className={styles.text}>
          {hasHeading ? (
            <span className={styles.heading}>
              {isFilled(children) ? <span className={styles.primary}>{children}</span> : null}
              {isFilled(secondaryText) ? (
                <>
                  {' '}
                  <span className={styles.secondary}>{secondaryText}</span>
                </>
              ) : null}
            </span>
          ) : null}
          {isFilled(description) ? (
            <>
              {' '}
              <span className={styles.bottom}>
                {isFilled(descriptionIcon) ? (
                  <span className={styles.descriptionIcon}>{descriptionIcon}</span>
                ) : null}
                <span className={styles.description}>{description}</span>
              </span>
            </>
          ) : null}
        </span>
      ) : null}
      {hasTrail ? (
        <>
          {' '}
          <span className={styles.trail}>
            {hasTrailHeading ? (
              <span className={styles.trailHeading}>
                {isFilled(trailPrimaryText) ? (
                  <span className={styles.trailPrimary}>{trailPrimaryText}</span>
                ) : null}
                {isFilled(trailSecondaryText) ? (
                  <>
                    {' '}
                    <span className={styles.secondary}>{trailSecondaryText}</span>
                  </>
                ) : null}
              </span>
            ) : null}
            {isFilled(trailDescription) ? (
              <>
                {' '}
                <span className={styles.trailBottom}>
                  {isFilled(trailDescriptionIcon) ? (
                    <span className={styles.descriptionIcon}>{trailDescriptionIcon}</span>
                  ) : null}
                  <span className={styles.trailDescription}>{trailDescription}</span>
                </span>
              </>
            ) : null}
          </span>
        </>
      ) : null}
      {hasRight ? (
        <>
          {' '}
          <span className={styles.right}>
            {isFilled(rightIcon) ? <span className={styles.rightIcon}>{rightIcon}</span> : null}
            {right}
          </span>
        </>
      ) : null}
    </>
  );
}
