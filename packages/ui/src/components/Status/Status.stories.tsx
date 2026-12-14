import type { ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Status, statusVariants, type StatusProps, type StatusVariant } from './Status';

const variantNotes: Record<StatusVariant, { description: string; label: string }> = {
  success: { description: 'Positive or available: online, active, healthy.', label: 'Online' },
  warning: { description: 'Needs attention or temporarily unavailable: away, degraded.', label: 'Away' },
  danger: { description: 'Negative or blocking: busy, failing, do not disturb.', label: 'Busy' },
  disabled: { description: 'Inactive or unknown: offline, paused.', label: 'Offline' },
};

const text = { color: 'var(--az-text-med-em)', font: 'var(--az-type-para-normal)' } as const;

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1);

/** A dark surface the size of a small avatar, to show the outline against something. */
function Tile({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        inlineSize: 'var(--az-space-10xl)',
        blockSize: 'var(--az-space-10xl)',
        borderRadius: 'var(--az-radius-round)',
        background: 'var(--az-inverse-white-alpha-88)',
      }}
    >
      <span style={{ position: 'absolute', insetBlockEnd: 0, insetInlineEnd: 0, display: 'flex' }}>
        {children}
      </span>
    </span>
  );
}

const variantStories: Story<StatusProps>[] = statusVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant].description,
  layout: 'padded',
  controls: false,
  render: () => (
    <Stack>
      <Labeled label="Default">
        <Status variant={variant} label={variantNotes[variant].label} />
      </Labeled>
      <Labeled label="Outline, on top of another element">
        <Tile>
          <Status variant={variant} outline label={variantNotes[variant].label} />
        </Tile>
      </Labeled>
      <Labeled label="Next to its meaning">
        <span style={{ ...text, display: 'inline-flex', alignItems: 'center', gap: 'var(--az-space-sm)' }}>
          <Status variant={variant} />
          {variantNotes[variant].label}
        </span>
      </Labeled>
    </Stack>
  ),
}));

export default defineStories<StatusProps>({
  title: 'Status',
  level: 'atoms',
  component: Status,
  description:
    'A small coloured dot that shows the state of what it sits next to or on top of: available, away, busy, offline.',
  usage: [
    'Use it for the live state of a person, a service or an item. For a state that needs words, use a Tag.',
    'Colour alone is not enough: write the status next to the dot, or pass label so assistive tech announces it. Without label the dot is hidden from the accessibility tree.',
    'Turn outline on when the dot overlaps something, such as the corner of an avatar: the ring takes the colour of the page and detaches it.',
    'The dot is 4px. Components that embed it at another size (Avatar draws it at 8px) set the --az-status-size custom property on a wrapper.',
  ],
  figma: { page: 'Miscellaneous', components: ['Status'] },
  args: { variant: 'success', outline: false },
  controls: {
    variant: { type: 'select', options: statusVariants },
    outline: { type: 'boolean' },
    label: { type: 'text', description: 'Accessible name. Empty means decorative.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Outline',
      description: 'A 2px ring in the page colour, drawn outside the dot so its size does not change.',
      controls: false,
      render: () => (
        <Row>
          {statusVariants.map((variant) => (
            <Tile key={variant}>
              <Status variant={variant} outline label={variantNotes[variant].label} />
            </Tile>
          ))}
        </Row>
      ),
    },
    {
      name: 'With text',
      description:
        'The usual pairing: the dot is decorative and the word next to it carries the meaning for everyone.',
      controls: false,
      render: () => (
        <Row>
          {statusVariants.map((variant) => (
            <span
              key={variant}
              style={{ ...text, display: 'inline-flex', alignItems: 'center', gap: 'var(--az-space-sm)' }}
            >
              <Status variant={variant} />
              {variantNotes[variant].label}
            </span>
          ))}
        </Row>
      ),
    },
    {
      name: 'Resized by a parent',
      description:
        'Figma resizes the instance where it embeds it. A wrapper sets --az-status-size; here 8px, as on Avatar.',
      controls: false,
      render: () => (
        <Row style={{ ['--az-status-size' as string]: 'var(--az-space-md)' }}>
          {statusVariants.map((variant) => (
            <Tile key={variant}>
              <Status variant={variant} outline label={variantNotes[variant].label} />
            </Tile>
          ))}
        </Row>
      ),
    },
  ],
});
