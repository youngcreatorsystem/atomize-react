import { forwardRef, useContext, type ChangeEvent, type InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import { RadioGroupContext } from './RadioGroupContext';
import styles from './Radio.module.css';

export const radioSizes = ['sm', 'md'] as const;

export type RadioSize = (typeof radioSizes)[number];

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type' | 'children' | 'value'
> {
  /** Diameter of the circle. Inside a `RadioGroup` it defaults to the group's size. */
  size?: RadioSize;
  /**
   * What the radio stands for. Inside a `RadioGroup` it is required: the radio
   * is selected while the group's value equals it. In a form it is the value
   * submitted under the group's `name`.
   */
  value?: string;
  /** Controlled state of a radio used on its own. A `RadioGroup` sets it for you. */
  checked?: boolean;
  /** Initial state of a radio used on its own. A `RadioGroup` sets it for you. */
  defaultChecked?: boolean;
  /** Prevents interaction. A disabled `RadioGroup` disables every radio in it. */
  disabled?: boolean;
  /** Classes for the visible circle. Every other attribute goes to the `<input>`. */
  className?: string;
}

/**
 * One option of a set where only one can be selected. Put the options in a
 * `RadioGroup`, which owns the value, the `name` and the keyboard behaviour.
 * It has no label of its own: name it with a `<label>`, `aria-label` or
 * `aria-labelledby`.
 *
 * The `ref` and every native attribute (`id`, `aria-*`…) go to the
 * `<input type="radio">`; `className` and `style` go to the element that draws
 * the circle.
 */
/*
 * Why a native input and not Radix `RadioGroup`: radios that share a `name`
 * already are the ARIA radio group pattern in every browser: one tab stop,
 * arrow keys move and select, disabled options are skipped. A real
 * `<input type="radio">` also submits, resets and validates `required` without
 * a hidden mirror input, can be registered by form libraries and works inside a
 * `<label>` before hydration. `:checked`, `:disabled` and `:focus-visible`
 * drive the Figma look, so there is no React state to keep in sync.
 */
export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  { size, value, checked, defaultChecked, disabled, name, required, onChange, className, style, ...rest },
  ref,
) {
  const group = useContext(RadioGroupContext);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    if (event.currentTarget.checked) group?.onValueChange?.(event.currentTarget.value);
  };

  // Inside a group the group decides: a controlled group sets `checked`, an
  // uncontrolled one only the initial state, which the browser then owns.
  const state = group
    ? group.value !== undefined
      ? { checked: value !== undefined && group.value === value }
      : { defaultChecked: value !== undefined && group.defaultValue === value }
    : { checked, defaultChecked };

  return (
    <span className={clsx(styles.root, styles[size ?? group?.size ?? 'md'], className)} style={style}>
      <input
        ref={ref}
        type="radio"
        className={styles.input}
        name={group ? group.name : name}
        value={value}
        required={group ? group.required : required}
        disabled={group?.disabled || disabled}
        onChange={handleChange}
        {...state}
        {...rest}
      />
      <span className={styles.box} aria-hidden="true">
        <span className={styles.dot} />
      </span>
    </span>
  );
});
