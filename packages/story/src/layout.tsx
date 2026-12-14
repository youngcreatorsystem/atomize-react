import type { CSSProperties, ReactNode } from 'react';

/**
 * Tiny layout helpers for showcase stories, so they do not each reinvent a grid.
 * They only use library tokens and never ship with the package.
 */
const gap = 'var(--az-space-3xl)';

/** Items side by side, wrapping. */
export function Row({
  children,
  align = 'center',
  style,
}: {
  children: ReactNode;
  align?: CSSProperties['alignItems'];
  style?: CSSProperties;
}) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: align, gap, ...style }}>{children}</div>
  );
}

/** Items on top of each other. */
export function Stack({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        display: 'grid',
        gap: 'var(--az-space-7xl)',
        justifyItems: 'start',
        inlineSize: '100%',
        ...style,
      }}
    >
      {children}
    </div>
  );
}

/** A captioned group, for sheets that compare states or options. */
export function Labeled({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div style={{ display: 'grid', gap: 'var(--az-space-md)', justifyItems: 'start', inlineSize: '100%' }}>
      <span style={{ color: 'var(--az-text-med-em)', font: 'var(--az-type-caption-1-medium)' }}>{label}</span>
      {children}
    </div>
  );
}
