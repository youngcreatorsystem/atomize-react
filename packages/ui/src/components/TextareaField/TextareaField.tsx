import { forwardRef, type CSSProperties } from 'react';
import {
  Textarea,
  textareaSizes,
  textareaSurfaces,
  type TextareaProps,
  type TextareaSize,
  type TextareaSurface,
} from '../Textarea';
import {
  FieldFrame,
  useFieldWiring,
  type FieldHintProps,
  type FieldLabelProps,
} from '../TextField/fieldFrame';

export const textareaFieldSizes = textareaSizes;
export const textareaFieldSurfaces = textareaSurfaces;

export type TextareaFieldSize = TextareaSize;
export type TextareaFieldSurface = TextareaSurface;

export interface TextareaFieldProps
  extends Omit<TextareaProps, 'className' | 'style'>, FieldLabelProps, FieldHintProps {
  /** Classes for the field (the column of label, textarea and hint). Every other attribute goes to the `<textarea>`. */
  className?: string;
  /** Inline styles for the field. */
  style?: CSSProperties;
}

/**
 * A multi-line text field: a `Textarea` with its label above and a hint or an
 * error below, wired together. The label is tied to the textarea, the hint and
 * the error are its description, and an `error` makes it invalid.
 *
 * The `ref` and every other prop (`value`, `onValueChange`, `size`, `surface`,
 * `rows`, `name`, `required`, `disabled`, `aria-*`…) go to the `Textarea`;
 * `className` and `style` go to the field.
 */
export const TextareaField = forwardRef<HTMLTextAreaElement, TextareaFieldProps>(function TextareaField(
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
      <Textarea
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
