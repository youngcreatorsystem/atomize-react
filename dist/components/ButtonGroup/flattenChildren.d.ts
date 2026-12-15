import { type ReactNode } from 'react';
/**
 * Internal: the items of a group, one per entry. Like `Children.toArray`, it
 * drops empty children and keys the rest, and it also opens fragments, so
 * `<>…</>` around a few items is not mistaken for a single item.
 * Shared by the group components that count, cap or clone their children.
 */
export declare function flattenChildren(children: ReactNode, prefix?: string): ReactNode[];
