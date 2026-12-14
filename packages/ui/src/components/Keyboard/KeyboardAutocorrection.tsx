import { Fragment, type ReactNode } from 'react';
import styles from './Keyboard.module.css';

export interface KeyboardAutocorrectionProps {
  /** The suggested words, in reading order. Figma writes three. */
  suggestions: readonly ReactNode[];
}

/**
 * Figma: Mobile Keyboard / Keyboard_autocorrection. The row of suggested words
 * above the keys, with a hairline between neighbours. Private to `Keyboard`.
 */
export function KeyboardAutocorrection({ suggestions }: KeyboardAutocorrectionProps) {
  return (
    <div className={styles.autocorrection}>
      {suggestions.map((suggestion, index) => (
        <Fragment key={index}>
          {index > 0 ? <span className={styles.divider} /> : null}
          <span className={styles.suggestion}>{suggestion}</span>
        </Fragment>
      ))}
    </div>
  );
}
