import type { ReactNode } from 'react';
import { KeyboardKey } from '../KeyboardKey';
import styles from './Keyboard.module.css';

export interface KeyboardSpacebarProps {
  /** Label of the 44px key after the space bar, e.g. `"@"` (Figma "second_key"). Nothing leaves it out. */
  secondKey?: ReactNode;
  /** Label of the 44px key at the end, e.g. `"."` (Figma "third_key"). Nothing leaves it out. */
  thirdKey?: ReactNode;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * Figma: Mobile Keyboard / Keyboard_spacebar. The blank space bar, which takes
 * the room its row leaves, and up to two 44px keys after it. Private to
 * `Keyboard`.
 */
export function KeyboardSpacebar({ secondKey, thirdKey }: KeyboardSpacebarProps) {
  return (
    <span className={styles.spacebar}>
      <KeyboardKey className={styles.grow} data-key="space" />
      {hasContent(secondKey) ? <KeyboardKey className={styles.square}>{secondKey}</KeyboardKey> : null}
      {hasContent(thirdKey) ? <KeyboardKey className={styles.square}>{thirdKey}</KeyboardKey> : null}
    </span>
  );
}
