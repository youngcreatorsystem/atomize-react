import { forwardRef, type ChangeEvent, type TextareaHTMLAttributes } from 'react';
import clsx from 'clsx';
import { inputSizes, inputSurfaces, type InputSize, type InputSurface } from '../Input';
import fieldStyles from '../Input/field.module.css';
import { useFieldBox } from '../Input/useFieldBox';
import styles from './Textarea.module.css';

export const textareaSizes = inputSizes;
export const textareaSurfaces = inputSurfaces;

export type TextareaSize = InputSize;
export type TextareaSurface = InputSurface;

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /** Minimum height, paddings, radius and type scale. */
  size?: TextareaSize;
  /**
   * The surface the field sits on. `dark` is the fill Figma draws for a field
   * placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel.
   */
  surface?: TextareaSurface;
  /**
   * Marks the value as invalid: sets `aria-invalid` and paints the danger
   * state. Say what is wrong in a `HintLabel` linked with `aria-describedby`.
   */
  invalid?: boolean;
  /** Called with the new value on every change. `onChange` still receives the native event. */
  onValueChange?: (value: string) => void;
}

/**
 * A multi-line text field: the bare box, without label and hint. Five sizes
 * and two surfaces, with the states of `Input`. It starts at the minimum
 * height of its size and grows with the text where the browser supports
 * `field-sizing`. The ref and every native attribute go to the `<textarea>`;
 * `className` goes to the box.
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    size = 'md',
    surface = 'default',
    invalid = false,
    onValueChange,
    className,
    placeholder,
    onChange,
    ...rest
  },
  ref,
) {
  const { setControlRef, handleBoxMouseDown } = useFieldBox(ref);

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(event);
    onValueChange?.(event.currentTarget.value);
  };

  return (
    // The box only forwards presses to the control, which is the real, focusable field.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      className={clsx(
        fieldStyles.box,
        fieldStyles[size],
        surface === 'dark' && fieldStyles.dark,
        styles.root,
        styles[size],
        className,
      )}
      onMouseDown={handleBoxMouseDown}
    >
      <textarea
        ref={setControlRef}
        // A placeholder is always present (a space when none is given) so that
        // `:placeholder-shown` tells an empty field from a filled one in CSS.
        placeholder={placeholder || ' '}
        aria-invalid={invalid || undefined}
        className={clsx(fieldStyles.control, styles.control)}
        onChange={handleChange}
        {...rest}
      />
    </div>
  );
});
