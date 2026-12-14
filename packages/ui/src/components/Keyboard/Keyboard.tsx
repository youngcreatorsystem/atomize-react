import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { KeyboardKey } from '../KeyboardKey';
import { keyboardEmojiCategories, keyboardGlyphs } from './glyphs';
import { KeyboardAutocorrection } from './KeyboardAutocorrection';
import { KeyboardSpacebar } from './KeyboardSpacebar';
import styles from './Keyboard.module.css';

export const keyboardVariants = ['upper-case', 'lower-case', 'numbers', 'numeric', 'emoji'] as const;

export type KeyboardVariant = (typeof keyboardVariants)[number];

/** The three layouts built on the letter grid: suggestions, four rows of keys, the emoji and dictation row. */
type KeyboardLettersVariant = Exclude<KeyboardVariant, 'numeric' | 'emoji'>;

export interface KeyboardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * Which keyboard to draw (Figma "Type"). `upper-case` and `lower-case` are
   * the letters with shift engaged and at rest; `numbers` is the digits and
   * punctuation reached from "123"; `numeric` is the number pad, a digit over
   * its letters; `emoji` is the emoji grid with its search field and categories.
   */
  variant?: KeyboardVariant;
  /**
   * The bar at the bottom edge that stands for the home gesture (Figma
   * "Home_indicator"). Switch it off when the device frame around the keyboard
   * draws its own.
   */
  homeIndicator?: boolean;
  /**
   * The words in the row above the keys (Figma "Keyboard_autocorrection"), in
   * reading order. Defaults to the three Figma writes: "The", "Are", "I’m" on
   * `upper-case` and "the", "are", "I’m" on `lower-case` and `numbers`. The
   * other keyboards have no such row.
   */
  suggestions?: readonly ReactNode[];
  /**
   * Label of a 44px key after the space bar, e.g. `"@"` (Figma "second_key" of
   * the space bar). The letter and number keyboards only.
   */
  secondKey?: ReactNode;
  /**
   * Label of a second 44px key after the space bar, e.g. `"."` (Figma
   * "third_key" of the space bar). The letter and number keyboards only.
   */
  thirdKey?: ReactNode;
  /** Text of the search field of the `emoji` keyboard. Defaults to "Search Emoji", as in Figma. */
  searchPlaceholder?: ReactNode;
  /**
   * Accessible name, e.g. `"On-screen keyboard"`. With it the keyboard is
   * exposed as one image; without it the keyboard is decorative and hidden from
   * assistive tech. It is a picture either way: no key can be pressed.
   */
  label?: string;
}

const variantClass: Record<KeyboardVariant, string | undefined> = {
  'upper-case': styles.upperCase,
  'lower-case': styles.lowerCase,
  numbers: styles.numbers,
  numeric: styles.numeric,
  emoji: styles.emoji,
};

const letterRows = [
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
  ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
] as const;

const lettersLayout: Record<
  KeyboardLettersVariant,
  { rows: readonly (readonly string[])[]; switchLabel: string; suggestions: readonly string[] }
> = {
  'upper-case': { rows: letterRows, switchLabel: '123', suggestions: ['The', 'Are', 'I’m'] },
  'lower-case': {
    rows: letterRows.map((row) => row.map((letter) => letter.toLowerCase())),
    switchLabel: '123',
    suggestions: ['the', 'are', 'I’m'],
  },
  numbers: {
    rows: [
      ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
      ['-', '/', ':', ';', '(', ')', '$', '&', '@', '“'],
      ['.', ',', '?', '!', '‘'],
    ],
    switchLabel: 'ABC',
    suggestions: ['the', 'are', 'I’m'],
  },
};

/** A no-break space: Figma gives "1" and "0" a blank caption, which keeps the digit level with its neighbours. */
const blank = '\u00a0';

const numericRows = [
  [
    { digit: '1', letters: blank },
    { digit: '2', letters: 'ABC' },
    { digit: '3', letters: 'DEF' },
  ],
  [
    { digit: '4', letters: 'GHI' },
    { digit: '5', letters: 'JKL' },
    { digit: '6', letters: 'MNO' },
  ],
  [
    { digit: '7', letters: 'PQRS' },
    { digit: '8', letters: 'TUV' },
    { digit: '9', letters: 'WXYZ' },
  ],
] as const;

/**
 * The emoji Figma lays out, row by row. Each row is wider than the keyboard,
 * as if the grid went on scrolling: the frame clips what does not fit.
 */
const emojiRows = [
  ['😃', '😂', '😎', '😍', '🤩', '🤔', '😱', '🥳'],
  ['😍', '🧐', '🥶', '😢', '🥹', '😡', '😜', '🤨'],
  ['😊', '😋', '🤓', '😞', '😶‍🌫️', '👽', '🤢', '🤯', '😱'],
  ['🎉', '🤥', '💩', '👻', '🤮', '🎁', '🫠', '😏', '🎶'],
] as const;

