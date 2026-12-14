import type { ReactNode } from 'react';
import { defineStories } from '@atomize/story';
import { ModalOverlay, type ModalOverlayProps } from './ModalOverlay';

const lines = [
  'The overlay dims and blurs everything behind a modal.',
  'Text and controls under it stay visible but recede.',
  'The modal itself is drawn above the overlay.',
];

/** A piece of page to put behind the overlay, so the dimming and the blur can be seen. */
function Page({ children }: { children?: ReactNode }) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'grid',
        alignContent: 'start',
        gap: 'var(--az-space-xl)',
        inlineSize: 'min(100%, 30rem)',
        minBlockSize: '15rem',
        padding: 'var(--az-space-7xl)',
        boxSizing: 'border-box',
        overflow: 'hidden',
        borderRadius: 'var(--az-radius-component-2xl)',
        background: 'var(--az-surface-special-light-s0-dark-s4)',
        color: 'var(--az-text-high-em)',
        font: 'var(--az-type-body-2-medium)',
      }}
    >
      {lines.map((line) => (
        <p key={line} style={{ margin: 0 }}>
          {line}
        </p>
      ))}
      {children}
    </div>
  );
}

export default defineStories<ModalOverlayProps>({
  title: 'ModalOverlay',
  level: 'atoms',
  component: ModalOverlay,
  description: 'The scrim behind a modal: a layer that dims and blurs the page so the modal stands out.',
  usage: [
    'Render it behind a modal, a sheet or a drawer, once. It is fixed to the viewport and covers all of it.',
    'It is only the layer. Opening and closing, closing on a press outside, focus trapping and scroll locking belong to the modal: with Radix, pass it as the child of Dialog.Overlay asChild.',
    'It has no variants and no states. To dim a region instead of the viewport, give it position: absolute inside a positioned container, as the last story does.',
  ],
  figma: { page: 'Miscellaneous', components: ['Modal_overlay'] },
  stories: [
    {
      name: 'Playground',
      description: 'The component has no props of its own. It covers the whole canvas.',
      layout: 'fullscreen',
    },
    {
      name: 'Over a page',
      description: 'The overlay fixed to the viewport, over some content.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <>
          <div style={{ padding: 'var(--az-space-7xl)' }}>
            <Page />
          </div>
          <ModalOverlay />
        </>
      ),
    },
    {
      name: 'Inside a container',
      description:
        'Scoped to a positioned container with position: absolute, next to the same content without it.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ display: 'grid', gap: 'var(--az-space-7xl)' }}>
          <Page />
          <Page>
            <ModalOverlay style={{ position: 'absolute' }} />
          </Page>
        </div>
      ),
    },
  ],
});
