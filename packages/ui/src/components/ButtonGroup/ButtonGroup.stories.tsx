import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconChevronDown, IconPlus } from '../../icons';
import { Button } from '../Button';
import { IconButton } from '../IconButton';
import {
  ButtonGroup,
  buttonGroupSizes,
  buttonGroupVariants,
  type ButtonGroupProps,
  type ButtonGroupVariant,
} from './ButtonGroup';

/** The row Figma draws: six tertiary buttons. */
const buttons = (count = 6) =>
  Array.from({ length: count }, (_, index) => <Button key={index}>Button {index + 1}</Button>);

const variantNames: Record<ButtonGroupVariant, string> = {
  combined: 'Combined',
  'spaced-out': 'Spaced out',
};

const variantNotes: Record<ButtonGroupVariant, string> = {
  combined:
    'One bar: the corners between buttons are square and neighbours share a single hairline. For options of the same kind, such as a view switch or a split action.',
  'spaced-out':
    'Whole buttons with a gap that follows the size: 4px at xs and sm, 6px at md, 8px at lg, 10px at xl. For separate actions that belong together.',
};

/** One layout in every size, with two to six buttons. */
function VariantSheet({ variant }: { variant: ButtonGroupVariant }) {
  return (
    <Stack>
      {buttonGroupSizes.map((size) => (
        <Labeled key={size} label={`Size ${size}`}>
          <ButtonGroup variant={variant} size={size} aria-label={`${variantNames[variant]}, ${size}`}>
            {buttons()}
          </ButtonGroup>
        </Labeled>
      ))}
      <Labeled label="Two to five buttons">
        <Stack style={{ gap: 'var(--az-space-3xl)' }}>
          {[2, 3, 4, 5].map((count) => (
            <ButtonGroup key={count} variant={variant} aria-label={`${count} buttons`}>
              {buttons(count)}
            </ButtonGroup>
          ))}
        </Stack>
      </Labeled>
    </Stack>
  );
}

const variantStories: Story<ButtonGroupProps>[] = buttonGroupVariants.map((variant) => ({
  name: variantNames[variant],
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => <VariantSheet variant={variant} />,
}));

export default defineStories<ButtonGroupProps>({
  title: 'ButtonGroup',
  level: 'molecules',
  component: ButtonGroup,
  description:
    'A row of related buttons, joined into one bar or set apart, in five sizes. The group sizes its buttons and draws them tertiary unless they say otherwise.',
  usage: [
    'Use it for a handful of actions that belong together: a view switch, a split action, the steps of a short flow. Pass Button or IconButton elements as direct children; the group gives them its size, so leave size off the buttons.',
    'Combined joins the buttons into one bar, spaced-out keeps them whole. Figma draws both with tertiary buttons, which is what a button without a variant becomes; set variant on a button to give it another emphasis.',
    'The group does not manage selection. For a set of options where one is active use Switcher or Tabs; here, expose a pressed button yourself with aria-pressed.',
    'Name the group with aria-label or aria-labelledby when its purpose is not clear from the buttons alone; it then becomes a group for assistive technology. Every button stays a separate tab stop.',
  ],
  figma: { page: 'Button Group', components: ['Button_group'] },
  args: { variant: 'combined', size: 'md', 'aria-label': 'Example actions', children: buttons(3) },
  controls: {
    variant: { type: 'radio', options: buttonGroupVariants },
    size: { type: 'radio', options: buttonGroupSizes },
    'aria-label': { type: 'text', description: 'Names the group and gives it the group role.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Sizes',
      description:
        'xs 24px, sm 32px, md 40px, lg 48px, xl 56px: the sizes of Button. The group size replaces the size of each button.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {buttonGroupSizes.map((size) => (
            <Labeled key={size} label={size}>
              <Row>
                {buttonGroupVariants.map((variant) => (
                  <ButtonGroup key={variant} variant={variant} size={size} aria-label={`${variant}, ${size}`}>
                    {buttons(3)}
                  </ButtonGroup>
                ))}
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Compositions',
      description:
        'The buttons keep their own props: icons, disabled, another variant. A combined group of a label and an icon button makes a split action.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Split action">
            <ButtonGroup aria-label="Create">
              <Button leftIcon={<IconPlus />}>New file</Button>
              <IconButton aria-label="More ways to create">
                <IconChevronDown />
              </IconButton>
            </ButtonGroup>
          </Labeled>
          <Labeled label="Pressed and disabled buttons">
            <ButtonGroup aria-label="Period">
              <Button aria-pressed="true">Day</Button>
              <Button aria-pressed="false">Week</Button>
              <Button aria-pressed="false" disabled>
                Month
              </Button>
            </ButtonGroup>
          </Labeled>
          <Labeled label="Other variants">
            <Row>
              <ButtonGroup variant="spaced-out" aria-label="Confirm">
                <Button>Cancel</Button>
                <Button variant="primary">Continue</Button>
              </ButtonGroup>
              <ButtonGroup aria-label="Secondary actions">
                <Button variant="secondary">Export</Button>
                <Button variant="secondary">Share</Button>
              </ButtonGroup>
            </Row>
          </Labeled>
        </Stack>
      ),
    },
  ],
});
