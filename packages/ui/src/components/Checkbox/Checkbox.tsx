import {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  type ChangeEvent,
  type ForwardedRef,
  type InputHTMLAttributes,
} from 'react';
import clsx from 'clsx';
import styles from './Checkbox.module.css';

export const checkboxSizes = ['sm', 'md', 'lg'] as const;

export type CheckboxSize = (typeof checkboxSizes)[number];

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type' | 'children'
> {
  /** Side of the box and of the mark inside it. */
  size?: CheckboxSize;
  /** Controlled state. Pair it with `onCheckedChange`. */
  checked?: boolean;
  /** Initial state when uncontrolled. A form reset goes back to it. */
  defaultChecked?: boolean;
  /**
   * Shows the mixed state (a dash), for a parent whose children are only partly
   * checked. It is exposed as `aria-checked="mixed"` and wins over `checked`
   * visually; the value submitted with a form is still `checked`. The prop is
   * the source of truth: switch it off yourself in `onCheckedChange`.
   */
  indeterminate?: boolean;
  /** Called with the new state when the user toggles the checkbox. */
  onCheckedChange?: (checked: boolean) => void;
  /** Prevents interaction and leaves the value out of the submitted form. */
  disabled?: boolean;
  /** Classes for the visible box. Every other attribute goes to the `<input>`. */
  className?: string;
}

/** Figma "Checkbox" check mark, drawn on a 9×7 grid. Stretched by CSS to the size of each variant. */
const CHECK_PATH =
  'M8.738 1.608L3.883 6.724C3.715 6.901 3.487 7 3.25 7C3.012 7 2.785 6.901 2.618 6.724L0.261 4.238C-0.087 3.869 -0.087 3.273 0.262 2.905C0.613 2.538 1.178 2.539 1.527 2.906L3.251 4.725L7.473 0.276C7.822 -0.092 8.389 -0.092 8.738 0.276C9.087 0.644 9.087 1.24 8.738 1.608Z';

// `indeterminate` exists only as a DOM property, so it is written after render;
// a layout effect keeps the first paint right. On the server there is no DOM.
const useIsomorphicLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/** Hands the node to a forwarded ref; returns the cleanup a React 19 callback ref may give back. */
function assignRef<T>(ref: ForwardedRef<T>, node: T | null): (() => void) | undefined {
  if (typeof ref === 'function') {
    const cleanup: unknown = ref(node);
    return typeof cleanup === 'function' ? (cleanup as () => void) : undefined;
  }
  if (ref) ref.current = node;
  return undefined;
}

/**
 * A box that is checked, unchecked or, for a parent of partly checked items,
 * indeterminate. It has no label of its own: name it with a `<label>`,
 * `aria-label` or `aria-labelledby`.
 *
 * The `ref` and every native attribute (`id`, `name`, `value`, `required`,
 * `aria-*`…) go to the `<input type="checkbox">`; `className` and `style` go to
 * the element that draws the box.
 */
/*
 * Why a native input and not Radix `Checkbox`: Radix renders a
 * `<button role="checkbox">` and mirrors it into a hidden input for forms.
 * A real `<input type="checkbox">` needs no mirror: the browser submits
 * name/value, resets to `defaultChecked`, validates `required` and puts focus
 * on the control the user sees (with Radix it lands on the hidden input), a
 * wrapping `<label>` just works, form libraries can `register` it, and it is
 * operable before hydration. Every state is a pseudo-class (`:checked`,
 * `:indeterminate`, `:disabled`, `:focus-visible`), so the Figma look needs no
 * React state. The input is transparent and covers the hit area; the box that
 * follows it is what Figma draws.
 */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { size = 'md', indeterminate = false, onChange, onCheckedChange, className, style, ...rest },
  ref,
) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const setInput = useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node;
      const cleanup = assignRef(ref, node);
      return cleanup
        ? () => {
            inputRef.current = null;
            cleanup();
          }
        : undefined;
    },
    [ref],
  );

  useIsomorphicLayoutEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    onChange?.(event);
    onCheckedChange?.(input.checked);
    // The browser clears `indeterminate` on activation; the prop decides.
    input.indeterminate = indeterminate;
  };

  return (
    <span className={clsx(styles.root, styles[size], className)} style={style}>
      <input ref={setInput} type="checkbox" className={styles.input} onChange={handleChange} {...rest} />
      <span className={styles.box} aria-hidden="true">
        <svg className={styles.check} viewBox="0 0 9 7" preserveAspectRatio="none" focusable="false">
          <path d={CHECK_PATH} />
        </svg>
        <span className={styles.dash} />
      </span>
    </span>
  );
});
