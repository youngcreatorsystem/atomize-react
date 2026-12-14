import { forwardRef, useContext, type CSSProperties, type ReactNode } from 'react';
import {
  LabelFieldFrame,
  labelFieldDirections,
  labelFieldSizes,
  useLabelField,
  type LabelFieldDirection,
  type LabelFieldSize,
} from '../CheckboxField/labelField';
import { Radio, type RadioProps } from '../Radio';
import { RadioGroupContext } from '../Radio/RadioGroupContext';

export const radioFieldSizes = labelFieldSizes;
export const radioFieldDirections = labelFieldDirections;

export type RadioFieldSize = LabelFieldSize;
export type RadioFieldDirection = LabelFieldDirection;

export interface RadioFieldProps extends Omit<RadioProps, 'size' | 'className' | 'style'> {
  /** The name of the option, shown next to the circle. It is the radio's accessible name. */
  label: ReactNode;
  /** Quieter text under the label. Read after the radio as its description, not as part of its name. */
  description?: ReactNode;
  /**
   * Size of the circle, of the texts and of the gap between them. Inside a
   * `RadioGroup` it defaults to the group's size.
   */
  size?: RadioFieldSize;
  /**
   * Side the circle sits on: `left` puts it before the text, `right` after it,
   * at the end of the row. It follows the writing direction in RTL.
   */
  direction?: RadioFieldDirection;
  /** Classes for the row (the `<label>` around circle and text). Every other attribute goes to the `<input>`. */
  className?: string;
  /** Inline styles for the row. */
  style?: CSSProperties;
}

/**
 * A `Radio` with its label and an optional description. The whole row is a
 * native `<label>`: pressing the text selects the option. Put the options in a
 * `RadioGroup`, which owns the value, the `name` and the keyboard behaviour.
 *
 * The `ref` and every other prop (`value`, `disabled`, `aria-*`…) go to the
 * `Radio`; `className` and `style` go to the row.
 */
export const RadioField = forwardRef<HTMLInputElement, RadioFieldProps>(function RadioField(
  {
    label,
    description,
    size,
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
  // The group decides what the radio falls back to; the texts have to follow it.
  const group = useContext(RadioGroupContext);
  const fieldSize = size ?? group?.size ?? 'md';
  const { controlId, labelId, descriptionId, describedBy } = useLabelField(id, description, ariaDescribedBy);

  return (
    <LabelFieldFrame
      size={fieldSize}
      direction={direction}
      disabled={disabled || Boolean(group?.disabled)}
      controlId={controlId}
      labelId={labelId}
      descriptionId={descriptionId}
      label={label}
      description={description}
      className={className}
      style={style}
    >
      <Radio
        ref={ref}
        id={controlId}
        size={fieldSize}
        disabled={disabled}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        {...rest}
      />
    </LabelFieldFrame>
  );
});
