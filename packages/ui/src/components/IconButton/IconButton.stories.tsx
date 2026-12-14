import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconArrowRight, IconCross, IconPlus, IconSearch, IconSettings } from '../../icons';
import {
  IconButton,
  iconButtonSizes,
  iconButtonVariants,
  type IconButtonProps,
  type IconButtonVariant,
} from './IconButton';

/** One variant in every size, plus its disabled state. */
function VariantSheet({ variant }: { variant: IconButtonVariant }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {iconButtonSizes.map((size) => (
            <IconButton key={size} variant={variant} size={size} aria-label={`Search, ${size}`}>
              <IconSearch />
            </IconButton>
          ))}
        </Row>
      </Labeled>
      <Labeled label="Disabled">
        <Row>
          <IconButton variant={variant} disabled aria-label="Search, disabled">
            <IconSearch />
          </IconButton>
        </Row>
      </Labeled>
    </Stack>
  );
}

const variantNames: Record<IconButtonVariant, string> = {
  primary: 'Primary',
  'primary-light': 'Primary light',
  secondary: 'Secondary',
  tertiary: 'Tertiary',
  quaternary: 'Quaternary',
  neutral: 'Neutral',
  flat: 'Flat',
  'primary-flat': 'Primary flat',
};

const variantStories: Story<IconButtonProps>[] = iconButtonVariants.map((variant) => ({
  name: variantNames[variant],
  layout: 'padded',
  controls: false,
  render: () => <VariantSheet variant={variant} />,
}));

export default defineStories<IconButtonProps>({
  title: 'IconButton',
  level: 'atoms',
  component: IconButton,
  description: 'A square button that shows only an icon.',
  usage: [
    'Use it for compact, familiar actions where an icon is enough: close, search, add, settings. When the action is not obvious from the icon alone, use a Button with a label.',
    'It has no visible text, so aria-label is required and is its only name. Describe the action ("Close dialog"), not the icon ("Cross").',
    'It shares emphasis levels, sizes and states with Button; pick the same variant you would give a labelled button in that place. Success and danger tones are not drawn for it in Figma.',
    'For navigation, render a link with asChild: the icon goes inside the anchor.',
  ],
  figma: { page: 'Buttons', components: ['Icon_button'] },
  args: { variant: 'primary', size: 'md', children: 'search', 'aria-label': 'Search' },
  controls: {
    variant: { type: 'select', options: iconButtonVariants },
    size: { type: 'radio', options: iconButtonSizes },
    children: { type: 'icon', description: 'The icon.' },
    'aria-label': { type: 'text' },
    disabled: { type: 'boolean' },
  },
  stories: [
    { name: 'Playground' },
    ...variantStories,
    {
      name: 'Sizes',
      description: 'The side goes from 24 to 56px, the icon from 16 to 28px.',
      controls: false,
      render: () => (
        <Row>
          {iconButtonSizes.map((size) => (
            <IconButton key={size} variant="secondary" size={size} aria-label={`Settings, ${size}`}>
              <IconSettings />
            </IconButton>
          ))}
        </Row>
      ),
    },
    {
      name: 'In context',
      description: 'Typical uses: a quiet close button, a primary add, a toggle with aria-pressed.',
      controls: false,
      render: () => (
        <Row>
          <IconButton variant="quaternary" size="sm" aria-label="Close">
            <IconCross />
          </IconButton>
          <IconButton aria-label="Add item">
            <IconPlus />
          </IconButton>
          <IconButton variant="tertiary" aria-label="Pin to top" aria-pressed="false">
            <IconSettings />
          </IconButton>
        </Row>
      ),
    },
    {
      name: 'As link',
      description: 'With asChild the anchor keeps its semantics and gets the button look.',
      controls: false,
      render: () => (
        <IconButton asChild variant="secondary" aria-label="Go to the next page">
          <a href="#next">
            <IconArrowRight />
          </a>
        </IconButton>
      ),
    },
  ],
});
