import { Children, cloneElement, Fragment, isValidElement, type ReactNode } from 'react';

/**
 * Internal: the items of a group, one per entry. Like `Children.toArray`, it
 * drops empty children and keys the rest, and it also opens fragments, so
 * `<>…</>` around a few items is not mistaken for a single item.
 * Shared by the group components that count, cap or clone their children.
 */
export function flattenChildren(children: ReactNode, prefix = ''): ReactNode[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) return [child];
    // Keys from `toArray` are unique among siblings only: keep the path of the fragments opened.
    const key = `${prefix}${child.key}`;
    return child.type === Fragment
      ? flattenChildren(child.props.children, key)
      : [cloneElement(child, { key })];
  });
}
