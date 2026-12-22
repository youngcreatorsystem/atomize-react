import {
  forwardRef,
  useId,
  useState,
  type ButtonHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import { IconCross } from '../../icons';
import styles from './Chip.module.css';

export const chipSizes = ['xs', 'sm', 'md', 'lg'] as const;

export type ChipSize = (typeof chipSizes)[number];

export interface ChipProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'aria-pressed'
> {
  /** Height, paddings, radius and type scale. */
  size?: ChipSize;
  /** Whether the chip is on (Figma "Type" selected). Makes it controlled; pair it with `onSelectedChange`. */
  selected?: boolean;
  /** Whether the chip starts on, when it keeps its own state. */
  defaultSelected?: boolean;
  /** Called with the next state when the user toggles the chip. */
  onSelectedChange?: (selected: boolean) => void;
  /** Primary label. */
  children?: ReactNode;
  /** Quieter text shown after the label, e.g. a count. */
  secondaryText?: ReactNode;
  /** Icon before the label. Sized by the chip; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** Icon after the label. */
  rightIcon?: ReactNode;
  /** URL of a small round image shown before the label (logo, flag…). */
  imageSrc?: string;
  /**
   * Avatar shown at the start (Figma "Chip_special"). The chip becomes a pill
   * and sizes the avatar; pass an `Avatar` or an `<img>`. Takes the place of
   * `leftIcon` and `imageSrc`.
   */
  avatar?: ReactNode;
  /**
   * Paints the chip as lifted (Figma "drag" state). Visual only: set it from
   * your drag-and-drop code while the chip is being moved.
   */
  dragging?: boolean;
  /**
   * Adds a remove button after the label and is called when it is activated.
   * The chip then renders a wrapper holding two sibling buttons: `className`
   * and `style` go to the wrapper, the ref and every other attribute to the
   * toggle button.
   */
  onRemove?: (event: MouseEvent<HTMLButtonElement>) => void;
  /** Accessible name of the remove button; the chip's own name is appended to it. */
  removeLabel?: string;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false;

/**
 * A compact toggle for filters and multiple choices: pressing it switches it
 * on or off. Four sizes (`lg` is the answer pill of a form), with optional icons, image, avatar, secondary text
 * and a remove button.
 */
export const Chip = forwardRef<HTMLButtonElement, ChipProps>(function Chip(
  {
    size = 'md',
    selected: selectedProp,
    defaultSelected = false,
    onSelectedChange,
    secondaryText,
    leftIcon,
    rightIcon,
    imageSrc,
    avatar,
    dragging = false,
    onRemove,
    removeLabel = 'Remove',
    className,
    style,
    children,
    id,
    type,
    disabled = false,
    onClick,
    ...rest
  },
  ref,
) {
  const [uncontrolledSelected, setUncontrolledSelected] = useState(defaultSelected);
  const isControlled = selectedProp !== undefined;
  const selected = isControlled ? selectedProp : uncontrolledSelected;
  const generatedId = useId();

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
    // As in the Radix primitives, a consumer can veto the toggle with preventDefault().
    if (event.defaultPrevented) return;
    if (!isControlled) setUncontrolledSelected(!selected);
    onSelectedChange?.(!selected);
  };

  const hasAvatar = isFilled(avatar);
  const hasLeft = !hasAvatar && (Boolean(imageSrc) || isFilled(leftIcon));
  const removable = onRemove !== undefined;

  const classes = clsx(styles.root, styles[size], hasAvatar && styles.withAvatar, className);
  // State lives on the element that is painted, whichever element that is.
  const state = {
    'data-selected': selected ? '' : undefined,
    'data-disabled': disabled ? '' : undefined,
    'data-dragging': dragging ? '' : undefined,
  };

  const lead = (
    <>
      {hasAvatar ? <span className={styles.avatar}>{avatar}</span> : null}
      {hasLeft ? (
        <span className={styles.left}>
          {imageSrc ? <img className={styles.image} src={imageSrc} alt="" /> : null}
          {leftIcon}
        </span>
      ) : null}
      {isFilled(children) || isFilled(secondaryText) ? (
        <span className={styles.text}>
          {isFilled(children) ? <span className={styles.primaryText}>{children}</span> : null}
          {isFilled(secondaryText) ? (
            <>
              {/* Collapsed by the flex layout; keeps the two texts apart in the accessible name. */}{' '}
              <span className={styles.secondaryText}>{secondaryText}</span>
            </>
          ) : null}
        </span>
      ) : null}
    </>
  );

  if (!removable) {
    return (
      <button
        ref={ref}
        id={id}
        type={type ?? 'button'}
        className={classes}
        style={style}
        disabled={disabled}
        {...state}
        {...rest}
        aria-pressed={selected}
        onClick={handleClick}
      >
        {lead}
        {isFilled(rightIcon) ? <span className={styles.right}>{rightIcon}</span> : null}
      </button>
    );
  }

  // A button cannot contain a button: the wrapper is painted as the chip and
  // holds the toggle and the remove button side by side.
  const toggleId = id ?? `${generatedId}-toggle`;
  const removeId = `${generatedId}-remove`;
  return (
    <span className={classes} style={style} {...state}>
      <button
        ref={ref}
        id={toggleId}
        type={type ?? 'button'}
        className={styles.toggle}
        disabled={disabled}
        {...rest}
        aria-pressed={selected}
        onClick={handleClick}
      >
        {lead}
      </button>
      <span className={styles.right}>
        {rightIcon}
        <button
          id={removeId}
          type="button"
          className={styles.remove}
          disabled={disabled}
          aria-label={removeLabel}
          // Its own label followed by the chip's name: "Remove Design".
          aria-labelledby={`${removeId} ${toggleId}`}
          onClick={onRemove}
        >
          <IconCross />
        </button>
      </span>
    </span>
  );
});
