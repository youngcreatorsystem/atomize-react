import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { IconHelp, IconInfo } from '../../icons';
import { InputLabel, inputLabelSizes, type InputLabelProps } from './InputLabel';

const sizeNotes = {
  sm: 'Caption 2, 16px line. For xs and sm fields.',
  md: 'Para, 20px line. The default, for md fields.',
  lg: 'Body 2, 24px line. For lg and xl fields.',
} as const;

const title = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);

export default defineStories<InputLabelProps>({
  title: 'InputLabel',
  level: 'atoms',
  component: InputLabel,
  description:
    'The label above a field: a native label tied to its control, with optional support text and icon. Three sizes.',
  usage: [
    'Every field needs a label. Pass the id of the field to htmlFor: the label then names the field for assistive technology and clicking it focuses the field.',
    'Use the support text for what qualifies the name, such as "(optional)" or a unit. It is read as part of the label.',
    'The icon is decorative. For help that opens on demand, put a separate button next to the label instead of inside it.',
    'Set disabled together with the disabled attribute of the field; on its own it only changes the colour.',
  ],
  figma: { page: 'Input fields', components: ['Input_label'] },
  args: { children: 'Label', size: 'md', supportText: '(Support text)', disabled: false },
  controls: {
    size: { type: 'radio', options: inputLabelSizes },
    children: { type: 'text', description: 'The name of the field.' },
    supportText: { type: 'text' },
    icon: { type: 'icon' },
    htmlFor: { type: 'text' },
    disabled: { type: 'boolean' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...inputLabelSizes.map((size) => ({
      name: title(size),
      description: sizeNotes[size],
      controls: false as const,
      render: () => (
        <Row>
          <InputLabel size={size}>Label</InputLabel>
          <InputLabel size={size} supportText="(Support text)">
            Label
          </InputLabel>
          <InputLabel size={size} supportText="(Support text)" icon={<IconInfo />}>
            Label
          </InputLabel>
        </Row>
      ),
    })),
    {
      name: 'Parts',
      description: 'Text alone, with support text, with an icon, with both.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Text">
            <InputLabel>Email</InputLabel>
          </Labeled>
          <Labeled label="Support text">
            <InputLabel supportText="(optional)">Phone</InputLabel>
          </Labeled>
          <Labeled label="Icon">
            <InputLabel icon={<IconHelp />}>API key</InputLabel>
          </Labeled>
          <Labeled label="Support text and icon">
            <InputLabel supportText="(USD)" icon={<IconInfo />}>
              Amount
            </InputLabel>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Disabled',
      description: 'The label of a disabled field. The field carries the disabled attribute.',
      controls: false,
      render: () => (
        <Row>
          {inputLabelSizes.map((size) => (
            <InputLabel key={size} size={size} supportText="(Support text)" icon={<IconInfo />} disabled>
              Label
            </InputLabel>
          ))}
        </Row>
      ),
    },
    {
      name: 'With a field',
      description: 'htmlFor ties the label to the control: click the label to focus it.',
      controls: false,
      render: () => (
        <div style={{ display: 'grid', gap: 'var(--az-space-xs)' }}>
          <InputLabel htmlFor="input-label-story-field" supportText="(optional)">
            Company
          </InputLabel>
          <input id="input-label-story-field" placeholder="Native input, for the demo" />
        </div>
      ),
    },
  ],
});
