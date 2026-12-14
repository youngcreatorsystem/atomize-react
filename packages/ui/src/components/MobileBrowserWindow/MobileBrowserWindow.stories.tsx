import type { ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import { MobileBrowserWindow, type MobileBrowserWindowProps } from './MobileBrowserWindow';

/** A fixture page: the library ships no screens. */
function Page({ children }: { children?: ReactNode }) {
  return (
    <div
      style={{
        boxSizing: 'border-box',
        minBlockSize: '20rem',
        padding: 'var(--az-space-7xl) var(--az-space-7xl) 7rem',
        background: 'var(--az-surface-s1)',
        color: 'var(--az-text-high-em)',
        font: 'var(--az-type-body-md-regular)',
      }}
    >
      {children ?? (
        <>
          <strong>Pricing</strong>
          <p>
            The page is ordinary content. The bar floats over its bottom edge, so the page leaves room there.
          </p>
        </>
      )}
    </div>
  );
}

export default defineStories<MobileBrowserWindowProps>({
  title: 'MobileBrowserWindow',
  level: 'organisms',
  component: MobileBrowserWindow,
  description:
    'The bar of a mobile browser, for device mock-ups: back, the address, a menu and the home indicator, floating over the bottom of a page.',
  usage: [
    'Use it to present a page as it looks in a phone browser: pass the page as children, or use it alone as the bottom bar of MobileDevice, which is how Figma draws it.',
    'The bar is a picture: its buttons cannot be pressed or focused and the address cannot be edited. Do not use it for real navigation. The address is the caption of the frame, the one thing assistive technology reads from the bar.',
    'The bar lies over the last 100px of the page. Leave that room at the end of the page for anything that must not be covered.',
    'It fills its container up to 402px, the mobile artboard. In a narrower one the buttons keep their size and the address gives way.',
    'For a desktop page use BrowserWindow.',
  ],
  figma: { page: 'Miscellaneous', components: ['Mobile_browser_window'] },
  args: { url: 'yoursite.com' },
  controls: {
    url: { type: 'text', description: 'The address. Empty leaves out the whole row.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel. The bar alone, as Figma draws it.',
      layout: 'padded',
    },
    {
      name: 'Over a page',
      description: 'With children the bar floats over the bottom edge of the page.',
      layout: 'padded',
      controls: false,
      render: () => (
        <MobileBrowserWindow url="atomizedesign.com">
          <Page />
        </MobileBrowserWindow>
      ),
    },
    {
      name: 'Without the address',
      description: 'With url set to null the row of controls is left out and only the home indicator stays.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="url (default)">
            <MobileBrowserWindow />
          </Labeled>
          <Labeled label="url={null}">
            <MobileBrowserWindow url={null} />
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'In a narrow container',
      description:
        'Never wider than what it is put in: the two buttons keep their 48px and the address takes what is left, cutting a long address short.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {[320, 240].map((width) => (
            <Labeled key={width} label={`${width}px`}>
              <div style={{ inlineSize: width, maxInlineSize: '100%' }}>
                <MobileBrowserWindow url="atomizedesign.com/components/mobile-browser-window" />
              </div>
            </Labeled>
          ))}
        </Stack>
      ),
    },
  ],
});
