import { defineStories, Labeled, Row } from '@atomize/story';
import { Logomark, logomarkVariants, type LogomarkProps } from './Logomark';

export default defineStories<LogomarkProps>({
  title: 'Logomark',
  level: 'atoms',
  component: Logomark,
  description: 'The brand symbol on its own.',
  usage: [
    'Use it where the full logo does not fit: app icons, avatars, collapsed navigation, favicons.',
    'The artwork is the Atomize mark that ships with the kit. Use the placeholder variant until your own mark replaces it.',
    'The custom variant takes its tile colour from the --az-logomark-color custom property.',
    'Give it a label when it is the only thing naming the brand; leave it decorative next to a visible name.',
  ],
  figma: { page: 'Logo', components: ['Logomark'] },
  args: { variant: 'default', size: 96 },
  controls: {
    variant: { type: 'select', options: logomarkVariants },
    size: { type: 'number', min: 16, max: 192, step: 4 },
    label: { type: 'text' },
  },
  stories: [
    { name: 'Playground' },
    ...logomarkVariants.map((variant) => ({
      name: variant[0]!.toUpperCase() + variant.slice(1),
      controls: false as const,
      render: () => <Logomark variant={variant} size={96} />,
    })),
    {
      name: 'Sizes',
      description: 'Any size; a number is px. Without size it is drawn at 192px, as in Figma.',
      controls: false,
      render: () => (
        <Row>
          {[24, 32, 48, 64, 96].map((size) => (
            <Labeled key={size} label={`${size}px`}>
              <Logomark size={size} />
            </Labeled>
          ))}
        </Row>
      ),
    },
    {
      name: 'Custom colour',
      description: 'The custom variant reads --az-logomark-color.',
      controls: false,
      render: () => (
        <Row>
          <Logomark variant="custom" size={64} />
          <Logomark
            variant="custom"
            size={64}
            style={{ ['--az-logomark-color' as string]: 'var(--az-surface-success-med-em)' }}
          />
          <Logomark
            variant="custom"
            size={64}
            style={{ ['--az-logomark-color' as string]: 'var(--az-surface-warning-med-em)' }}
          />
        </Row>
      ),
    },
  ],
});
