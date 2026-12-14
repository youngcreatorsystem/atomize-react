import { isValidElement, type ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { flattenChildren } from './flattenChildren';

const keys = (nodes: ReactNode[]) => nodes.map((node) => (isValidElement(node) ? node.key : null));

describe('flattenChildren', () => {
  it('drops empty children and keeps text and elements in order', () => {
    const items = flattenChildren([null, false, undefined, <i key="a" />, 'text', 7, <b key="b" />]);
    expect(items).toHaveLength(4);
    expect(items.map((item) => (isValidElement(item) ? item.type : item))).toEqual(['i', 'text', 7, 'b']);
  });

  it('opens fragments at any depth', () => {
    const items = flattenChildren(
      <>
        <i />
        <>
          <b />
          <>
            <u />
          </>
        </>
      </>,
    );
    expect(items.map((item) => (isValidElement(item) ? item.type : item))).toEqual(['i', 'b', 'u']);
  });

  it('gives every element a key that is unique among its new siblings', () => {
    const items = flattenChildren([
      <i key="a" />,
      <>
        <i key="a" />
        <i />
      </>,
      <>
        <i key="a" />
        <i />
      </>,
    ]);
    expect(items).toHaveLength(5);
    expect(new Set(keys(items)).size).toBe(5);
  });

  it('keeps the same keys from one render to the next', () => {
    const tree = () => [
      <i key="a" />,
      <>
        <b />
      </>,
    ];
    expect(keys(flattenChildren(tree()))).toEqual(keys(flattenChildren(tree())));
  });
});
