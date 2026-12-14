import { defineStories, Labeled, Stack } from '@atomize/story';
import {
  IconMinus,
  IconPlus,
  IconSearch,
  IconText,
  IconTextCenter,
  IconTextLeft,
  IconTextRight,
} from '../../icons';
import { IconButton } from '../IconButton';
import { IconButtonGroup, iconButtonGroupSizes, type IconButtonGroupProps } from './IconButtonGroup';

/** The bar Figma draws holds six icon buttons; these are the first `count` of them. */
const buttons = (count = 6) =>
  [
    <IconButton key="left" aria-label="Align left">
      <IconTextLeft />
    </IconButton>,
    <IconButton key="center" aria-label="Align centre">
      <IconTextCenter />
    </IconButton>,
    <IconButton key="right" aria-label="Align right">
      <IconTextRight />
    </IconButton>,
    <IconButton key="text" aria-label="Text style">
      <IconText />
    </IconButton>,
    <IconButton key="search" aria-label="Find in text">
      <IconSearch />
    </IconButton>,
    <IconButton key="add" aria-label="Insert">
      <IconPlus />
    </IconButton>,
  ].slice(0, count);

export default defineStories<IconButtonGroupProps>({
  title: 'IconButtonGroup',
  level: 'molecules',
  component: IconButtonGroup,
  description:
    'A bar of icon buttons joined edge to edge, in five sizes: the toolbar-like cluster for a few related icon actions.',
  usage: [
    'Use it for two to six closely related icon actions: alignment, zoom, undo and redo. Pass IconButton elements as direct children, each with its aria-label; the group gives them its size, so leave size off the buttons.',
    'The buttons are always joined: square inner corners, one hairline between neighbours. Figma draws them tertiary, which is what a button without a variant becomes. For separate buttons with a gap use ButtonGroup with variant="spaced-out".',
    'Name the group with aria-label or aria-labelledby ("Text alignment"); it then becomes a group for assistive technology. Every button stays a separate tab stop, and a pressed one is exposed with aria-pressed on the button.',
  ],
  figma: { page: 'Button Group', components: ['Icon_button_group'] },
  args: { size: 'md', 'aria-label': 'Text tools', children: buttons(3) },
  controls: {
    size: { type: 'radio', options: iconButtonGroupSizes },
    'aria-label': { type: 'text', description: 'Names the group and gives it the group role.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...iconButtonGroupSizes.map((size) => ({
      name: `Size ${size}`,
      description: `Six joined ${size} icon buttons, as Figma draws the set.`,
      controls: false as const,
      render: () => (
        <IconButtonGroup size={size} aria-label={`Text tools, ${size}`}>
          {buttons()}
        </IconButtonGroup>
      ),
    })),
    {
      name: 'Sizes',
      description: 'xs 24px, sm 32px, md 40px, lg 48px, xl 56px: the sizes of IconButton.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {iconButtonGroupSizes.map((size) => (
            <Labeled key={size} label={size}>
              <IconButtonGroup size={size} aria-label={`Text tools, ${size}`}>
                {buttons()}
              </IconButtonGroup>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Compositions',
      description:
        'Two to five buttons, a pressed and a disabled button, and a button that keeps its own variant.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Two to five buttons">
            <Stack style={{ gap: 'var(--az-space-3xl)' }}>
              {[2, 3, 4, 5].map((count) => (
                <IconButtonGroup key={count} aria-label={`${count} text tools`}>
                  {buttons(count)}
                </IconButtonGroup>
              ))}
            </Stack>
          </Labeled>
          <Labeled label="Pressed and disabled buttons">
            <IconButtonGroup aria-label="Text alignment">
              <IconButton aria-label="Align left" aria-pressed="true">
                <IconTextLeft />
              </IconButton>
              <IconButton aria-label="Align centre" aria-pressed="false">
                <IconTextCenter />
              </IconButton>
              <IconButton aria-label="Align right" aria-pressed="false" disabled>
                <IconTextRight />
              </IconButton>
            </IconButtonGroup>
          </Labeled>
          <Labeled label="A button with its own variant">
            <IconButtonGroup aria-label="Zoom">
              <IconButton aria-label="Zoom out">
                <IconMinus />
              </IconButton>
              <IconButton variant="secondary" aria-label="Zoom in">
                <IconPlus />
              </IconButton>
            </IconButtonGroup>
          </Labeled>
        </Stack>
      ),
    },
  ],
});
