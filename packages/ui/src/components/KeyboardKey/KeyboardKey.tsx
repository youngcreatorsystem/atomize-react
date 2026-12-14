import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import type { ArtComponent } from '../../assets/createArt';
import {
  KeyboardAsteriskArt,
  KeyboardEmojiArt,
  KeyboardEmojiSolidArt,
  KeyboardHashArt,
  KeyboardPlusArt,
} from '../../assets/generated/mobile';
import styles from './KeyboardKey.module.css';

export const keyboardKeyVariants = [
  'default',
  'small',
  'small-blue',
  'numeric-abc',
  'symbols',
  'emoji',
  'key-emoji',
  'key-emoji-solid',
] as const;

export type KeyboardKeyVariant = (typeof keyboardKeyVariants)[number];

export interface KeyboardKeyProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /**
   * Which key of the on-screen keyboard to draw (Figma "Type"). `default` is a
   * letter key; `small` and `small-blue` are the wide keys with a short label
   * ("123", "return"), the blue one for the main action; `numeric-abc` is a key
   * of the number pad, a digit over its letters; `symbols` is the flat key of
   * the number pad that holds a row of glyphs; `emoji` is one cell of the emoji
   * grid; `key-emoji` and `key-emoji-solid` are the 28px glyph that switches to
   * the emoji keyboard, at rest and selected.
   */
  variant?: KeyboardKeyVariant;
  /**
   * What the key shows: a letter, a short label, a digit, an emoji. The
   * `symbols`, `key-emoji` and `key-emoji-solid` variants draw the glyphs of
   * the kit by default ("+ * #" and the emoji face); pass other glyphs to
   * replace them.
   */
  children?: ReactNode;
  /**
   * Small spaced-out caption under the digit of a `numeric-abc` key, e.g.
   * `"DEF"` (Figma "secondary_text"). Only that variant has room for it: the
   * other variants ignore it.
   */
  secondaryText?: ReactNode;
}

const variantClass: Record<KeyboardKeyVariant, string | undefined> = {
  default: styles.default,
  small: styles.small,
  'small-blue': styles.smallBlue,
  'numeric-abc': styles.numericAbc,
  symbols: styles.symbols,
  emoji: styles.emoji,
  'key-emoji': styles.keyEmoji,
  'key-emoji-solid': styles.keyEmojiSolid,
};

/** Generated artwork at the size Figma draws it. */
const glyph = (Art: ArtComponent) => (
  <Art
    key={Art.displayName}
    style={{ inlineSize: `${Art.box[0] / 16}rem`, blockSize: `${Art.box[1] / 16}rem` }}
  />
);

const defaultGlyphs: Partial<Record<KeyboardKeyVariant, ReactNode>> = {
  symbols: [glyph(KeyboardPlusArt), glyph(KeyboardAsteriskArt), glyph(KeyboardHashArt)],
  'key-emoji': glyph(KeyboardEmojiArt),
  'key-emoji-solid': glyph(KeyboardEmojiSolidArt),
};

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * One key of the mobile on-screen keyboard, as drawn in device mock-ups. It is
 * a static picture of a key: Figma draws no pressed, hover or focus state, so
 * it is not a control.
 */
export const KeyboardKey = forwardRef<HTMLSpanElement, KeyboardKeyProps>(function KeyboardKey(
  { variant = 'default', secondaryText, className, children, ...rest },
  ref,
) {
  const content = hasContent(children) ? children : defaultGlyphs[variant];
  return (
    <span
      ref={ref}
      className={clsx(styles.root, variantClass[variant], className)}
      data-variant={variant}
      {...rest}
    >
      {hasContent(content) ? <span className={styles.primary}>{content}</span> : null}
      {variant === 'numeric-abc' && hasContent(secondaryText) ? (
        <span className={styles.secondary}>{secondaryText}</span>
      ) : null}
    </span>
  );
});
