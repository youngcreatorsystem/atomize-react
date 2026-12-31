import * as React from 'react';
import type { ElementType, ReactElement, ReactNode } from 'react';

// React 18 has no `use`. `Reflect.get` keeps bundlers from resolving it as a
// named export and warning that it is missing.
const readThenable = Reflect.get(React, 'use') as (<T>(thenable: PromiseLike<T>) => T) | undefined;

const LAZY = Symbol.for('react.lazy');

/**
 * Internal: the value behind a reference that a Server Component handed over.
 * React sends part of a server-rendered page in separate chunks (async
 * components, whatever comes after the first ~3200 characters, the type of
 * every Client Component), and a Client Component receives those as
 * `react.lazy` references, which `isValidElement` rejects. Suspends while the
 * chunk is on its way. Anything else, `React.lazy` components included, comes
 * back as it is. Call it while rendering.
 */
export function resolveLazy<T>(value: T): T {
  let current: unknown = value;
  while (readThenable && typeof current === 'object' && current !== null) {
    const { $$typeof, _payload } = current as { $$typeof?: symbol; _payload?: PromiseLike<unknown> };
    if ($$typeof !== LAZY || typeof _payload?.then !== 'function') break;
    current = readThenable(_payload);
  }
  return current as T;
}

/**
 * Internal: the element an `asChild` component renders as, or `null` when it
 * renders its own. Every component with `asChild` that reads its child goes
 * through here: a bare `isValidElement(children)` misses the children passed
 * by a Server Component.
 */
export function getSlotChild<Props = { children?: ReactNode }>(
  asChild: boolean,
  children: ReactNode,
): ReactElement<Props> | null {
  if (!asChild) return null;
  const child = resolveLazy(children);
  return React.isValidElement<Props>(child) ? child : null;
}

/** Internal: `node` as an element of `type`, or `null` when it is something else. */
export function getElementOfType<Props>(node: ReactNode, type: ElementType): ReactElement<Props> | null {
  const element = resolveLazy(node);
  return React.isValidElement<Props>(element) && resolveLazy(element.type) === type ? element : null;
}
