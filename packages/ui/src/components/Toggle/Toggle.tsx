import { forwardRef, type ChangeEvent, type InputHTMLAttributes } from 'react';
import clsx from 'clsx';
import styles from './Toggle.module.css';

export const toggleSizes = ['sm', 'md', 'lg', 'mobile'] as const;

export type ToggleSize = (typeof toggleSizes)[number];

export interface ToggleProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type' | 'role' | 'children'
> {
  /** Width and height of the switch. `mobile` is the larger one Figma draws for touch screens. */
  size?: ToggleSize;
  /** Controlled state: `true` is on. Pair it with `onCheckedChange`. */
  checked?: boolean;
  /** Initial state when uncontrolled. A form reset goes back to it. */
  defaultChecked?: boolean;
  /** Called with the new state when the user flips the switch. */
  onCheckedChange?: (checked: boolean) => void;
  /** Prevents interaction and leaves the value out of the submitted form. */
  disabled?: boolean;
  /** Classes for the visible switch. Every other attribute goes to the `<input>`. */
  className?: string;
}

/** Figma "Toggle" check mark, drawn on a 9×7 grid. Stretched by CSS to the size of each variant. */
const CHECK_PATH =
  'M8.738 1.608L3.883 6.724C3.715 6.901 3.487 7 3.25 7C3.012 7 2.785 6.901 2.618 6.724L0.261 4.238C-0.087 3.869 -0.087 3.273 0.262 2.905C0.613 2.538 1.178 2.539 1.527 2.906L3.251 4.725L7.473 0.276C7.822 -0.092 8.389 -0.092 8.738 0.276C9.087 0.644 9.087 1.24 8.738 1.608Z';

/**
 * A switch for a setting that is on or off and applies at once. It has no label
 * of its own: name it with a `<label>`, `aria-label` or `aria-labelledby`.
 *
 * The `ref` and every native attribute (`id`, `name`, `value`, `required`,
 * `aria-*`…) go to the `<input type="checkbox" role="switch">`; `className` and
 * `style` go to the element that draws the switch.
 */
/*
 * Why a native input and not Radix `Switch`: HTML has no switch element, so the
 * role is ARIA either way, but `role="switch"` on a real checkbox keeps
 * everything else native. The browser submits name/value, resets to
 * `defaultChecked`, validates `required` and focuses the control the user sees
 * (Radix mirrors a `<button>` into a hidden input for all of that), a wrapping
 * `<label>` just works, form libraries can `register` it, and it is operable
 * before hydration. `:checked`, `:disabled` and `:focus-visible` drive the
 * Figma look, so there is no React state to keep in sync.
 */
export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle(
  { size = 'md', onChange, onCheckedChange, className, style, ...rest },
  ref,
) {
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    onCheckedChange?.(event.currentTarget.checked);
  };

  return (
    <span className={clsx(styles.root, styles[size], className)} style={style}>
      <input
        ref={ref}
        type="checkbox"
        role="switch"
        className={styles.input}
        onChange={handleChange}
        {...rest}
      />
      <span className={styles.base} aria-hidden="true">
        <span className={styles.track}>
          <span className={styles.thumb}>
            <svg className={styles.check} viewBox="0 0 9 7" preserveAspectRatio="none" focusable="false">
              <path d={CHECK_PATH} />
            </svg>
            <span className={styles.dash} />
          </span>
        </span>
      </span>
    </span>
  );
});
