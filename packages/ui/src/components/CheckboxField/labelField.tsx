import { useId, type CSSProperties, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './labelField.module.css';

/*
 * What CheckboxField, RadioField and ToggleField have in common (Figma
 * "Checkbox_label", "Radio_label", "Toggle_label"): the row, the texts and the
 * ids that tie them to the control. Internal: not part of the public API.
 */

export const labelFieldSizes = ['sm', 'md'] as const;
export const labelFieldDirections = ['left', 'right'] as const;

export type LabelFieldSize = (typeof labelFieldSizes)[number];
export type LabelFieldDirection = (typeof labelFieldDirections)[number];

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/** Joins id lists for `aria-describedby`, skipping the missing ones. */
const joinIds = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(' ') || undefined;

/**
 * The ids of a labelled control. The label names it (`aria-labelledby`), the
 * description describes it (`aria-describedby`, after any id the caller passed),
 * so a screen reader reads "Label, checkbox, checked, Description" instead of
 * one long name.
 */
export function useLabelField(
  id: string | undefined,
  description: ReactNode,
  describedBy: string | undefined,
) {
  const uid = useId();
  const descriptionId = isFilled(description) ? `${uid}-description` : undefined;
  return {
    controlId: id ?? `${uid}-control`,
    labelId: `${uid}-label`,
    descriptionId,
    describedBy: joinIds(describedBy, descriptionId),
  };
}

export interface LabelFieldFrameProps {
  size: LabelFieldSize;
  direction: LabelFieldDirection;
  disabled: boolean;
  controlId: string;
  labelId: string;
  descriptionId: string | undefined;
  label: ReactNode;
  description: ReactNode;
  className: string | undefined;
  style: CSSProperties | undefined;
  /** The control: a `Checkbox`, `Radio` or `Toggle`. */
  children: ReactNode;
}

/**
 * The row: a native `<label>` around the control and its texts, so a press
 * anywhere on it reaches the control. The control always comes first in the
 * DOM; `direction` only changes where it is painted.
 */
export function LabelFieldFrame({
  size,
  direction,
  disabled,
  controlId,
  labelId,
  descriptionId,
  label,
  description,
  className,
  style,
  children,
}: LabelFieldFrameProps) {
  return (
    <label
      htmlFor={controlId}
      className={clsx(styles.root, styles[size], direction === 'right' && styles.right, className)}
      style={style}
      data-disabled={disabled ? '' : undefined}
    >
      {children}
      <span className={styles.text}>
        <span id={labelId} className={styles.label}>
          {label}
        </span>
        {descriptionId ? (
          <span id={descriptionId} className={styles.description}>
            {description}
          </span>
        ) : null}
      </span>
    </label>
  );
}
