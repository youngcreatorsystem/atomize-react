import { defineStories, Labeled, Stack } from '@atomize/story';
import { Logo, type LogoProps } from './Logo';
import { logomarkVariants } from './Logomark';

export default defineStories<LogoProps>({
  title: 'Logo',
  level: 'atoms',
  component: Logo,
  description: 'The full logo: mark and wordmark side by side.',
  usage: [
    'Use the full logo wherever there is room for it: headers, sign-in screens, emails.',
    'It is composed of Logomark and Logotype; variant picks the mark. Figma draws the logo with the default mark.',
    'Give it a label naming the brand unless a visible name sits next to it.',
  ],
  figma: { page: 'Logo', components: ['Logo'] },
  args: { variant: 'default', size: 64, label: 'Atomize' },
  controls: {
    variant: { type: 'select', options: logomarkVariants },
    size: { type: 'number', min: 16, max: 192, step: 4 },
    label: { type: 'text' },
  },
  stories: [
    { name: 'Playground' },
    {
      name: 'Marks',
      description: 'The same wordmark with each mark.',
      controls: false,
      layout: 'padded',
      render: () => (
        <Stack>
          {logomarkVariants.map((variant) => (
            <Labeled key={variant} label={variant}>
              <Logo variant={variant} size={48} label="Atomize" />
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Sizes',
      controls: false,
      layout: 'padded',
      render: () => (
        <Stack>
          {[24, 40, 64].map((size) => (
            <Labeled key={size} label={`${size}px`}>
              <Logo size={size} label="Atomize" />
            </Labeled>
          ))}
        </Stack>
      ),
    },
  ],
});
