import { forwardRef, type CSSProperties } from 'react';
import {
  Input,
  inputSizes,
  inputSurfaces,
  type InputProps,
  type InputSize,
  type InputSurface,
} from '../Input';
import { FieldFrame, useFieldWiring, type FieldHintProps, type FieldLabelProps } from './fieldFrame';

export const textFieldSizes = inputSizes;
export const textFieldSurfaces = inputSurfaces;

export type TextFieldSize = InputSize;
export type TextFieldSurface = InputSurface;

export interface TextFieldProps
  extends Omit<InputProps, 'className' | 'style'>, FieldLabelProps, FieldHintProps {
  /** Classes for the field (the column of label, input and hint). Every other attribute goes to the `<input>`. */
  className?: string;
  /** Inline styles for the field. */
  style?: CSSProperties;
}

/**
 * A single-line text field: an `Input` with its label above and a hint or an
 * error below, wired together. The label is tied to the input, the hint and
 * the error are its description, and an `error` makes it invalid.
 *
 * The `ref` and every other prop (`value`, `onValueChange`, `size`, `surface`,
 * `leftIcon`, `button`, `name`, `required`, `disabled`, `aria-*`…) go to the
 * `Input`; `className` and `style` go to the field.
 */
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    label,
    labelSupportText,
    labelIcon,
    labelSize,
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
      label={label}
      labelSupportText={labelSupportText}
      labelIcon={labelIcon}
      labelSize={labelSize}
      hint={hint}
      hintSupportText={hintSupportText}
      hintIcon={hintIcon}
      hintSize={hintSize}
      error={error}
      disabled={disabled}
      className={className}
      style={style}
    >
      <Input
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
});
