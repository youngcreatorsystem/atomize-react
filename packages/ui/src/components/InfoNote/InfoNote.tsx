import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './InfoNote.module.css';

export const infoNoteTones = ['default', 'info', 'success', 'warning', 'danger'] as const;
export const infoNoteSizes = ['sm', 'md', 'lg'] as const;

export type InfoNoteTone = (typeof infoNoteTones)[number];
export type InfoNoteSize = (typeof infoNoteSizes)[number];

export interface InfoNoteProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Meaning of the note, carried by the colour of its surface, text and icon
   * (Figma "State"). Colour is the only signal: let the text say what it means.
   */
  tone?: InfoNoteTone;
  /** Paddings, radius, icon size and type scale. */
  size?: InfoNoteSize;
  /** The message. It wraps onto as many lines as it needs. */
  children?: ReactNode;
  /** Icon before the text. Sized and coloured by the note; pass an `Icon*` component. */
  icon?: ReactNode;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * A short, tinted remark placed next to the content it comments on. Five tones
 * and three sizes, with an optional icon; it is static and has no actions.
 */
export const InfoNote = forwardRef<HTMLDivElement, InfoNoteProps>(function InfoNote(
  { tone = 'default', size = 'md', icon, className, children, ...rest },
  ref,
) {
  return (
    <div
      ref={ref}
      // An aside to the content around it; HTML has no element for it.
      role="note"
      className={clsx(styles.root, styles[size], tone !== 'default' && styles[tone], className)}
      {...rest}
    >
      {isFilled(icon) ? <span className={styles.icon}>{icon}</span> : null}
      {isFilled(children) ? <div className={styles.text}>{children}</div> : null}
    </div>
  );
});
