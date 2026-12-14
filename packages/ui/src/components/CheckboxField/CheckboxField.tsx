import { forwardRef, type CSSProperties, type ReactNode } from 'react';
import { Checkbox, type CheckboxProps } from '../Checkbox';
import {
  LabelFieldFrame,
  labelFieldDirections,
  labelFieldSizes,
  useLabelField,
  type LabelFieldDirection,
  type LabelFieldSize,
} from './labelField';

export const checkboxFieldSizes = labelFieldSizes;
export const checkboxFieldDirections = labelFieldDirections;

export type CheckboxFieldSize = LabelFieldSize;
export type CheckboxFieldDirection = LabelFieldDirection;

export interface CheckboxFieldProps extends Omit<CheckboxProps, 'size' | 'className' | 'style'> {
  /** The name of the option, shown next to the box. It is the checkbox's accessible name. */
  label: ReactNode;
  /** Quieter text under the label. Read after the checkbox as its description, not as part of its name. */
  description?: ReactNode;
  /** Size of the box, of the texts and of the gap between them. */
  size?: CheckboxFieldSize;
  /**
   * Side the box sits on: `left` puts it before the text, `right` after it,
   * at the end of the row. It follows the writing direction in RTL.
   */
  direction?: CheckboxFieldDirection;
  /** Classes for the row (the `<label>` around box and text). Every other attribute goes to the `<input>`. */
  className?: string;
  /** Inline styles for the row. */
  style?: CSSProperties;
}

/**
 * A `Checkbox` with its label and an optional description. The whole row is a
 * native `<label>`: pressing the text toggles the box.
 *
 * The `ref` and every other prop (`checked`, `onCheckedChange`, `indeterminate`,
 * `name`, `value`, `required`, `disabled`, `aria-*`…) go to the `Checkbox`;
 * `className` and `style` go to the row.
 */
export const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(function CheckboxField(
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
      <Checkbox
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
