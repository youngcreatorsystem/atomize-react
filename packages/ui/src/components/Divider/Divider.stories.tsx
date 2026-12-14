import type { ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import {
  Divider,
  dividerEnds,
  dividerHorizontalAligns,
  dividerOrientations,
  dividerVerticalAligns,
  type DividerProps,
} from './Divider';

const text = { color: 'var(--az-text-med-em)', font: 'var(--az-type-para-normal)' } as const;

/** A tinted block: put against a divider it shows where the line sits in its 8px. */
function Block({ children }: { children?: ReactNode }) {
  return (
    <div
      style={{
        ...text,
        padding: 'var(--az-space-md) var(--az-space-xl)',
        borderRadius: 'var(--az-radius-component-xs)',
        background: 'var(--az-surface-s2)',
      }}
    >
      {children}
    </div>
  );
}

/** Blocks on top of each other, for horizontal dividers. */
function Column({ children }: { children: ReactNode }) {
  return <div style={{ display: 'grid', inlineSize: 240 }}>{children}</div>;
}

/** Blocks side by side, for vertical dividers. */
function Line({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex' }}>{children}</div>;
}

export default defineStories<DividerProps>({
  title: 'Divider',
  level: 'atoms',
  component: Divider,
  description:
    'A thin line that separates content, horizontal or vertical. It occupies 8px across, so it brings its own spacing, and align moves the line inside it.',
  usage: [
    'Use a divider between groups of related content: sections of a menu, blocks of a card, clusters of a toolbar. Prefer white space when the groups are already clear.',
    'A horizontal divider fills the width of its container. A vertical one stretches to the height of its flex or grid row; anywhere else, or for a shorter line, give it a block-size.',
    'align moves the line to one edge of the 8px box, to sit flush against the content on that side: top, center or bottom when horizontal; left, center or right when vertical.',
    'Set decorative when the line is only visual, for example between items that are already a list. Otherwise it is announced as a separator.',
  ],
  figma: { page: 'Miscellaneous', components: ['Divider_horizontal', 'Divider_vertical'] },
  args: { orientation: 'horizontal', align: 'center', ends: 'pointed', decorative: false },
  controls: {
    orientation: { type: 'radio', options: dividerOrientations },
    align: {
      type: 'select',
      options: [...dividerHorizontalAligns, 'left', 'right'],
      description: 'top, center, bottom when horizontal; left, center, right when vertical.',
    },
    ends: { type: 'radio', options: dividerEnds },
    decorative: { type: 'boolean' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Horizontal',
      description: 'As wide as its container, 8px tall, with the line in the middle by default.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Column>
          <Block>Profile</Block>
          <Divider />
          <Block>Billing</Block>
          <Divider />
          <Block>Sign out</Block>
        </Column>
      ),
    },
    {
      name: 'Vertical',
      description: 'As tall as the row it is in, 8px wide.',
      controls: false,
      render: () => (
        <Line>
          <Block>Bold</Block>
          <Divider orientation="vertical" />
          <Block>Italic</Block>
          <Divider orientation="vertical" />
          <Block>Underline</Block>
        </Line>
      ),
    },
    {
      name: 'Align',
      description:
        'The line can sit on either edge of the 8px box or in the middle. The blocks touch the box, so the gap that is left shows the alignment.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Horizontal">
            <Row align="start">
              {dividerHorizontalAligns.map((align) => (
                <Column key={align}>
                  <Block>{align}</Block>
                  <Divider align={align} />
                  <Block />
                </Column>
              ))}
            </Row>
          </Labeled>
          <Labeled label="Vertical">
            <Row>
              {dividerVerticalAligns.map((align) => (
                <Line key={align}>
                  <Block>{align}</Block>
                  <Divider orientation="vertical" align={align} />
                  <Block>&nbsp;</Block>
                </Line>
              ))}
            </Row>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Ends',
      description:
        'Pointed ends are cut square, rounded ends are capped with a half circle. On a 1px line the difference is half a pixel.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {dividerEnds.map((ends) => (
            <Labeled key={ends} label={ends}>
              <div style={{ inlineSize: 240 }}>
                <Divider ends={ends} />
              </div>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Fixed length',
      description:
        'A vertical divider shorter than its row: set block-size and centre it. Figma does this in Pagination, with a 16px line.',
      controls: false,
      render: () => (
        <div style={{ ...text, display: 'flex', alignItems: 'center', gap: 'var(--az-space-md)' }}>
          <span>1–20 of 240</span>
          <Divider
            orientation="vertical"
            decorative
            style={{ blockSize: 'var(--az-space-3xl)', alignSelf: 'center' }}
          />
          <span>Page 1 of 12</span>
        </div>
      ),
    },
  ],
});
