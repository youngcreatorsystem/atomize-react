import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { IconAlert, IconInfo, IconTick } from '../../icons';
import { Link } from '../Link';
import { InfoNote, infoNoteSizes, infoNoteTones, type InfoNoteProps, type InfoNoteTone } from './InfoNote';

const toneNotes: Record<InfoNoteTone, string> = {
  default: 'A neutral remark in the brand colour.',
  info: 'Background information that helps but does not ask for anything.',
  success: 'Confirms that something is in place or went well.',
  warning: 'Something to keep in mind before going on.',
  danger: 'A limit or a consequence the reader must not miss.',
};

const toneCopy: Record<InfoNoteTone, string> = {
  default: 'General information: something you might like to know.',
  info: 'Info: your plan renews on the first day of each month.',
  success: 'Success info: the domain is verified and ready to use.',
  warning: 'Warning info: you have used 90% of your storage.',
  danger: 'Danger info: deleting a workspace cannot be undone.',
};

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

/** The width Figma draws the note at; in a page it fills its container. */
const column = { inlineSize: '100%', maxInlineSize: 480 } as const;

const toneStories: Story<InfoNoteProps>[] = infoNoteTones.map((tone) => ({
  name: title(tone),
  description: toneNotes[tone],
  layout: 'padded',
  controls: false,
  render: () => (
    <Stack style={column}>
      {infoNoteSizes.map((size) => (
        <Labeled key={size} label={`Size ${size}`}>
          <InfoNote tone={tone} size={size} icon={<IconInfo />} style={{ inlineSize: '100%' }}>
            {toneCopy[tone]}
          </InfoNote>
        </Labeled>
      ))}
    </Stack>
  ),
}));

export default defineStories<InfoNoteProps>({
  title: 'InfoNote',
  level: 'molecules',
  component: InfoNote,
  description:
    'A short, tinted remark placed next to the content it comments on. Five tones and three sizes, with an optional icon.',
  usage: [
    'Use it for a one or two line aside that belongs to a specific part of the page: a field group, a table, a step. It has no title, no actions and cannot be closed; for those use Alert.',
    'The tone is carried by colour alone. Write the message so that it makes sense without the colour, and keep the icon consistent with the tone.',
    'It fills the width of its container and wraps its text. It is not a live region: content that appears after an action and must be announced belongs in an Alert or a Toast, or needs role="status".',
  ],
  figma: { page: 'Info Notes', components: ['Info_note'] },
  args: {
    children: 'General information: something you might like to know.',
    tone: 'default',
    size: 'md',
    icon: 'info',
  },
  controls: {
    tone: { type: 'select', options: infoNoteTones },
    size: { type: 'radio', options: infoNoteSizes },
    children: { type: 'text', description: 'The message.' },
    icon: { type: 'icon' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...toneStories,
    {
      name: 'Sizes',
      description:
        'sm 32px with Caption 2 and a 16px icon, md 44px with Para and a 20px icon, lg 48px with Body 2 and a 24px icon.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack style={column}>
          {infoNoteSizes.map((size) => (
            <InfoNote key={size} size={size} icon={<IconInfo />} style={{ inlineSize: '100%' }}>
              Size {size}: something you might like to know.
            </InfoNote>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Without icon',
      description: 'The icon is a slot: leave it empty and the text starts at the padding.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack style={column}>
          {infoNoteTones.map((tone) => (
            <InfoNote key={tone} tone={tone} style={{ inlineSize: '100%' }}>
              {toneCopy[tone]}
            </InfoNote>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Long text and content',
      description:
        'The text wraps and the icon stays centred on it. Other icons and inline links are passed as content.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack style={column}>
          <InfoNote tone="warning" icon={<IconAlert />} style={{ inlineSize: '100%' }}>
            Payouts are paused while we verify your bank account. This usually takes one or two working days;
            you can keep selling in the meantime.
          </InfoNote>
          <InfoNote tone="success" icon={<IconTick />} style={{ inlineSize: '100%' }}>
            Two-factor authentication is on.
          </InfoNote>
          <InfoNote tone="info" size="sm" icon={<IconInfo />} style={{ inlineSize: '100%' }}>
            Prices include VAT.{' '}
            <Link href="#vat" size="sm" variant="secondary">
              How it is calculated
            </Link>
          </InfoNote>
        </Stack>
      ),
    },
  ],
});
