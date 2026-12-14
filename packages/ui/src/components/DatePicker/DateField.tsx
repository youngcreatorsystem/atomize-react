import { useState, type KeyboardEvent, type ReactNode } from 'react';
import { Input } from '../Input';
import { formatDateField, parseDateField, type DateFieldPart } from './dates';

interface DateFieldProps {
  /** The day the field shows; `null` leaves it empty. */
  value: Date | null;
  /** Order of day, month and year in the locale. */
  order: readonly DateFieldPart[];
  /** Accessible name: the field has no visible label. */
  label: string;
  placeholder: string;
  rightIcon?: ReactNode;
  className?: string;
  /**
   * Called when the user leaves the field or presses Enter after editing it:
   * with the typed day, or `null` when the field was emptied. Text that is not
   * a date is dropped without a call.
   */
  onCommit: (date: Date | null) => void;
}

/**
 * Private part of DatePicker — the Figma "Input_field" of the footer: the
 * library `Input` on the dark surface, showing a day as "07 / 09 / 2025" and
 * accepting a typed one.
 */
export function DateField({
  value,
  order,
  label,
  placeholder,
  rightIcon,
  className,
  onCommit,
}: DateFieldProps) {
  // The text being typed; `null` while the field simply mirrors the value.
  const [text, setText] = useState<string | null>(null);

  const commit = () => {
    if (text === null) return;
    setText(null);
    if (text.trim() === '') {
      if (value) onCommit(null);
      return;
    }
    const parsed = parseDateField(text, order);
    if (parsed) onCommit(parsed);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key !== 'Enter') return;
    // Enter confirms the typed date; it must not submit a surrounding form.
    event.preventDefault();
    commit();
  };

  return (
    <Input
      size="md"
      surface="dark"
      className={className}
      aria-label={label}
      placeholder={placeholder}
      autoComplete="off"
      rightIcon={rightIcon}
      value={text ?? (value ? formatDateField(value, order) : '')}
      onValueChange={setText}
      onBlur={commit}
      onKeyDown={handleKeyDown}
    />
  );
}
