import { useCallback, useRef, type ForwardedRef, type MouseEvent } from 'react';

/** Elements inside a field box that handle a press themselves. */
const INTERACTIVE = 'button, a[href], input, select, textarea, label, summary, [tabindex], [contenteditable]';

/** Hands a node to a forwarded ref, whether it is a callback or an object. */
function assignRef<T>(ref: ForwardedRef<T>, node: T | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) ref.current = node;
}

/**
 * Wiring shared by the field boxes (Input, Textarea, FloatingInput…): the box
 * is a plain element around a native control, and pressing anywhere on it —
 * padding, icons, secondary text — puts focus in the control, as if the whole
 * box were the field. Presses on interactive content (the control itself, a
 * button or a link in a slot) are left alone.
 *
 * Returns the ref to give to the control (it also feeds the forwarded ref) and
 * the `onMouseDown` handler for the box.
 */
export function useFieldBox<T extends HTMLInputElement | HTMLTextAreaElement>(forwardedRef: ForwardedRef<T>) {
  const controlRef = useRef<T | null>(null);

  const setControlRef = useCallback(
    (node: T | null) => {
      controlRef.current = node;
      assignRef(forwardedRef, node);
    },
    [forwardedRef],
  );

  const handleBoxMouseDown = useCallback((event: MouseEvent<HTMLElement>) => {
    const control = controlRef.current;
    if (!control || event.button !== 0 || event.defaultPrevented) return;
    const box = event.currentTarget;
    const interactive = (event.target as Element).closest(INTERACTIVE);
    // The control's own label (FloatingInput) counts as the box: its click focuses the control anyway.
    const ownLabel = interactive instanceof HTMLLabelElement && interactive.control === control;
    if (interactive && !ownLabel && interactive !== box && box.contains(interactive)) return;
    // Without this the press would first blur the control (the box is not
    // focusable) and start a text selection on the box.
    event.preventDefault();
    control.focus();
  }, []);

  return { setControlRef, handleBoxMouseDown };
}
