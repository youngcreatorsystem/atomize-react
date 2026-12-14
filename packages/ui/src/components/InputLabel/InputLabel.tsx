import { forwardRef, type LabelHTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './InputLabel.module.css';

export const inputLabelSizes = ['sm', 'md', 'lg'] as const;

export type InputLabelSize = (typeof inputLabelSizes)[number];

export interface InputLabelProps extends Omit<LabelHTMLAttributes<HTMLLabelElement>, 'children'> {
  /** Type scale: `sm` Caption 2, `md` Para, `lg` Body 2. Pick the one that matches the field. */
  size?: InputLabelSize;
  /** The name of the field. */
  children?: ReactNode;
  /** Quieter text shown after the name, e.g. "(optional)" or a unit. Part of the label's accessible name. */
  supportText?: ReactNode;
  /** Icon after the text. Sized by the label; pass an `Icon*` component. */
  icon?: ReactNode;
  /** `id` of the field this label names. Clicking the label focuses that field. */
  htmlFor?: string;
  /**
   * Paints the label as unavailable, for the label of a disabled field. Visual
   * only: the field itself carries the `disabled` attribute.
   */
  disabled?: boolean;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * The label above a field: a native `<label>` tied to its control with
 * `htmlFor`, with optional support text and icon. Three sizes.
 */
export const InputLabel = forwardRef<HTMLLabelElement, InputLabelProps>(function InputLabel(
  { size = 'md', supportText, icon, htmlFor, disabled = false, className, children, ...rest },
  ref,
) {
  return (
    <label
      ref={ref}
      htmlFor={htmlFor}
      className={clsx(styles.root, styles[size], className)}
      data-disabled={disabled ? '' : undefined}
      {...rest}
    >
      {isFilled(children) ? <span className={styles.text}>{children}</span> : null}
      {isFilled(supportText) ? (
        <>
          {/* Collapsed by the flex layout; keeps the two texts apart in the accessible name. */}{' '}
          <span className={styles.supportText}>{supportText}</span>
        </>
      ) : null}
      {isFilled(icon) ? <span className={styles.icon}>{icon}</span> : null}
    </label>
  );
});
