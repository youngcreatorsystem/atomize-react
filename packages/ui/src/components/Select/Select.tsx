import {
  forwardRef,
  useId,
  type ButtonHTMLAttributes,
  type ComponentPropsWithoutRef,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Select as SelectPrimitive } from 'radix-ui';
import clsx from 'clsx';
import { IconChevronDown } from '../../icons';
import { HintLabel, type HintLabelSize } from '../HintLabel';
import { inputSizes, type InputSize } from '../Input';
import fieldStyles from '../Input/field.module.css';
import inputStyles from '../Input/Input.module.css';
import { InputLabel, type InputLabelSize } from '../InputLabel';
import menuStyles from '../Menu/Menu.module.css';
import { usePortalTheme } from '../../theme/usePortalTheme';
import { Scroller } from '../Scroller';
import styles from './Select.module.css';
import { SelectItem } from './SelectItem';

export const selectSizes = inputSizes;
export const selectVariants = ['default', 'dark', 'focus', 'primary-light'] as const;
export const selectSides = ['top', 'right', 'bottom', 'left'] as const;
export const selectAligns = ['start', 'center', 'end'] as const;

export type SelectSize = InputSize;
export type SelectVariant = (typeof selectVariants)[number];
export type SelectSide = (typeof selectSides)[number];
export type SelectAlign = (typeof selectAligns)[number];

type RadixContentProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Content>;

export interface SelectProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'children' | 'value' | 'defaultValue' | 'type' | 'role' | 'dir'
> {
  /** The options: `Select.Item` elements. */
  children?: ReactNode;
  /** The selected value, when controlled. Pair it with `onValueChange`. */
  value?: string;
  /** The value selected at first, when uncontrolled. */
  defaultValue?: string;
  /** Called with the value of the option the user picks. */
  onValueChange?: (value: string) => void;
  /** Whether the list is open, when controlled. Pair it with `onOpenChange`. */
  open?: boolean;
  /** Whether the list starts open, when uncontrolled. */
  defaultOpen?: boolean;
  /** Called when the list opens or closes. */
  onOpenChange?: (open: boolean) => void;
  /** Text shown while no option is selected (Figma "Select option"). */
  placeholder?: ReactNode;
  /** Name the value is submitted under in a native form. */
  name?: string;
  /** `id` of the form the select belongs to, when it is not inside it. */
  form?: string;
  /** Makes a value mandatory when the form is submitted. */
  required?: boolean;
  /** Hint for the browser's autofill, as on a native `<select>`. */
  autoComplete?: string;
  /** Prevents interaction and paints the disabled state, label and hint included. */
  disabled?: boolean;
  /**
   * Marks the value as invalid: sets `aria-invalid` and paints the danger
   * state. Passing an `error` does it too, and says what is wrong.
   */
  invalid?: boolean;
  /** Height, paddings, radius, icon size and type scale of the trigger: the sizes of `Input`. */
  size?: SelectSize;
  /**
   * Look of the trigger at rest (Figma "State"): `default`; `dark`
   * ("default_dark") on a darker surface; `focus`, the quieter look Figma uses
   * in the pagination and in the browser window; `primary-light`
   * ("primary_light"), tinted with the primary colour.
   */
  variant?: SelectVariant;
  /** Stretches the select to the width of its container. By default it is as wide as its content. */
  fullWidth?: boolean;
  /** Icon before the value. Sized by the select; pass an `Icon*` component. */
  leftIcon?: ReactNode;
  /** URL of a round image shown before the value (token logo, avatar…). Decorative. */
  imageSrc?: string;
  /** Quieter text shown after the value, e.g. a unit. Not part of the value. */
  secondaryText?: ReactNode;
  /** Icon after the value. Defaults to a chevron; pass `null` to remove it. Decorative. */
  rightIcon?: ReactNode;
  /**
   * The name of the select, shown above it in a native `<label>` tied to the
   * trigger. Without one, name the select with `aria-label` or `aria-labelledby`.
   */
  label?: ReactNode;
  /** Quieter text after the label, e.g. "(optional)". Part of the accessible name. */
  labelSupportText?: ReactNode;
  /** Icon after the label text. Sized by the label; pass an `Icon*` component. */
  labelIcon?: ReactNode;
  /** Type scale of the label: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md`. */
  labelSize?: InputLabelSize;
  /** Helper text under the select. It is read with the select, as its description. */
  hint?: ReactNode;
  /** Quieter text after the hint or the error. */
  hintSupportText?: ReactNode;
  /** Icon before the hint or the error. Sized by the hint; pass an `Icon*` component. */
  hintIcon?: ReactNode;
  /** Type scale of the hint: `sm` Caption 2, `md` Para, `lg` Body 2. Figma draws `md`. */
  hintSize?: HintLabelSize;
  /**
   * What is wrong with the value. It takes the place of the hint, paints the
   * select in the danger state, marks it invalid and is announced by screen
   * readers when it appears.
   */
  error?: ReactNode;
  /** Side of the trigger the list opens on. It flips when there is no room. */
  side?: SelectSide;
  /** Distance between the trigger and the list, in pixels. */
  sideOffset?: number;
  /** How the list lines up with the trigger along that side. */
  align?: SelectAlign;
  /** Shift from the `start` or `end` alignment, in pixels. */
  alignOffset?: number;
  /** Flips the side and shifts the list to keep it inside the viewport. */
  avoidCollisions?: boolean;
  /** Distance to keep from the edges of the viewport when avoiding collisions, in pixels. */
  collisionPadding?: RadixContentProps['collisionPadding'];
  /** Element the list is portalled into. Defaults to `document.body`. */
  container?: Element | DocumentFragment | null;
  /** Reading direction, for the placement and the keyboard. Inherited from Radix's `Direction.Provider` when not set. */
  dir?: 'ltr' | 'rtl';
  /** Classes for the select (the column of label, trigger and hint). Every other attribute goes to the trigger. */
  className?: string;
  /** Inline styles for the select. */
  style?: CSSProperties;
}