function LettersBody({
  variant,
  suggestions,
  secondKey,
  thirdKey,
}: {
  variant: KeyboardLettersVariant;
  suggestions: readonly ReactNode[] | undefined;
  secondKey: ReactNode;
  thirdKey: ReactNode;
}) {
  // Untyped callers may pass a variant that does not exist: fall back to the default drawing.
  const layout = lettersLayout[variant] ?? lettersLayout['upper-case'];
  const [first = [], second = [], third = []] = layout.rows;
  const isNumbers = variant === 'numbers';
  return (
    <>
      <KeyboardAutocorrection suggestions={suggestions ?? layout.suggestions} />
      <div className={styles.keys}>
        <div className={styles.row}>
          {first.map((key) => (
            <KeyboardKey key={key}>{key}</KeyboardKey>
          ))}
        </div>
        <div className={styles.row}>
          {second.map((key) => (
            <KeyboardKey key={key}>{key}</KeyboardKey>
          ))}
        </div>
        <div className={clsx(styles.row, styles.rowSpread)}>
          {isNumbers ? (
            <KeyboardKey variant="small" className={styles.square} data-key="symbols">
              +=
            </KeyboardKey>
          ) : (
            <KeyboardKey className={styles.square} data-key="shift">
              {variant === 'upper-case' ? keyboardGlyphs.shiftFilled : keyboardGlyphs.shift}
            </KeyboardKey>
          )}
          <div className={clsx(styles.row, styles.rowInner)}>
            {third.map((key) => (
              <KeyboardKey key={key} className={isNumbers ? styles.grow : undefined}>
                {key}
              </KeyboardKey>
            ))}
          </div>
          <KeyboardKey className={styles.square} data-key="delete">
            {keyboardGlyphs.delete}
          </KeyboardKey>
        </div>
        <div className={styles.row}>
          <KeyboardKey variant="small" data-key="switch">
            {layout.switchLabel}
          </KeyboardKey>
          <KeyboardSpacebar secondKey={secondKey} thirdKey={thirdKey} />
          <KeyboardKey variant="small" data-key="return">
            {keyboardGlyphs.return}
          </KeyboardKey>
        </div>
      </div>
      <div className={styles.bottom}>
        <span className={styles.bottomGlyph}>
          <KeyboardKey variant="key-emoji" />
        </span>
        <span className={styles.bottomGlyph} data-glyph="mic">
          {keyboardGlyphs.mic}
        </span>
      </div>
    </>
  );
}

function NumericBody() {
  return (
    <div className={styles.keys}>
      {numericRows.map((row, index) => (
        <div key={index} className={styles.row}>
          {row.map(({ digit, letters }) => (
            <KeyboardKey key={digit} variant="numeric-abc" className={styles.grow} secondaryText={letters}>
              {digit}
            </KeyboardKey>
          ))}
        </div>
      ))}
      <div className={styles.row}>
        <KeyboardKey variant="symbols" className={styles.grow} data-key="symbols" />
        <KeyboardKey variant="numeric-abc" className={styles.grow} secondaryText={blank}>
          0
        </KeyboardKey>
        <KeyboardKey variant="numeric-abc" className={clsx(styles.grow, styles.flat)} data-key="delete">
          {keyboardGlyphs.deleteLeft}
        </KeyboardKey>
      </div>
    </div>
  );
}

function EmojiBody({ searchPlaceholder }: { searchPlaceholder: ReactNode }) {
  return (
    <>
      <div className={styles.search}>
        <span className={styles.searchGlyph}>{keyboardGlyphs.search}</span>
        <span className={styles.searchText}>{searchPlaceholder}</span>
      </div>
      <div className={styles.emojis}>
        {emojiRows.map((row, index) => (
          <div key={index} className={styles.emojiRow}>
            {row.map((emoji, cell) => (
              <KeyboardKey key={cell} variant="emoji">
                {emoji}
              </KeyboardKey>
            ))}
          </div>
        ))}
        <div className={styles.categories}>
          {keyboardEmojiCategories.map((category) => (
            <span
              key={category.name}
              className={clsx(styles.category, category.active && styles.categoryActive)}
              data-category={category.name}
            >
              {category.glyph}
            </span>
          ))}
        </div>
      </div>
      <div className={styles.bottom}>
        <span className={clsx(styles.bottomGlyph, styles.abc)} data-glyph="abc">
          {keyboardGlyphs.abc}
        </span>
        <span className={styles.bottomGlyph} data-glyph="mic">
          {keyboardGlyphs.mic}
        </span>
      </div>
    </>
  );
}

/**
 * The mobile on-screen keyboard, for device mock-ups: letters, numbers, the
 * number pad and the emoji grid. It is a picture of the system keyboard: Figma
 * draws no pressed state and nothing in it can be pressed or focused.
 */
export const Keyboard = forwardRef<HTMLDivElement, KeyboardProps>(function Keyboard(
  {
    variant = 'upper-case',
    homeIndicator = true,
    suggestions,
    secondKey,
    thirdKey,
    searchPlaceholder = 'Search Emoji',
    label,
    className,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={clsx(styles.root, variantClass[variant], className)}
      data-variant={variant}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    >
      <div className={styles.stage}>
        <div className={styles.body}>
          {variant === 'numeric' ? (
            <NumericBody />
          ) : variant === 'emoji' ? (
            <EmojiBody searchPlaceholder={searchPlaceholder} />
          ) : (
            <LettersBody
              variant={variant}
              suggestions={suggestions}
              secondKey={secondKey}
              thirdKey={thirdKey}
            />
          )}
        </div>
        {homeIndicator ? <span className={styles.homeIndicator} data-part="home-indicator" /> : null}
      </div>
    </div>
  );
});
