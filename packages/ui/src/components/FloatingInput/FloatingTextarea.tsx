import { forwardRef, useId, type ChangeEvent, type ReactNode, type TextareaHTMLAttributes } from 'react';
import clsx from 'clsx';
import { useFieldBox } from '../Input/useFieldBox';
import {
  floatingInputSizes,
  floatingInputSurfaces,
  type FloatingInputSize,
  type FloatingInputSurface,
} from './FloatingInput';
import styles from './FloatingInput.module.css';

export const floatingTextareaSizes = floatingInputSizes;
export const floatingTextareaSurfaces = floatingInputSurfaces;

export type FloatingTextareaSize = FloatingInputSize;
export type FloatingTextareaSurface = FloatingInputSurface;

export interface FloatingTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  /**
   * The name of the field, shown inside the box: it rests on the first line
   * and floats above the text when the field has focus or a value. It is a
   * real `<label>` tied to the textarea.
   */
  label: ReactNode;
  /** Minimum height, paddings, radius and type scale. */
  size?: FloatingTextareaSize;
  /**
   * The surface the field sits on. `dark` is the fill Figma draws for a field
   * placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel.
   */
  surface?: FloatingTextareaSurface;
  /**
   * Marks the value as invalid: sets `aria-invalid` and paints the danger
   * state. Say what is wrong in a `HintLabel` linked with `aria-describedby`.
   */
  invalid?: boolean;
  /** Called with the new value on every change. `onChange` still receives the native event. */
  onValueChange?: (value: string) => void;
}

/**
 * A multi-line text field with its label inside the box (Figma
 * "Input_cell_special", Type=textarea). It starts at the minimum height of its
 * size and grows with the text where the browser supports `field-sizing`. The
 * ref and every native attribute go to the `<textarea>`; `className` goes to the box.
 */
export const FloatingTextarea = forwardRef<HTMLTextAreaElement, FloatingTextareaProps>(
  function FloatingTextarea(
    {
      label,
      size = 'md',
      surface = 'default',
      invalid = false,
      onValueChange,
      className,
      id,
      placeholder,
      onChange,
      ...rest
    },
    ref,
  ) {
    const { setControlRef, handleBoxMouseDown } = useFieldBox(ref);
    const generatedId = useId();
    const controlId = id ?? generatedId;

    const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
      onChange?.(event);
      onValueChange?.(event.currentTarget.value);
    };

    return (
      // The box only forwards presses to the control, which is the real, focusable field.
      // eslint-disable-next-line jsx-a11y/no-static-element-interactions
      <div
        className={clsx(
          styles.root,
          styles.multiline,
          styles[size],
          surface === 'dark' && styles.dark,
          className,
        )}
        onMouseDown={handleBoxMouseDown}
      >
        <span className={styles.text}>
          <label className={styles.label} htmlFor={controlId}>
            <span className={styles.labelText}>{label}</span>
          </label>
          <span className={styles.wrap}>
            <textarea
              ref={setControlRef}
              id={controlId}
              // A placeholder is always present (a space when none is given) so that
              // `:placeholder-shown` tells an empty field from a filled one in CSS.
              // It is only visible once the label has floated out of its way.
              placeholder={placeholder || ' '}
              aria-invalid={invalid || undefined}
              className={styles.control}
              onChange={handleChange}
              {...rest}
            />
          </span>
        </span>
      </div>
    );
  },
);
