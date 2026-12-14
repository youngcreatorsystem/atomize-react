import {
  cloneElement,
  forwardRef,
  isValidElement,
  useId,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactElement,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import { Button, type ButtonProps } from '../Button';
import { useFieldBox } from '../Input/useFieldBox';
import styles from './FloatingInput.module.css';

export const floatingInputSizes = ['md', 'lg'] as const;
export const floatingInputSurfaces = ['default', 'dark'] as const;

export type FloatingInputSize = (typeof floatingInputSizes)[number];
export type FloatingInputSurface = (typeof floatingInputSurfaces)[number];

export interface FloatingInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  /**
   * The name of the field, shown inside the box: it rests in place of the
   * value and floats above it when the field has focus or a value. It is a
   * real `<label>` tied to the input.
   */
  label: ReactNode;
  /** Quieter text shown after the label, e.g. "(optional)". Part of the label's accessible name. */
  labelSupportText?: ReactNode;
  /** Height, icon size and type scale. */
  size?: FloatingInputSize;
  /**
   * The surface the field sits on. `dark` is the fill Figma draws for a field
   * placed on a darker surface (the "*_dark" states), e.g. inside a card or a panel.
   */
  surface?: FloatingInputSurface;
  /**
   * Marks the value as invalid: sets `aria-invalid` and paints the danger
   * state. Say what is wrong in a `HintLabel` linked with `aria-describedby`.
   */
  invalid?: boolean;
  /** Icon before the text. Sized by the input; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** Icon after the text. Sized by the input; pass an `Icon*` component. */
  rightIcon?: ReactNode;
  /** URL of a round image shown before the text (avatar, token logo…). Decorative. */
  imageSrc?: string;
  /** Quieter text shown after the value, e.g. a unit or a currency. Not part of the value. */
  secondaryText?: ReactNode;
  /**
   * Action inside the box, at the end (Figma "default_with_button"). Pass a
   * `Button`: it becomes `tertiary`, as tall as the field allows and fully
   * rounded, unless it sets `variant` or `size` itself. Disable it yourself
   * when the field is disabled.
   */
  button?: ReactNode;
  /** Called with the new value on every change. `onChange` still receives the native event. */
  onValueChange?: (value: string) => void;
  /** The native `size` attribute: the width of the control in characters. */
  htmlSize?: number;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/** Gives a `Button` in the `button` slot the look Figma draws, unless it chose its own. */
function fitButton(node: ReactNode, size: FloatingInputSize): ReactNode {
  if (!isValidElement(node) || node.type !== Button) return node;
  const button = node as ReactElement<ButtonProps>;
  return cloneElement(button, {
    variant: button.props.variant ?? 'tertiary',
    size: button.props.size ?? size,
  } as Partial<ButtonProps>);
}

/**
 * A single-line text field with its label inside the box: the label rests in
 * place of the value and floats above it on focus or when filled. Two sizes,
 * two surfaces, with optional icons, image, secondary text and an inner button.
 * The ref and every native attribute go to the `<input>`; `className` goes to the box.
 */
export const FloatingInput = forwardRef<HTMLInputElement, FloatingInputProps>(function FloatingInput(
  {
    label,
    labelSupportText,
    size = 'md',
    surface = 'default',
    invalid = false,
    leftIcon,
    rightIcon,
    imageSrc,
    secondaryText,
    button,
    onValueChange,
    htmlSize,
    className,
    id,
    type,
    placeholder,
    onChange,
    ...rest
  },
  ref,
) {
  const { setControlRef, handleBoxMouseDown } = useFieldBox(ref);
  const generatedId = useId();
  const controlId = id ?? generatedId;
  const hasLeft = Boolean(imageSrc) || isFilled(leftIcon);
  const hasSecondary = isFilled(secondaryText);
  const hasButton = isFilled(button);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onValueChange?.(event.currentTarget.value);
  };

  return (
    // The box only forwards presses to the control, which is the real, focusable field.
    // eslint-disable-next-line jsx-a11y/no-static-element-interactions
    <div
      className={clsx(
        styles.root,
        styles[size],
        surface === 'dark' && styles.dark,
        hasButton && styles.withButton,
        className,
      )}
      onMouseDown={handleBoxMouseDown}
    >
      {hasLeft ? (
        <span className={styles.left}>
          {imageSrc ? <img className={styles.image} src={imageSrc} alt="" /> : null}
          {leftIcon}
        </span>
      ) : null}
      <span className={styles.text}>
        <label className={styles.label} htmlFor={controlId}>
          <span className={styles.labelText}>{label}</span>
          {isFilled(labelSupportText) ? (
            <>
              {/* Collapsed by the flex layout; keeps the two texts apart in the accessible name. */}{' '}
              <span className={styles.labelSupport}>{labelSupportText}</span>
            </>
          ) : null}
        </label>
        <span className={clsx(styles.wrap, hasSecondary && styles.withSecondary)}>
          <input
            ref={setControlRef}
            id={controlId}
            type={type ?? 'text'}
            size={htmlSize}
            // A placeholder is always present (a space when none is given) so that
            // `:placeholder-shown` tells an empty field from a filled one in CSS.
            // It is only visible once the label has floated out of its way.
            placeholder={placeholder || ' '}
            aria-invalid={invalid || undefined}
            className={styles.control}
            onChange={handleChange}
            {...rest}
          />
          {hasSecondary ? <span className={styles.secondaryText}>{secondaryText}</span> : null}
        </span>
      </span>
      {isFilled(rightIcon) ? <span className={styles.right}>{rightIcon}</span> : null}
      {hasButton ? <span className={styles.button}>{fitButton(button, size)}</span> : null}
    </div>
  );
});
