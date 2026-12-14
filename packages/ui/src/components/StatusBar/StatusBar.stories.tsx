import type { ReactNode } from 'react';
import { defineStories, Labeled, Stack } from '@atomize/story';
import { StatusBar, type StatusBarProps } from './StatusBar';

/** A screen of the given width, to show how the bar fills what it is put in. */
function Screen({ width, children }: { width: string; children: ReactNode }) {
  return (
    <div
      style={{
        inlineSize: `min(100%, ${width})`,
        borderRadius: 'var(--az-radius-component-5xl)',
        background: 'var(--az-surface-special-light-s0-dark-s4)',
        boxShadow: 'var(--az-effect-elevation-e3)',
        overflow: 'hidden',
      }}
    >
      {children}
    </div>
  );
}

export default defineStories<StatusBarProps>({
  title: 'StatusBar',
  level: 'atoms',
  component: StatusBar,
  description:
    'The status bar at the top of a phone screen, for device mock-ups: the clock, the camera island and the signal, Wi-Fi and battery glyphs.',
  usage: [
    'Use it as the first row of a mobile mock-up, above the screen you are presenting. It fills the width of what it is put in and is 56px tall; Figma draws it at 402px, the mobile artboard.',
    'It is a picture of the system bar: it reports nothing about the real device and nothing in it can be pressed. Signal, Wi-Fi and battery are drawn at a fixed level.',
    'Only the clock is read as text. Pass time to change it; when the whole mock-up is decorative, hide the bar with aria-hidden.',
    'The bar has no background: it shows the surface under it, and its clock and glyphs follow the theme.',
  ],
  figma: { page: 'Miscellaneous', components: ['Status_bar'] },
  args: { time: '12.27' },
  controls: {
    time: { type: 'text', description: 'The clock.' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
      layout: 'padded',
    },
    {
      name: 'On a screen',
      description: 'At the width of the mobile artboard, 402px, on a surface.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Screen width="25.125rem">
          <StatusBar />
        </Screen>
      ),
    },
    {
      name: 'Widths',
      description:
        'The bar fills its container: the clock and the glyphs keep 32px from the edges and the island stays in the centre.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {[
            ['360px', '22.5rem'],
            ['402px', '25.125rem'],
            ['440px', '27.5rem'],
          ].map(([label, width]) => (
            <Labeled key={label} label={label ?? ''}>
              <Screen width={width ?? '100%'}>
                <StatusBar />
              </Screen>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Custom time',
      description: 'time replaces the clock; a time element keeps it machine-readable.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Text">
            <Screen width="25.125rem">
              <StatusBar time="9:41" />
            </Screen>
          </Labeled>
          <Labeled label="A time element">
            <Screen width="25.125rem">
              <StatusBar time={<time dateTime="18:05">18:05</time>} />
            </Screen>
          </Labeled>
        </Stack>
      ),
    },
  ],
});
