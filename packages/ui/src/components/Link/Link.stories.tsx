import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconArrowLeft, IconArrowRight, IconLink } from '../../icons';
import { Link, linkSizes, linkVariants, type LinkProps, type LinkVariant } from './Link';

/** One variant in every size, with its optional parts and the disabled state. */
function VariantSheet({ variant }: { variant: LinkVariant }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {linkSizes.map((size) => (
            <Link key={size} href="#link" variant={variant} size={size}>
              Link {size}
            </Link>
          ))}
        </Row>
      </Labeled>
      <Labeled label="Icons">
        <Row>
          <Link href="#link" variant={variant} leftIcon={<IconArrowLeft />}>
            Back
          </Link>
          <Link href="#link" variant={variant} rightIcon={<IconArrowRight />}>
            Learn more
          </Link>
          <Link href="#link" variant={variant} leftIcon={<IconLink />} rightIcon={<IconArrowRight />}>
            Both
          </Link>
          <Link href="#link" variant={variant} leftIcon={<IconLink />} aria-label="Copy link" />
        </Row>
      </Labeled>
      <Labeled label="Disabled">
        <Row>
          <Link href="#link" variant={variant} disabled>
            Unavailable
          </Link>
          <Link href="#link" variant={variant} disabled rightIcon={<IconArrowRight />}>
            Unavailable
          </Link>
        </Row>
      </Labeled>
    </Stack>
  );
}

const variantNotes: Record<LinkVariant, string> = {
  primary: 'Brand-coloured text and underline. The default, for links that should be noticed.',
  secondary:
    'Neutral text with a faint underline that takes the brand colour on hover. For footers and dense UI.',
};

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1);

const variantStories: Story<LinkProps>[] = linkVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => <VariantSheet variant={variant} />,
}));

export default defineStories<LinkProps>({
  title: 'Link',
  level: 'atoms',
  component: Link,
  description:
    'Navigates to another page or place. Two colours and five sizes, with optional icons on either side of the underlined text.',
  usage: [
    'Use a link to go somewhere; use a Button to do something. A link always needs an href, or a router link passed with asChild.',
    'Pick the size that matches the surrounding text: md sits in paragraph text, xs and sm in captions, lg and xl next to titles.',
    'The link stays on one line and truncates with an ellipsis when its container is narrower than its text.',
    'A link with only an icon needs an accessible name: pass aria-label.',
    'A disabled link has no href, cannot be focused and ignores clicks. Prefer hiding a link that leads nowhere, or explain next to it why it is unavailable.',
  ],
  figma: { page: 'Links', components: ['Link'] },
  args: { children: 'Link', href: '#link', variant: 'primary', size: 'md' },
  controls: {
    variant: { type: 'radio', options: linkVariants },
    size: { type: 'radio', options: linkSizes },
    children: { type: 'text', description: 'Link text.' },
    href: { type: 'text', description: 'Native destination of the anchor.' },
    leftIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    disabled: { type: 'boolean' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Sizes',
      description:
        'xs 10/16, sm 12/16, md 13/20, lg 15/24, xl 18/24 (font size / line height). Icons are 14, 16, 16, 18 and 20px.',
      controls: false,
      render: () => (
        <Row>
          {linkSizes.map((size) => (
            <Link key={size} href="#link" size={size} rightIcon={<IconArrowRight />}>
              Size {size}
            </Link>
          ))}
        </Row>
      ),
    },
    {
      name: 'Disabled',
      description: 'Muted text, no underline, not focusable. Both variants look the same.',
      controls: false,
      render: () => (
        <Row>
          {linkVariants.map((variant) => (
            <Link key={variant} href="#link" variant={variant} disabled leftIcon={<IconLink />}>
              {title(variant)}
            </Link>
          ))}
        </Row>
      ),
    },
    {
      name: 'In text',
      description: 'Inside a sentence the link sits on the baseline of the text around it, icons included.',
      layout: 'padded',
      controls: false,
      render: () => (
        <p
          style={{
            margin: 0,
            maxInlineSize: 420,
            color: 'var(--az-text-med-em)',
            font: 'var(--az-type-para-normal)',
          }}
        >
          By creating an account you agree to the <Link href="#terms">Terms of Service</Link> and to the{' '}
          <Link href="#privacy" variant="secondary">
            Privacy Policy
          </Link>
          . Need a hand?{' '}
          <Link href="#help" leftIcon={<IconLink />}>
            Visit the help centre
          </Link>
        </p>
      ),
    },
    {
      name: 'Truncated',
      description: 'The text never wraps: in a narrow container it ends with an ellipsis and the icons stay.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div style={{ maxInlineSize: 200 }}>
          <Link href="#link" rightIcon={<IconArrowRight />}>
            Read the complete release notes of this version
          </Link>
        </div>
      ),
    },
    {
      name: 'As child',
      description:
        'asChild hands the look to another element, typically the link component of a router. A plain anchor stands in for it here.',
      controls: false,
      render: () => (
        <Row>
          <Link asChild rightIcon={<IconArrowRight />}>
            <a href="#pricing">See pricing</a>
          </Link>
          <Link asChild variant="secondary" disabled>
            <a href="#pricing">Disabled</a>
          </Link>
        </Row>
      ),
    },
  ],
});
