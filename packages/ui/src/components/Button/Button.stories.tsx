import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconArrowRight, IconCheck, IconPlus, IconSearch } from '../../icons';
import {
  Button,
  buttonSizes,
  buttonTonedVariants,
  buttonTones,
  buttonVariants,
  type ButtonProps,
  type ButtonTonedVariant,
  type ButtonVariant,
} from './Button';

const avatar =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const isToned = (variant: ButtonVariant): variant is ButtonTonedVariant =>
  (buttonTonedVariants as readonly string[]).includes(variant);

/** One variant in every size, with its optional parts, tones and disabled state. */
function VariantSheet({ variant }: { variant: ButtonVariant }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {buttonSizes.map((size) => (
            <Button key={size} variant={variant} size={size}>
              Button {size}
            </Button>
          ))}
        </Row>
      </Labeled>
      <Labeled label="Icons, image and secondary text">
        <Row>
          <Button variant={variant} leftIcon={<IconPlus />}>
            Add item
          </Button>
          <Button variant={variant} rightIcon={<IconArrowRight />}>
            Continue
          </Button>
          <Button variant={variant} imageSrc={avatar}>
            Profile
          </Button>
          <Button variant={variant} secondaryText="12">
            Messages
          </Button>
        </Row>
      </Labeled>
      {isToned(variant) ? (
        <Labeled label="Tones">
          <Row>
            <Button variant={variant} tone="success" leftIcon={<IconCheck />}>
              Approve
            </Button>
            <Button variant={variant} tone="danger">
              Delete
            </Button>
          </Row>
        </Labeled>
      ) : null}
      <Labeled label="Disabled">
        <Row>
          <Button variant={variant} disabled>
            Unavailable
          </Button>
        </Row>
      </Labeled>
    </Stack>
  );
}

const variantNotes: Record<ButtonVariant, string> = {
  primary: 'The single most important action of a view. Use one per section.',
  'primary-light': 'A softer primary, for a main action that should not dominate.',
  secondary: 'The default companion to a primary button.',
  tertiary: 'Lower emphasis than secondary; sits on top of coloured or raised surfaces.',
  quaternary: 'No resting background. For toolbars and dense rows.',
  neutral: 'High contrast without the brand colour: inverse of the page.',
  flat: 'Filled, without outline or shadow. For controls embedded in another component.',
  'primary-flat': 'Flat fill with brand-coloured text.',
};

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1).replace('-', ' ');

const variantStories: Story<ButtonProps>[] = buttonVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => <VariantSheet variant={variant} />,
}));

export default defineStories<ButtonProps>({
  title: 'Button',
  level: 'atoms',
  component: Button,
  description:
    'Triggers an action. Eight levels of emphasis, five sizes and three tones, with optional icons, image and secondary text.',
  usage: [
    'Pick the variant by emphasis, not by colour: one primary per section, secondary for the alternatives, quaternary or flat inside dense UI.',
    'Tones carry meaning. Use success and danger only for confirming and destructive actions; they exist for primary, primary-light, secondary, tertiary and quaternary.',
    'For navigation render a link with asChild, so the element stays an anchor: <Button asChild><a href="/pricing">Pricing</a></Button>.',
    'A button with only an icon needs an accessible name: pass aria-label. For square icon-only actions prefer IconButton.',
  ],
  figma: { page: 'Buttons', components: ['Button', 'Button_danger', 'Button_success'] },
  args: { children: 'Button', variant: 'primary', tone: 'default', size: 'md' },
  controls: {
    variant: { type: 'select', options: buttonVariants },
    tone: { type: 'radio', options: buttonTones },
    size: { type: 'radio', options: buttonSizes },
    children: { type: 'text', description: 'Primary label.' },
    secondaryText: { type: 'text' },
    leftIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    imageSrc: { type: 'text' },
    fullWidth: { type: 'boolean' },
    disabled: { type: 'boolean', description: 'Native disabled state.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Sizes',
      description:
        'xs 24px, sm 32px, md 40px, lg 48px, xl 56px. Paddings, radius, icon size and type scale follow.',
      controls: false,
      render: () => (
        <Row>
          {buttonSizes.map((size) => (
            <Button key={size} size={size} leftIcon={<IconPlus />}>
              Size {size}
            </Button>
          ))}
        </Row>
      ),
    },
    {
      name: 'Tones',
      description: 'Success and danger across the variants that support them.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {(['success', 'danger'] as const).map((tone) => (
            <Labeled key={tone} label={title(tone)}>
              <Row>
                {buttonTonedVariants.map((variant) => (
                  <Button key={variant} tone={tone} variant={variant}>
                    {title(variant)}
                  </Button>
                ))}
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Icon only',
      description: 'Without a label the button needs aria-label.',
      controls: false,
      render: () => (
        <Row>
          <Button variant="secondary" leftIcon={<IconSearch />} aria-label="Search" />
          <Button variant="quaternary" leftIcon={<IconPlus />} aria-label="Add" />
        </Row>
      ),
    },
    {
      name: 'Full width',
      description: 'Stretches to its container; the content stays centred.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ display: 'grid', gap: 'var(--az-space-xl)', maxInlineSize: 360 }}>
          <Button fullWidth>Create account</Button>
          <Button fullWidth variant="secondary" rightIcon={<IconArrowRight />}>
            Sign in instead
          </Button>
        </div>
      ),
    },
    {
      name: 'As link',
      description: 'asChild keeps the anchor element and its semantics while looking like a button.',
      controls: false,
      render: () => (
        <Row>
          <Button asChild variant="secondary" rightIcon={<IconArrowRight />}>
            <a href="#pricing">See pricing</a>
          </Button>
          <Button asChild variant="secondary" disabled>
            <a href="#pricing">Disabled link</a>
          </Button>
        </Row>
      ),
    },
  ],
});
