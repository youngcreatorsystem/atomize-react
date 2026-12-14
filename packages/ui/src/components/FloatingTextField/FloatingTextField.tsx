import { forwardRef, type CSSProperties } from 'react';
import clsx from 'clsx';
import {
  FloatingInput,
  floatingInputSizes,
  floatingInputSurfaces,
  type FloatingInputProps,
  type FloatingInputSize,
  type FloatingInputSurface,
} from '../FloatingInput';
import { FieldFrame, useFieldWiring, type FieldHintProps } from '../TextField/fieldFrame';
import styles from './FloatingTextField.module.css';

export const floatingTextFieldSizes = floatingInputSizes;
export const floatingTextFieldSurfaces = floatingInputSurfaces;

export type FloatingTextFieldSize = FloatingInputSize;
export type FloatingTextFieldSurface = FloatingInputSurface;

export interface FloatingTextFieldProps
  extends Omit<FloatingInputProps, 'className' | 'style'>, FieldHintProps {
  /** Classes for the field (the column of input and hint). Every other attribute goes to the `<input>`. */
  className?: string;
  /** Inline styles for the field. */
  style?: CSSProperties;
}

/**
 * A single-line text field with its label inside the box: a `FloatingInput`
 * with a hint or an error below, wired together. The hint and the error are
 * the input's description, and an `error` makes it invalid.
 *
 * The `ref` and every other prop (`label`, `labelSupportText`, `value`,
 * `onValueChange`, `size`, `surface`, `leftIcon`, `button`, `name`,
 * `required`, `disabled`, `aria-*`…) go to the `FloatingInput`; `className`
 * and `style` go to the field.
 */
export const FloatingTextField = forwardRef<HTMLInputElement, FloatingTextFieldProps>(
  function FloatingTextField(
    {
      hint,
      hintSupportText,
      hintIcon,
      hintSize,
      error,
      className,
      style,
      id,
      invalid = false,
      disabled = false,
      'aria-describedby': ariaDescribedBy,
      'aria-errormessage': ariaErrorMessage,
      ...rest
    },
    ref,
  ) {
    const wiring = useFieldWiring({
      id,
      hint,
      hintSupportText,
      error,
      describedBy: ariaDescribedBy,
      errorMessage: ariaErrorMessage,
    });

    return (
      <FieldFrame
        wiring={wiring}
        hint={hint}
        hintSupportText={hintSupportText}
        hintIcon={hintIcon}
        hintSize={hintSize}
        error={error}
        disabled={disabled}
        className={clsx(styles.root, className)}
        style={style}
        hintClassName={styles.hint}
      >
        <FloatingInput
          ref={ref}
          id={wiring.controlId}
          invalid={invalid || wiring.hasError}
          disabled={disabled}
          aria-describedby={wiring.describedBy}
          aria-errormessage={wiring.errorMessage}
          {...rest}
        />
      </FieldFrame>
    );
  },
);
