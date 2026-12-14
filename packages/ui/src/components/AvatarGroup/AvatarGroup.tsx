import {
  cloneElement,
  forwardRef,
  isValidElement,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import type { AvatarProps, AvatarSize } from '../Avatar';
import { Button } from '../Button';
import { flattenChildren } from '../ButtonGroup/flattenChildren';
import styles from './AvatarGroup.module.css';

export const avatarGroupSizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;

export type AvatarGroupSize = (typeof avatarGroupSizes)[number];

/** The `Avatar` size Figma draws at each group size: the xs group uses the 20px (xxs) avatar. */
const avatarSize: Record<AvatarGroupSize, AvatarSize> = {
  xs: 'xxs',
  sm: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
};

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
export const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(function AvatarGroup(
  { size = 'md', max, total, moreProps, className, children, ...rest },
  ref,
) {
  const avatars = flattenChildren(children);
  const shown = max === undefined ? avatars : avatars.slice(0, Math.max(0, max));
  const surplus = Math.max(total ?? 0, avatars.length) - shown.length;
  // A group is only worth announcing when it has a name.
  const labelled = Boolean(rest['aria-label'] ?? rest['aria-labelledby']);

  return (
    <div
      ref={ref}
      role={labelled ? 'group' : undefined}
      className={clsx(styles.root, styles[size], className)}
      {...rest}
    >
      {shown.map((child) =>
        isValidElement<AvatarProps>(child) ? cloneElement(child, { size: avatarSize[size] }) : child,
      )}
      {/* Figma draws no "+N" in the xs group: no button is as small as its 20px avatars. */}
      {surplus > 0 && size !== 'xs' ? (
        <Button
          {...moreProps}
          variant="secondary"
          size={size}
          className={clsx(styles.more, moreProps?.className)}
        >
          +{surplus}
        </Button>
      ) : null}
    </div>
  );
});
