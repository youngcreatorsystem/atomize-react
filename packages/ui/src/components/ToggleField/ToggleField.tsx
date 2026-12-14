import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import {
  LabelFieldFrame,
  labelFieldDirections,
  labelFieldSizes,
  useLabelField,
  type LabelFieldDirection,
  type LabelFieldSize,
} from '../CheckboxField/labelField';
import { Toggle, type ToggleProps } from '../Toggle';

export const toggleFieldSizes = labelFieldSizes;
export const toggleFieldDirections = labelFieldDirections;

export type ToggleFieldSize = LabelFieldSize;
export type ToggleFieldDirection = LabelFieldDirection;

export interface ToggleFieldProps extends Omit<ToggleProps, 'size' | 'className' | 'style'> {
  /** The name of the setting, shown next to the switch. It is the switch's accessible name. */
  label: ReactNode;
  /** Quieter text under the label. Read after the switch as its description, not as part of its name. */
  description?: ReactNode;
  /** Size of the switch, of the texts and of the gap between them. */
  size?: ToggleFieldSize;
  /**
   * Side the switch sits on: `left` puts it before the text, `right` after it,
   * at the end of the row. It follows the writing direction in RTL.
   */
  direction?: ToggleFieldDirection;
  /** Classes for the row (the `<label>` around switch and text). Every other attribute goes to the `<input>`. */
  className?: string;
  /** Inline styles for the row. */
  style?: CSSProperties;
}

/**
 * A `Toggle` with its label and an optional description. The whole row is a
 * native `<label>`: pressing the text flips the switch.
 *
 * The `ref` and every other prop (`checked`, `onCheckedChange`, `name`,
 * `value`, `required`, `disabled`, `aria-*`…) go to the `Toggle`; `className`
 * and `style` go to the row.
 */
export const ToggleField = forwardRef<HTMLInputElement, ToggleFieldProps>(function ToggleField(
  {
    label,
    description,
    size = 'md',
    direction = 'left',
    className,
    style,
    id,
    disabled = false,
    'aria-describedby': ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const { controlId, labelId, descriptionId, describedBy } = useLabelField(id, description, ariaDescribedBy);

  return (
    <LabelFieldFrame
      size={size}
      direction={direction}
      disabled={disabled}
      controlId={controlId}
      labelId={labelId}
      descriptionId={descriptionId}
      label={label}
      description={description}
      className={className}
      style={style}
    >
      <Toggle
        ref={ref}
        id={controlId}
        size={size}
        disabled={disabled}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        {...rest}
      />
    </LabelFieldFrame>
  );
});
