import type { ComponentType, CSSProperties } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Button } from '../Button';
import {
  Scroller,
  scrollerOrientations,
  scrollerTypes,
  type ScrollerOrientation,
  type ScrollerProps,
  type ScrollerType,
} from './Scroller';

/** The scroller has no size of its own: these frames stand in for the panel, menu or modal around it. */
const frame: CSSProperties = {
  inlineSize: 'min(100%, 20rem)',
  blockSize: '15rem',
  borderRadius: 'var(--az-radius-component-lg)',
  background: 'var(--az-surface-s1)',
  boxShadow: 'inset 0 0 0 1px var(--az-outline-med-em)',
};
const wideFrame: CSSProperties = { ...frame, blockSize: 'auto' };

const text: CSSProperties = {
  margin: 0,
  color: 'var(--az-text-med-em)',
  font: 'var(--az-type-body-1-normal)',
};
const tile: CSSProperties = {
  display: 'grid',
  placeItems: 'center',
  flex: 'none',
  inlineSize: '7rem',
  blockSize: '5rem',
  borderRadius: 'var(--az-radius-component-md)',
  background: 'var(--az-surface-s3)',
  color: 'var(--az-text-med-em)',
  font: 'var(--az-type-body-1-medium)',
};

const paragraphs = [
  'Version 3.0 rebuilds every component on the new token set, so themes, brands and accents switch without touching the markup.',
  'Buttons gain the quaternary and flat variants. Tags, chips and avatars share one size scale.',
  'Inputs have a floating-label variant, and the digit input handles paste and auto-advance.',
  'Menus, selects and date pickers follow the WAI-ARIA patterns and work with the keyboard alone.',
  'Tables support sorting, selection and pagination, and scroll inside their own frame.',
  'Icons are generated from the Figma file: 175 glyphs, most of them in line and filled pairs.',
  'The explorer shows every component in every theme, with the accessibility report next to it.',
];

