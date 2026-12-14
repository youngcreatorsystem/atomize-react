import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { IconAlert, IconInfo } from '../../icons';
import { HintLabel, hintLabelSizes, hintLabelTones, type HintLabelProps } from './HintLabel';

const toneNotes = {
  default: 'Help that is always there: format, limits, what the value is used for.',
  danger: 'The error of an invalid field. Announced by screen readers when it appears.',
} as const;

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export default defineStories<HintLabelProps>({
  title: 'HintLabel',
  level: 'atoms',
  component: HintLabel,
  description:
    'Helper or error text under a field, with optional icon and support text. Three sizes, two tones.',
  usage: [
    'Give the hint an id and pass it to the aria-describedby of the field: the message is then read together with the field.',
    'Use the danger tone for the error of an invalid field and say how to fix it. It has role="alert", so it is read out as soon as it is rendered; pass another role to change that.',
    'Keep it to one short sentence. Longer explanations belong in the page, not under the field.',
    'Figma draws no success tone for hints, so there is none.',
  ],
  figma: { page: 'Input fields', components: ['Hint_label'] },
  args: { children: 'Hint', size: 'md', tone: 'default', supportText: '(Support text)', disabled: false },
  controls: {
    size: { type: 'radio', options: hintLabelSizes },
    tone: { type: 'radio', options: hintLabelTones },
    children: { type: 'text', description: 'The message.' },
    supportText: { type: 'text' },
    icon: { type: 'icon' },
    disabled: { type: 'boolean' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...hintLabelTones.map((tone) => ({
      name: title(tone),
      description: toneNotes[tone],
      controls: false as const,
      render: () => (
        <Row>
          <HintLabel tone={tone}>
            {tone === 'danger' ? 'Enter a valid email address' : 'We only use it to sign you in'}
          </HintLabel>
          <HintLabel tone={tone} icon={tone === 'danger' ? <IconAlert /> : <IconInfo />}>
            {tone === 'danger' ? 'Too short' : 'At least 8 characters'}
          </HintLabel>
          <HintLabel tone={tone} supportText="12/120">
            {tone === 'danger' ? 'Remove the link' : 'Shown on your profile'}
          </HintLabel>
        </Row>
      ),
    })),
    {
      name: 'Sizes',
      description: 'sm Caption 2, md Para, lg Body 2. The icon stays 16px.',
      controls: false,
      render: () => (
        <Stack>
          {hintLabelSizes.map((size) => (
            <Labeled key={size} label={size}>
              <HintLabel size={size} icon={<IconInfo />} supportText="(Support text)">
                Hint
              </HintLabel>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Disabled',
      description: 'The hint of a disabled field.',
      controls: false,
      render: () => (
        <Row>
          {hintLabelSizes.map((size) => (
            <HintLabel key={size} size={size} icon={<IconInfo />} supportText="(Support text)" disabled>
              Hint
            </HintLabel>
          ))}
        </Row>
      ),
    },
    {
      name: 'With a field',
      description: 'aria-describedby links the field to the hint, so both are read together.',
      controls: false,
      render: () => (
        <div style={{ display: 'grid', gap: 'var(--az-space-xs)' }}>
          <input
            aria-label="Password"
            aria-describedby="hint-label-story-hint"
            placeholder="Native input, for the demo"
          />
          <HintLabel id="hint-label-story-hint" icon={<IconInfo />}>
            At least 8 characters
          </HintLabel>
        </div>
      ),
    },
  ],
});
