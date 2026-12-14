import type { ReactNode } from 'react';
import { defineStories, Labeled, Row, type Story } from '@atomize/story';
import { Keyboard } from '../Keyboard';
import { MobileBrowserWindow } from '../MobileBrowserWindow';
import { StatusBar } from '../StatusBar';
import {
  MobileDevice,
  mobileDeviceVariants,
  type MobileDeviceProps,
  type MobileDeviceVariant,
} from './MobileDevice';

/** A fixture screen: the library ships no screens, and Figma fills the display with a photograph. */
function Screen({ children }: { children?: ReactNode }) {
  return (
    <div
      style={{
        boxSizing: 'border-box',
        blockSize: '100%',
        // Room for the status bar above and the bottom bar below.
        padding: '5rem var(--az-space-7xl) 7rem',
        background: 'var(--az-surface-s1)',
        color: 'var(--az-text-high-em)',
        font: 'var(--az-type-body-md-regular)',
      }}
    >
      {children ?? (
        <>
          <strong>Wallet</strong>
          <p>The screen is ordinary content: it can be read, focused and pressed.</p>
        </>
      )}
    </div>
  );
}

const variantNotes: Record<MobileDeviceVariant, { name: string; description: string }> = {
  black: { name: 'Black', description: 'A dark body, bezel and side buttons. The default.' },
  white: { name: 'White', description: 'A light body, bezel and side buttons.' },
};

const variantStories: Story<MobileDeviceProps>[] = mobileDeviceVariants.map((variant) => ({
  name: variantNotes[variant].name,
  description: variantNotes[variant].description,
  layout: 'padded',
  controls: false,
  render: () => (
    <MobileDevice variant={variant}>
      <Screen />
    </MobileDevice>
  ),
}));

export default defineStories<MobileDeviceProps>({
  title: 'MobileDevice',
  level: 'organisms',
  component: MobileDevice,
  description:
    'A phone, for mock-ups of a mobile screen: the body, the bezel and the side buttons around a 402×874 display, with a status bar and a browser bar over it.',
  usage: [
    'Use it to present a mobile screen in context: pass the screen as children. It fills the display from edge to edge, under the status bar and the bottom bar, so leave about 56px at the top and 100px at the bottom for what must not be covered.',
    'The hardware and the status bar are pictures, hidden from assistive technology. The screen is real content: it keeps its headings, its focus order and its controls.',
    'statusBar and bottomBar are slots: the defaults are StatusBar and the MobileBrowserWindow bar, as in Figma. Pass a Keyboard as bottomBar to show someone typing, your own bar, or null to leave one out.',
    'The colours of the phone are fixed: a black phone is black in the light theme too. Only the screen follows the theme.',
    'Figma draws it 438×906. It is that wide at most; in a narrower container the whole phone scales down with its screen, keeping every proportion. The screen is laid out at 402px whatever the scale.',
    'The display has no background of its own: give the screen one.',
  ],
  figma: { page: 'Mobile Device', components: ['Mobile_device'] },
  args: { variant: 'black' },
  controls: {
    variant: { type: 'select', options: mobileDeviceVariants },
  },
  stories: [
    {
      name: 'Playground',
      description:
        'Every prop, editable from the Controls panel. An empty display with the two default bars.',
      layout: 'padded',
    },
    ...variantStories,
    {
      name: 'Bars',
      description:
        'The two bars over the display are slots. Left to right: the defaults, another clock and address, a keyboard as the bottom bar, and no bars at all.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row>
          <Labeled label="default">
            <div style={{ inlineSize: 240 }}>
              <MobileDevice>
                <Screen />
              </MobileDevice>
            </div>
          </Labeled>
          <Labeled label="own StatusBar and MobileBrowserWindow">
            <div style={{ inlineSize: 240 }}>
              <MobileDevice
                statusBar={<StatusBar time="9:41" />}
                bottomBar={<MobileBrowserWindow url="atomizedesign.com" />}
              >
                <Screen />
              </MobileDevice>
            </div>
          </Labeled>
          <Labeled label="bottomBar={<Keyboard />}">
            <div style={{ inlineSize: 240 }}>
              <MobileDevice bottomBar={<Keyboard variant="lower-case" />}>
                <Screen />
              </MobileDevice>
            </div>
          </Labeled>
          <Labeled label="statusBar={null} bottomBar={null}">
            <div style={{ inlineSize: 240 }}>
              <MobileDevice statusBar={null} bottomBar={null}>
                <Screen />
              </MobileDevice>
            </div>
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'In a narrow container',
      description:
        'Never wider than what it is put in: below 438px the phone scales down as a whole, and the screen in it stays a 402px layout.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row>
          {[320, 200, 120].map((width) => (
            <Labeled key={width} label={`${width}px`}>
              <div style={{ inlineSize: width, maxInlineSize: '100%' }}>
                <MobileDevice variant="white">
                  <Screen />
                </MobileDevice>
              </div>
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
