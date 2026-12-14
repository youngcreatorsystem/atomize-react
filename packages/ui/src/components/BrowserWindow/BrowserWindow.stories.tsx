import type { ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import { BrowserWindow, type BrowserWindowProps } from './BrowserWindow';

/** A fixture page: the library ships no screens. */
function Page({ children }: { children?: ReactNode }) {
  return (
    <div
      style={{
        boxSizing: 'border-box',
        minBlockSize: '16rem',
        padding: 'var(--az-space-10xl)',
        background: 'var(--az-surface-s1)',
        color: 'var(--az-text-high-em)',
        font: 'var(--az-type-body-md-regular)',
      }}
    >
      {children ?? (
        <>
          <strong>Pricing</strong>
          <p>The page is ordinary content under the toolbar: it can be read, focused and pressed.</p>
        </>
      )}
    </div>
  );
}

export default defineStories<BrowserWindowProps>({
  title: 'BrowserWindow',
  level: 'organisms',
  component: BrowserWindow,
  description:
    'The toolbar of a desktop browser, for mock-ups of a page: window controls, sidebar and history buttons, the address and the page actions.',
  usage: [
    'Use it to present a page, a screenshot or a prototype as it looks in a browser: pass it as children and it sits under the toolbar. Without children the component is the toolbar alone, as Figma draws it.',
    'The toolbar is a picture: its buttons cannot be pressed or focused and the address cannot be edited. Do not use it for real navigation. The address is the caption of the frame, the one thing assistive technology reads from the toolbar.',
    'The toolbar rounds its two top corners only and draws no frame around the page: give the page its own background and, if the window must look closed, its own bottom corners.',
    'It fills its container. The address is 640px wide at most and gives way first; under 560px the sidebar, history and action buttons are left out so the bar never overflows.',
    'For a phone use MobileBrowserWindow, alone or inside MobileDevice.',
  ],
  figma: { page: 'Miscellaneous', components: ['Browser_window'] },
  args: { url: 'yoursite.com' },
  controls: {
    url: { type: 'text', description: 'The address in the bar, and the caption of the frame.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel. The toolbar alone, as Figma draws it.',
      layout: 'padded',
    },
    {
      name: 'With a page',
      description: 'With children the page sits under the toolbar and stays ordinary content.',
      layout: 'padded',
      controls: false,
      render: () => (
        <BrowserWindow url="atomizedesign.com/pricing">
          <Page />
        </BrowserWindow>
      ),
    },
    {
      name: 'In a narrow container',
      description:
        'Never wider than what it is put in. The address shrinks first; under 560px only the window controls and the address are left.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {[960, 720, 480, 320].map((width) => (
            <Labeled key={width} label={`${width}px`}>
              <div style={{ inlineSize: width, maxInlineSize: '100%' }}>
                <BrowserWindow url="atomizedesign.com/components/browser-window" />
              </div>
            </Labeled>
          ))}
        </Stack>
      ),
    },
  ],
});
