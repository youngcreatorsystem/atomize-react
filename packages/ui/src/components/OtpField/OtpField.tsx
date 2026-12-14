import {
  forwardRef,
  Fragment,
  useEffect,
  useRef,
  useState,
  type ClipboardEvent,
  type CSSProperties,
  type FocusEvent,
  type FormEvent,
  type HTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
} from 'react';
import clsx from 'clsx';
import {
  DigitInput,
  digitInputSizes,
  digitInputSurfaces,
  type DigitInputSize,
  type DigitInputSurface,
} from '../DigitInput';
import {
  FieldFrame,
  useFieldWiring,
  type FieldHintProps,
  type FieldLabelProps,
} from '../TextField/fieldFrame';
import styles from './OtpField.module.css';

export const otpFieldSizes = digitInputSizes;
export const otpFieldSurfaces = digitInputSurfaces;

export type OtpFieldSize = DigitInputSize;
export type OtpFieldSurface = DigitInputSurface;

export interface OtpFieldProps
  extends
    Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'defaultValue' | 'onChange'>,
    FieldLabelProps,
    FieldHintProps {
  /** Number of digits in the code, one cell each. */
  length?: number;
  /** Controlled value: the digits entered so far, as one string. Pair it with `onValueChange`. */
  value?: string;
  /** Initial value when uncontrolled. A form reset goes back to it. */
  defaultValue?: string;
  /** Called with the digits entered so far whenever they change. */
  onValueChange?: (value: string) => void;
  /** Called with the whole code when the last missing digit is entered, typed or pasted. */
  onComplete?: (value: string) => void;
  /** Height and type scale of the cells: `md` is 60px tall, `lg` 88px. The label follows. */
  size?: OtpFieldSize;
  /**
   * The surface the cells sit on. `dark` is the fill Figma draws for a cell
   * placed on a darker surface, e.g. inside a card or a panel.
   */
  surface?: OtpFieldSurface;
  /** Shows a dash in the middle of the code, splitting it in two groups. Decorative. */
  separator?: boolean;
  /** Marks the code as invalid and paints the cells in the danger state. An `error` does it for you. */
  invalid?: boolean;
  /** Prevents interaction and leaves the code out of the submitted form. */
  disabled?: boolean;
  /** Every digit must be entered before the form can be submitted. */
  required?: boolean;
  /** Name the code is submitted under, as one value, with a native form. */
  name?: string;
  /** `id` of the form the code belongs to, when the field is not inside it. */
  form?: string;
  /** Puts focus in the first empty cell when the field mounts. */
  autoFocus?: boolean;
  /**
   * `autocomplete` of the first cell. The default lets browsers and phones
   * offer the code received by SMS or e-mail.
   */
  autoComplete?: string;
  /**
   * Accessible name of each cell, from its position (starting at 1) and the
   * number of cells. Replace it to translate it.
   */
  cellLabel?: (index: number, length: number) => string;
  /** Classes for the field (the column of label, code and hint). Every other attribute goes to the group of cells. */
  className?: string;
  /** Inline styles for the field. */
  style?: CSSProperties;
}

/** Keeps the digits of a text, up to `length` of them. */
const digitsOf = (text: string, length = Infinity) => text.replace(/\D/g, '').slice(0, length);

const defaultCellLabel = (index: number, length: number) => `Digit ${index} of ${length}`;

/**
 * A one-time code or PIN: a row of `DigitInput` cells that behave as one
 * field, with a label above and a hint or an error below. The value is one
 * string of digits. Typing moves to the next cell, Backspace goes back, the
 * arrow keys move between cells, and a pasted or auto-filled code is spread
 * over the cells.
 *
 * The cells are a `role="group"` named by the label; the `ref` and every
 * native attribute go to that group, `className` and `style` to the field.
 */
/*
 * The value has no gaps: digits are always packed from the first cell. Typing
 * in a cell past the end adds to the end, removing a digit pulls the following
 * ones back, and focus is kept out of the cells past the first empty one. This
 * is what makes the code one string that a parent can control.
 */
