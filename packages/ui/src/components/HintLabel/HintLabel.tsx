import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './HintLabel.module.css';

export const hintLabelSizes = ['sm', 'md', 'lg'] as const;
export const hintLabelTones = ['default', 'danger'] as const;

export type HintLabelSize = (typeof hintLabelSizes)[number];
export type HintLabelTone = (typeof hintLabelTones)[number];

export interface HintLabelProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Type scale: `sm` Caption 2, `md` Para, `lg` Body 2. */
  size?: HintLabelSize;
  /**
   * Meaning of the message. `danger` is the error of an invalid field: it is
   * painted in the danger colour and announced by screen readers when it appears.
   */
  tone?: HintLabelTone;
  /** The message. */
  children?: ReactNode;
  /** Quieter text shown after the message, e.g. a character count. */
  supportText?: ReactNode;
  /** Icon before the text. Sized by the hint; pass an `Icon*` component. */
  icon?: ReactNode;
  /**
   * Link the hint to its field: give it an `id` and pass the same value to the
   * field's `aria-describedby`, so the message is read together with the field.
   */
  id?: string;
  /** Paints the hint as unavailable, for the hint of a disabled field. Visual only. */
  disabled?: boolean;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * Helper or error text under a field, with optional icon and support text.
 * Give it an `id` and reference it from the field with `aria-describedby`.
 */
export const HintLabel = forwardRef<HTMLDivElement, HintLabelProps>(function HintLabel(
  { size = 'md', tone = 'default', supportText, icon, disabled = false, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      // An error that shows up after validation is read out at once; a plain hint is not.
      role={tone === 'danger' ? 'alert' : undefined}
      className={clsx(styles.root, styles[size], tone === 'danger' && styles.danger, className)}
      data-disabled={disabled ? '' : undefined}
      {...rest}
    >
      {isFilled(icon) ? <span className={styles.icon}>{icon}</span> : null}
      {isFilled(children) ? <span className={styles.text}>{children}</span> : null}
      {isFilled(supportText) ? (
        <>
          {/* Collapsed by the flex layout; keeps the two texts apart when read out. */}{' '}
          <span className={styles.supportText}>{supportText}</span>
        </>
      ) : null}
    </div>
  );
});
