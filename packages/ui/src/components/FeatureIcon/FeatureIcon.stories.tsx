import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconLock, IconMagic, IconStar, IconWallet } from '../../icons';
import {
  FeatureIcon,
  featureIconSizes,
  featureIconVariants,
  type FeatureIconProps,
  type FeatureIconVariant,
} from './FeatureIcon';

/** One variant in every size, and with a few different icons. */
function VariantSheet({ variant }: { variant: FeatureIconVariant }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {featureIconSizes.map((size) => (
            <FeatureIcon key={size} variant={variant} size={size}>
              <IconStar />
            </FeatureIcon>
          ))}
        </Row>
      </Labeled>
      <Labeled label="Icons">
        <Row>
          <FeatureIcon variant={variant}>
            <IconMagic />
          </FeatureIcon>
          <FeatureIcon variant={variant}>
            <IconLock />
          </FeatureIcon>
          <FeatureIcon variant={variant}>
            <IconWallet />
          </FeatureIcon>
        </Row>
      </Labeled>
    </Stack>
  );
}

const variantNotes: Record<FeatureIconVariant, string> = {
  primary: 'Filled with the brand colour. The strongest mark, for the main feature of a view.',
  'primary-light': 'A tint of the brand colour, without outline or shadow.',
  'primary-flat': 'Surface fill with a brand-coloured icon.',
  secondary: 'Translucent neutral fill with a high-emphasis icon. The everyday choice.',
  tertiary: 'Surface fill with a medium-emphasis icon; sits on coloured or raised surfaces.',
  quaternary: 'No visible container: only the icon, keeping the footprint of the other variants.',
  neutral: 'High contrast without the brand colour: inverse of the page.',
};

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1).replace('-', ' ');

const variantStories: Story<FeatureIconProps>[] = featureIconVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => <VariantSheet variant={variant} />,
}));

export default defineStories<FeatureIconProps>({
  title: 'FeatureIcon',
  level: 'atoms',
  component: FeatureIcon,
  description:
    'An icon in a decorated square, to mark a feature, a section or the subject of a message. Seven levels of emphasis and five sizes.',
  usage: [
    'Use it as the visual anchor of a card, an alert, a modal header or an empty state. It is not interactive: for an action use IconButton.',
    'Pass the icon as children. The container sets its size and colour, so do not size the icon yourself.',
    'It is decorative by default, because the text next to it says the same thing. When it stands alone, give the icon a label: <IconLock label="Private" />.',
  ],
  figma: { page: 'Feature Icons', components: ['Feature_icon'] },
  args: { variant: 'primary', size: 'md', children: 'star' },
  controls: {
    variant: { type: 'select', options: featureIconVariants },
    size: { type: 'radio', options: featureIconSizes },
    children: { type: 'icon', description: 'The icon.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Sizes',
      description:
        'xs 32px, sm 40px, md 48px, lg 56px, xl 64px. Radius and icon size (20, 22, 28, 32, 36px) follow.',
      controls: false,
      render: () => (
        <Row>
          {featureIconSizes.map((size) => (
            <FeatureIcon key={size} size={size}>
              <IconStar />
            </FeatureIcon>
          ))}
        </Row>
      ),
    },
    {
      name: 'All variants',
      description: 'The seven variants side by side, in every size.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {featureIconSizes.map((size) => (
            <Labeled key={size} label={`Size ${size}`}>
              <Row>
                {featureIconVariants.map((variant) => (
                  <FeatureIcon key={variant} variant={variant} size={size}>
                    <IconStar />
                  </FeatureIcon>
                ))}
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'With a label',
      description: 'On its own the icon needs a name: pass label to the icon.',
      controls: false,
      render: () => (
        <FeatureIcon variant="secondary">
          <IconLock label="Private" />
        </FeatureIcon>
      ),
    },
  ],
});