export const OtpField = forwardRef<HTMLDivElement, OtpFieldProps>(function OtpField(
  {
    length = 6,
    value: valueProp,
    defaultValue,
    onValueChange,
    onComplete,
    size = 'md',
    surface = 'default',
    separator = true,
    invalid = false,
    disabled = false,
    required = false,
    name,
    form,
    autoFocus = false,
    autoComplete = 'one-time-code',
    cellLabel = defaultCellLabel,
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
    'aria-labelledby': ariaLabelledBy,
    'aria-describedby': ariaDescribedBy,
    ...rest
  },
  ref,
) {
  const count = Math.max(1, Math.floor(length));
  const controlled = valueProp !== undefined;
  const [uncontrolledValue, setUncontrolledValue] = useState(() => digitsOf(defaultValue ?? '', count));
  const value = digitsOf(controlled ? valueProp : uncontrolledValue, count);
  /** Where Tab enters the code, and the last cell focus may sit in: the first empty one. */
  const entry = Math.min(value.length, count - 1);

  const wiring = useFieldWiring({ hint, hintSupportText, error, describedBy: ariaDescribedBy });
  const hasLabel = label !== undefined && label !== null && label !== false && label !== '';

  const cells = useRef<(HTMLInputElement | null)[]>([]);
  /** True while this component moves focus itself, so the focus handler leaves it where it was put. */
  const movingFocus = useRef(false);
  const [focused, setFocused] = useState<number | null>(null);

  const focusCell = (index: number) => {
    const cell = cells.current[Math.max(0, Math.min(index, count - 1))];
    if (!cell) return;
    movingFocus.current = true;
    cell.focus();
    movingFocus.current = false;
    // Selected, so the next digit typed replaces the one in the cell.
    cell.select();
  };

  const commit = (next: string) => {
    if (next === value) return;
    if (!controlled) setUncontrolledValue(next);
    onValueChange?.(next);
    if (next.length === count) onComplete?.(next);
  };

  /** Writes digits from a cell on, over what is there; a whole code replaces everything. */
  const write = (index: number, digits: string) => {
    if (digits.length >= count) {
      commit(digits.slice(0, count));
      focusCell(count - 1);
      return;
    }
    const at = Math.min(index, value.length);
    commit((value.slice(0, at) + digits + value.slice(at + digits.length)).slice(0, count));
    focusCell(at + digits.length);
  };

  const removeAt = (index: number) => commit(value.slice(0, index) + value.slice(index + 1));

  // Typing, virtual keyboards and autofill all arrive here. `onInput` rather
  // than `onChange`: React skips the latter when the same digit is typed over
  // a selected one, and the field still has to move on.
  const handleInput = (index: number) => (event: FormEvent<HTMLInputElement>) => {
    const raw = event.currentTarget.value;
    const previous = value[index] ?? '';
    if (raw === '') {
      if (previous) removeAt(index);
      return;
    }
    let text = raw;
    // Typed next to the digit already in the cell instead of over it: drop the old one.
    if (previous && text.length > 1 && digitsOf(text).length < count) {
      if (text.startsWith(previous)) text = text.slice(1);
      else if (text.endsWith(previous)) text = text.slice(0, -1);
    }
    const digits = digitsOf(text);
    // Anything else is not committed, and React puts the cell back as it was.
    if (digits) write(index, digits);
  };

  const handleKeyDown = (index: number) => (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    switch (event.key) {
      case 'Backspace':
        event.preventDefault();
        if (value[index]) removeAt(index);
        else if (index > 0) {
          removeAt(index - 1);
          focusCell(index - 1);
        }
        break;
      case 'Delete':
        event.preventDefault();
        if (value[index]) removeAt(index);
        break;
      case 'ArrowLeft':
        event.preventDefault();
        focusCell(index - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        focusCell(Math.min(index + 1, entry));
        break;
      case 'Home':
        event.preventDefault();
        focusCell(0);
        break;
      case 'End':
        event.preventDefault();
        focusCell(entry);
        break;
    }
  };

  const handlePaste = (index: number) => (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const digits = digitsOf(event.clipboardData.getData('text'));
    if (digits) write(index, digits);
  };

  // A press on a cell past the first empty one goes to that one instead.
  const handleMouseDown = (index: number) => (event: MouseEvent<HTMLInputElement>) => {
    if (event.button !== 0 || index <= entry) return;
    event.preventDefault();
    focusCell(entry);
  };

  const handleFocus = (index: number) => (event: FocusEvent<HTMLInputElement>) => {
    // Focus that got past the first empty cell some other way (a script, a screen reader).
    if (!movingFocus.current && index > entry) {
      focusCell(entry);
      return;
    }
    setFocused(index);
    event.currentTarget.select();
  };

  // A native form reset goes back to the first value, like any other control.
  const initialValue = useRef(value);
  const resetValue = useRef(() => {});
  useEffect(() => {
    resetValue.current = () => {
      const initial = digitsOf(initialValue.current, count);
      if (initial === value) return;
      if (!controlled) setUncontrolledValue(initial);
      onValueChange?.(initial);
    };
  });
  useEffect(() => {
    const owner = cells.current[0]?.form;
    if (!owner) return undefined;
    const handleReset = () => resetValue.current();
    owner.addEventListener('reset', handleReset);
    return () => owner.removeEventListener('reset', handleReset);
  }, [form]);

  const hasError = invalid || wiring.hasError;
  /** The dash sits after this many cells: the middle, as Figma draws it for six. */
  const split = Math.ceil(count / 2);
  /** The one cell in the tab order: the focused one, or else where typing resumes. */
  const tabStop = Math.min(focused ?? entry, count - 1);

  return (
    <FieldFrame
      wiring={wiring}
      label={label}
      labelSupportText={labelSupportText}
      labelIcon={labelIcon}
      labelSize={labelSize ?? (size === 'lg' ? 'lg' : 'md')}
      hint={hint}
      hintSupportText={hintSupportText}
      hintIcon={hintIcon}
      hintSize={hintSize}
      error={error}
      disabled={disabled}
      className={clsx(styles[size], className)}
      style={style}
    >
      <div
        ref={ref}
        role="group"
        // A code reads left to right in every language.
        dir="ltr"
        aria-labelledby={ariaLabelledBy ?? (hasLabel ? wiring.labelId : undefined)}
        aria-describedby={wiring.describedBy}
        {...rest}
        className={styles.code}
      >
        {Array.from({ length: count }, (_, index) => (
          <Fragment key={index}>
            {separator && count > 1 && index === split ? (
              <span className={styles.separator} aria-hidden="true">
                -
              </span>
            ) : null}
            <DigitInput
              ref={(node) => {
                cells.current[index] = node;
              }}
              // The label's `htmlFor` points at the first cell: a press on it starts the code.
              id={index === 0 ? wiring.controlId : undefined}
              className={styles.cell}
              size={size}
              surface={surface}
              invalid={hasError}
              value={value[index] ?? ''}
              // Room for a whole code: autofill and some keyboards put it all in one cell.
              maxLength={count}
              autoComplete={index === 0 ? autoComplete : 'off'}
              // eslint-disable-next-line jsx-a11y/no-autofocus -- opt-in, asked for by the caller through `autoFocus`
              autoFocus={autoFocus && index === entry}
              tabIndex={index === tabStop ? 0 : -1}
              disabled={disabled}
              required={required}
              form={form}
              aria-label={cellLabel(index + 1, count)}
              aria-errormessage={wiring.errorMessage}
              onInput={handleInput(index)}
              onKeyDown={handleKeyDown(index)}
              onPaste={handlePaste(index)}
              onMouseDown={handleMouseDown(index)}
              onFocus={handleFocus(index)}
              onBlur={() => setFocused(null)}
            />
          </Fragment>
        ))}
        {name ? <input type="hidden" name={name} value={value} form={form} disabled={disabled} /> : null}
      </div>
    </FieldFrame>
  );
});