const variantClass: Record<SelectVariant, string | undefined> = {
  default: undefined,
  dark: styles.dark,
  focus: styles.focus,
  'primary-light': styles.primaryLight,
};

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

const joinIds = (...ids: (string | undefined)[]) => ids.filter(Boolean).join(' ') || undefined;

const SelectRoot = forwardRef<HTMLButtonElement, SelectProps>(function Select(
  {
    children,
    value,
    defaultValue,
    onValueChange,
    open,
    defaultOpen,
    onOpenChange,
    placeholder,
    name,
    form,
    required,
    autoComplete,
    disabled = false,
    invalid = false,
    size = 'md',
    variant = 'default',
    fullWidth = false,
    leftIcon,
    imageSrc,
    secondaryText,
    rightIcon = <IconChevronDown />,
    label,
    labelSupportText,
    labelIcon,
    labelSize = 'md',
    hint,
    hintSupportText,
    hintIcon,
    hintSize = 'md',
    error,
    side,
    sideOffset,
    align,
    alignOffset,
    avoidCollisions,
    collisionPadding,
    container,
    dir,
    className,
    style,
    id,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    'aria-describedby': ariaDescribedby,
    'aria-errormessage': ariaErrormessage,
    ...rest
  },
  ref,
) {
  const theme = usePortalTheme();
  const uid = useId();
  const triggerId = id ?? `${uid}-trigger`;
  const hasLabel = isFilled(label);
  const labelId = hasLabel ? `${uid}-label` : undefined;
  const hasError = isFilled(error);
  const hasMessage = hasError || isFilled(hint) || isFilled(hintSupportText);
  // Hint and error get different ids, so the error is a new element when it
  // replaces the hint and its `role="alert"` is announced.
  const messageId = hasMessage ? `${uid}-${hasError ? 'error' : 'hint'}` : undefined;
  const hasLeft = Boolean(imageSrc) || isFilled(leftIcon);

  // The list carries the name of the select: the caller's, else the label, else whatever names the trigger.
  const listName = ariaLabelledby
    ? { 'aria-labelledby': ariaLabelledby }
    : ariaLabel
      ? { 'aria-label': ariaLabel }
      : { 'aria-labelledby': labelId ?? triggerId };

  return (
    <SelectPrimitive.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      name={name}
      form={form}
      required={required}
      autoComplete={autoComplete}
      disabled={disabled}
      dir={dir}
    >
      <div className={clsx(styles.root, fullWidth && styles.fullWidth, className)} style={style}>
        {hasLabel ? (
          <InputLabel
            id={labelId}
            htmlFor={triggerId}
            size={labelSize}
            supportText={labelSupportText}
            icon={labelIcon}
            disabled={disabled}
          >
            {label}
          </InputLabel>
        ) : null}
        <SelectPrimitive.Trigger
          ref={ref}
          id={triggerId}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-invalid={invalid || hasError || undefined}
          aria-describedby={joinIds(ariaDescribedby, messageId)}
          aria-errormessage={hasError ? messageId : ariaErrormessage}
          className={clsx(
            fieldStyles.box,
            fieldStyles[size],
            inputStyles.root,
            inputStyles[size],
            styles.trigger,
            variantClass[variant],
          )}
          {...rest}
        >
          {hasLeft ? (
            <span className={inputStyles.left}>
              {imageSrc ? <img className={inputStyles.image} src={imageSrc} alt="" /> : null}
              {leftIcon}
            </span>
          ) : null}
          <span className={clsx(inputStyles.text, styles.text)}>
            {/* Radix does not let its value element be styled: the wrapper truncates it. */}
            <span className={styles.value}>
              <SelectPrimitive.Value placeholder={placeholder} />
            </span>
            {isFilled(secondaryText) ? (
              <>
                {/* Collapsed by the flex layout; keeps the two texts apart when read out. */}{' '}
                <span className={inputStyles.secondaryText}>{secondaryText}</span>
              </>
            ) : null}
          </span>
          {isFilled(rightIcon) ? (
            <SelectPrimitive.Icon className={inputStyles.right}>{rightIcon}</SelectPrimitive.Icon>
          ) : null}
        </SelectPrimitive.Trigger>
        {messageId ? (
          <HintLabel
            // The key follows the id: the error mounts as a new alert.
            key={messageId}
            id={messageId}
            size={hintSize}
            tone={hasError ? 'danger' : 'default'}
            supportText={hintSupportText}
            icon={hintIcon}
            disabled={disabled}
          >
            {hasError ? error : hint}
          </HintLabel>
        ) : null}
      </div>
      <SelectPrimitive.Portal container={container}>
        <SelectPrimitive.Content
          {...theme}
          {...listName}
          // Below the trigger, like a menu, rather than laid over it: the list keeps the Menu surface and its scroller.
          position="popper"
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          avoidCollisions={avoidCollisions}
          collisionPadding={collisionPadding}
          className={clsx(menuStyles.surface, styles.content)}
        >
          {/* The options are focusable themselves and reach every part of the list. */}
          <Scroller className={menuStyles.scroller} focusable={false}>
            <SelectPrimitive.Viewport
              className={menuStyles.list}
              // The scroller scrolls, not the viewport Radix would otherwise scroll with hidden scrollbars.
              style={{ overflowX: 'visible', overflowY: 'visible' }}
            >
              {children}
            </SelectPrimitive.Viewport>
          </Scroller>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
});
SelectRoot.displayName = 'Select';

/**
 * A field that picks one option from a list, with `Select.Item` options.
 * Radix Select gives it the keyboard, typeahead, focus management and a
 * hidden native `<select>` for forms; the trigger is the kit's input box and
 * the options are `ListItem`s on the `Menu` surface.
 *
 * The `ref` and every other attribute (`id`, `aria-*`, `onFocus`…) go to the
 * trigger, a `<button role="combobox">`; `className` and `style` go to the
 * column that holds label, trigger and hint.
 */
export const Select = Object.assign(SelectRoot, { Item: SelectItem });