/** Long text: overflows downwards only. */
function Article() {
  return (
    <div style={{ display: 'grid', gap: 'var(--az-space-xl)', padding: 'var(--az-space-3xl)' }}>
      {paragraphs.map((paragraph) => (
        <p key={paragraph} style={text}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

/** A single row of tiles: overflows sideways only. */
function Strip() {
  return (
    <div style={{ display: 'flex', gap: 'var(--az-space-xl)', padding: 'var(--az-space-3xl)' }}>
      {Array.from({ length: 10 }, (_, index) => (
        <div key={index} style={tile}>
          {index + 1}
        </div>
      ))}
    </div>
  );
}

/** A sheet of tiles wider and taller than the frame: overflows on both axes. */
function Sheet() {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(6, max-content)',
        gap: 'var(--az-space-xl)',
        padding: 'var(--az-space-3xl)',
      }}
    >
      {Array.from({ length: 36 }, (_, index) => (
        <div key={index} style={tile}>
          {index + 1}
        </div>
      ))}
    </div>
  );
}

const orientationNotes: Record<ScrollerOrientation, string> = {
  vertical: 'The default: content scrolls up and down, the scrollbar sits on the end side.',
  horizontal: 'Content scrolls sideways, the scrollbar sits at the bottom.',
  both: 'Content scrolls on the two axes; the scrollbars leave the corner free.',
};

const orientationContent: Record<ScrollerOrientation, ComponentType> = {
  vertical: Article,
  horizontal: Strip,
  both: Sheet,
};

const typeNotes: Record<ScrollerType, string> = {
  hover: 'While the pointer is over the scroller.',
  scroll: 'While the content is being scrolled.',
  auto: 'Whenever the content overflows.',
  always: 'Always, overflowing or not.',
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

const orientationStories: Story<ScrollerProps>[] = scrollerOrientations.map((orientation) => {
  const Content = orientationContent[orientation];
  return {
    name: title(orientation),
    description: orientationNotes[orientation],
    layout: 'padded',
    controls: false,
    render: () => (
      <Scroller
        orientation={orientation}
        type="always"
        aria-label={`${title(orientation)} example`}
        style={orientation === 'horizontal' ? wideFrame : frame}
      >
        <Content />
      </Scroller>
    ),
  };
});

export default defineStories<ScrollerProps>({
  title: 'Scroller',
  level: 'atoms',
  component: Scroller,
  description:
    'A scroll container with the Atomize scrollbars in place of the native ones. The content still scrolls natively, and the area is a focusable region for keyboard users.',
  usage: [
    'Wrap content that can outgrow its box: a menu list, the body of a modal, a table, a code block. Give the scroller its size (height, max-height or width) with className or style; it has none of its own.',
    'Pick the orientation by the axis that may overflow. Content that overflows on the other axis is clipped, so use both when you cannot tell.',
    'The scrollbars lie over the content, as in Figma: leave some padding on that side if the content reaches the edge.',
    'Name it with aria-label or aria-labelledby: the scrolling area is a tab stop, and the name is what a screen reader announces there. Turn focusable off only when the content has focusable elements that reach every part of it.',
  ],
  figma: { page: 'Miscellaneous', components: ['Scroller'] },
  args: {
    orientation: 'both',
    type: 'hover',
    scrollHideDelay: 600,
    focusable: true,
    'aria-label': 'Scrollable example',
    style: frame,
    children: <Sheet />,
  },
  controls: {
    orientation: { type: 'radio', options: scrollerOrientations },
    type: { type: 'radio', options: scrollerTypes },
    scrollHideDelay: { type: 'number', min: 0, max: 3000, step: 100 },
    focusable: { type: 'boolean' },
    'aria-label': { type: 'text' },
    dir: { type: 'radio', options: ['ltr', 'rtl'] },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel. The content overflows on both axes.',
    },
    ...orientationStories,
    {
      name: 'Types',
      description:
        'When the scrollbars show. Hover and scroll hide them again after scrollHideDelay; auto and always keep them.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          {scrollerTypes.map((type) => (
            <div key={type} style={{ flex: '1 1 14rem', minInlineSize: 0 }}>
              <Labeled label={`${type} — ${typeNotes[type]}`}>
                <Scroller type={type} aria-label={`Type ${type}`} style={{ ...frame, inlineSize: '100%' }}>
                  <Article />
                </Scroller>
              </Labeled>
            </div>
          ))}
        </Row>
      ),
    },
    {
      name: 'Max height',
      description:
        'With a max-height the scroller is as tall as its content until it reaches the limit, then it scrolls.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          <Scroller
            type="auto"
            aria-label="Short content"
            style={{ ...frame, blockSize: 'auto', maxBlockSize: '15rem' }}
          >
            <div style={{ padding: 'var(--az-space-3xl)' }}>
              <p style={text}>{paragraphs[0]}</p>
            </div>
          </Scroller>
          <Scroller
            type="auto"
            aria-label="Long content"
            style={{ ...frame, blockSize: 'auto', maxBlockSize: '15rem' }}
          >
            <Article />
          </Scroller>
        </Row>
      ),
    },
    {
      name: 'Keyboard',
      description:
        'Tab to the area, then scroll with the arrow keys, Page Up/Down, Home/End or Space. The second scroller holds buttons that reach every part of it, so it is not a tab stop itself.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Focusable region, named by aria-label">
            <Scroller type="auto" aria-label="Release notes" style={frame}>
              <Article />
            </Scroller>
          </Labeled>
          <Labeled label="focusable={false}: the buttons inside take the focus">
            <Scroller type="auto" focusable={false} style={frame}>
              <div style={{ display: 'grid', gap: 'var(--az-space-md)', padding: 'var(--az-space-3xl)' }}>
                {Array.from({ length: 10 }, (_, index) => (
                  <Button key={index} variant="secondary" fullWidth>
                    Option {index + 1}
                  </Button>
                ))}
              </div>
            </Scroller>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Right to left',
      description:
        'With dir="rtl" the vertical scrollbar moves to the left and horizontal scrolling starts from the right.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Scroller dir="rtl" orientation="both" type="always" aria-label="Right to left example" style={frame}>
          <Sheet />
        </Scroller>
      ),
    },
  ],
});
