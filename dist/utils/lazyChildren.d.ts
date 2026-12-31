import type { ElementType, ReactElement, ReactNode } from 'react';
/**
 * Internal: the value behind a reference that a Server Component handed over.
 * React sends part of a server-rendered page in separate chunks (async
 * components, whatever comes after the first ~3200 characters, the type of
 * every Client Component), and a Client Component receives those as
 * `react.lazy` references, which `isValidElement` rejects. Suspends while the
 * chunk is on its way. Anything else, `React.lazy` components included, comes
 * back as it is. Call it while rendering.
 */
export declare function resolveLazy<T>(value: T): T;
/**
 * Internal: the element an `asChild` component renders as, or `null` when it
 * renders its own. Every component with `asChild` that reads its child goes
 * through here: a bare `isValidElement(children)` misses the children passed
 * by a Server Component.
 */
export declare function getSlotChild<Props = {
    children?: ReactNode;
}>(asChild: boolean, children: ReactNode): ReactElement<Props> | null;
/** Internal: `node` as an element of `type`, or `null` when it is something else. */
export declare function getElementOfType<Props>(node: ReactNode, type: ElementType): ReactElement<Props> | null;
