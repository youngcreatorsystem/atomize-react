import { useId, type CSSProperties, type ReactNode } from 'react';
import clsx from 'clsx';
import { HintLabel, type HintLabelSize } from '../HintLabel';
import { InputLabel, type InputLabelSize } from '../InputLabel';
import { IconAlert } from '../../icons';
import styles from './fieldFrame.module.css';

/*
 * What the fields have in common (Figma "Input_field", "Input_field_special"):
 * the column of label, control and hint, and the ids that tie them together.
 * The prop interfaces are part of the public API of every field; the hook and
 * the frame are internal.
 */

/** The label above a field. */
export interface FieldLabelProps {
  /**
   * The name of the field, shown above it in a native `<label>` tied to the
   * control. Without one, name the control with `aria-label`.
   */
  label?: ReactNode;
  /** Quieter text after the label, e.g. "(optional)" or a unit. Part of the accessible name. */
  labelSupportText?: ReactNode;
  /** Icon after the label text. Sized by the label; pass an `Icon*` component. */
  labelIcon?: ReactNode;
  /**
   * Type scale of the label: `sm` Caption 2, `md` Para, `lg` Body 2. Figma
   * draws `md` next to a control of any size; the large code field uses `lg`.
   */
  labelSize?: InputLabelSize;
}

/** The message under a field. */
export interface FieldHintProps {
  /** Helper text under the field. It is read with the field, as its description. */
  hint?: ReactNode;
  /** Quieter text after the hint or the error, e.g. a character count. */
  hintSupportText?: ReactNode;
  /** Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. */
  hintIcon?: ReactNode;
  /** Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma always draws `md`. */
  hintSize?: HintLabelSize;
  /**
   * What is wrong with the value. It takes the place of the hint, paints the
   * field in the danger state, marks it invalid and is announced by screen
   * readers when it appears.
   */
  error?: ReactNode;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/** Joins id lists for `aria-describedby`, skipping the missing ones. */
const joinIds = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(' ') || undefined;

export interface FieldWiringOptions {
  /** The `id` the caller gave the control, if any. */
  id?: string;
  hint?: ReactNode;
  hintSupportText?: ReactNode;
  error?: ReactNode;
  /** The `aria-describedby` the caller gave the control: kept, before the message. */
  describedBy?: string;
  /** The `aria-errormessage` the caller gave the control: used while the field has no `error`. */
  errorMessage?: string;
}

export interface FieldWiring {
  /** `id` of the control, and `htmlFor` of the label. */
  controlId: string;
  /** `id` of the label, for controls that are named with `aria-labelledby`. */
  labelId: string;
  /** `id` of the hint or the error, when one is shown. */
  messageId: string | undefined;
  /** An `error` is shown: the control is invalid. */
  hasError: boolean;
  /** `aria-describedby` for the control. */
  describedBy: string | undefined;
  /** `aria-errormessage` for the control. */
  errorMessage: string | undefined;
}

/**
 * Generates the ids of a field and works out how the control refers to its
 * message. The error is referenced both as `aria-errormessage` and in
 * `aria-describedby`, because not every screen reader reads the former. The
 * hint and the error get different ids, so the error is a new element when it
 * replaces the hint and its `role="alert"` is announced.
 */
export function useFieldWiring({
  id,
  hint,
  hintSupportText,
  error,
  describedBy,
  errorMessage,
}: FieldWiringOptions): FieldWiring {
  const uid = useId();
  const hasError = isFilled(error);
  const hasMessage = hasError || isFilled(hint) || isFilled(hintSupportText);
  const messageId = hasMessage ? `${uid}-${hasError ? 'error' : 'hint'}` : undefined;
  return {
    controlId: id ?? `${uid}-control`,
    labelId: `${uid}-label`,
    messageId,
    hasError,
    describedBy: joinIds(describedBy, messageId),
    errorMessage: hasError ? messageId : errorMessage,
  };
}

export interface FieldFrameProps extends FieldLabelProps, FieldHintProps {
  /** The result of `useFieldWiring`. */
  wiring: FieldWiring;
  /** Paints label and hint as unavailable. */
  disabled: boolean;
  className: string | undefined;
  style: CSSProperties | undefined;
  /** Extra classes for the hint, for fields that place it differently. */
  hintClassName?: string;
  /** The control. */
  children: ReactNode;
}

/** The column: an `InputLabel` (when there is a label), the control, a `HintLabel` (when there is a message). */
export function FieldFrame({
  wiring,
  label,
  labelSupportText,
  labelIcon,
  labelSize = 'md',
  hint,
  hintSupportText,
  hintIcon,
  hintSize = 'md',
  error,
  disabled,
  className,
  style,
  hintClassName,
  children,
}: FieldFrameProps) {
  return (
    <div className={clsx(styles.root, className)} style={style}>
      {isFilled(label) ? (
        <InputLabel
          id={wiring.labelId}
          htmlFor={wiring.controlId}
          size={labelSize}
          supportText={labelSupportText}
          icon={labelIcon}
          disabled={disabled}
        >
          {label}
        </InputLabel>
      ) : null}
      {children}
      {wiring.messageId ? (
        <HintLabel
          // Hint and error have different ids: the key follows, so the error mounts as a new alert.
          key={wiring.messageId}
          id={wiring.messageId}
          size={hintSize}
          tone={wiring.hasError ? 'danger' : 'default'}
          supportText={hintSupportText}
          // An error always carries the alert icon, unless the caller brings another.
          icon={hintIcon ?? (wiring.hasError ? <IconAlert /> : undefined)}
          disabled={disabled}
          className={hintClassName}
        >
          {wiring.hasError ? error : hint}
        </HintLabel>
      ) : null}
    </div>
  );
}
