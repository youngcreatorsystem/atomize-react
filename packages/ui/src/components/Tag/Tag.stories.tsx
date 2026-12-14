import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconArrowRight, IconCheck, IconPlus } from '../../icons';
import { Tag, tagAvatarSizes, tagSizes, tagVariants, type TagProps, type TagVariant } from './Tag';
import { Avatar } from '../Avatar';

const portrait =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

const avatar = <Avatar src={portrait} />;

/** One variant in every size, with its optional parts and disabled state. */
function VariantSheet({ variant }: { variant: TagVariant }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {tagSizes.map((size) => (
            <Tag key={size} variant={variant} size={size}>
              Tag {size}
            </Tag>
          ))}
        </Row>
      </Labeled>
      <Labeled label="Icons, image and secondary text">
        <Row>
          <Tag variant={variant} leftIcon={<IconCheck />}>
            Verified
          </Tag>
          <Tag variant={variant} rightIcon={<IconArrowRight />}>
            Details
          </Tag>
          <Tag variant={variant} imageSrc={portrait}>
            Acme
          </Tag>
          <Tag variant={variant} secondaryText="12">
            Comments
          </Tag>
        </Row>
      </Labeled>
      <Labeled label="With avatar">
        <Row>
          {tagAvatarSizes.map((size) => (
            <Tag key={size} variant={variant} size={size} avatar={avatar}>
              Ada Lovelace
            </Tag>
          ))}
        </Row>
      </Labeled>
      <Labeled label="Disabled">
        <Row>
          <Tag variant={variant} disabled>
            Archived
          </Tag>
          <Tag variant={variant} disabled avatar={avatar}>
            Ada Lovelace
          </Tag>
        </Row>
      </Labeled>
    </Stack>
  );
}

const variantNotes: Record<TagVariant, string> = {
  primary: 'The strongest tag, in the brand colour. For the one label that must be noticed.',
  'primary-light': 'A tinted brand tag, for highlights that should not dominate.',
  secondary: 'The everyday neutral tag: categories, metadata, counts.',
  tertiary: 'Lower emphasis than secondary; sits on top of coloured or raised surfaces.',
  neutral: 'High contrast without the brand colour: inverse of the page.',
  info: 'Neutral information about a status.',
  success: 'A positive or completed status.',
  warning: 'Something that needs attention.',
  danger: 'An error or a destructive status.',
};

const title = (variant: string) => variant.charAt(0).toUpperCase() + variant.slice(1).replace('-', ' ');

const variantStories: Story<TagProps>[] = tagVariants.map((variant) => ({
  name: title(variant),
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => <VariantSheet variant={variant} />,
}));

export default defineStories<TagProps>({
  title: 'Tag',
  level: 'atoms',
  component: Tag,
  description:
    'A static label that classifies or qualifies the content next to it. Nine variants and three sizes, with optional icons, image, avatar and secondary text.',
  usage: [
    'Use a tag to label, categorise or show a status. It is not interactive: for something the user switches on and off, or removes, use Chip.',
    'Pick the variant by meaning: info, success, warning and danger carry a status, the other five are levels of emphasis. Do not rely on colour alone, the text has to say it.',
    'Pass an avatar to turn the tag into a pill that represents a person or an entity. That shape exists in sm and md only.',
    'disabled only dims the tag. Nothing is announced to assistive technology, so make the reason clear in the surrounding content.',
  ],
  figma: { page: 'Tags', components: ['Tag', 'Tag_special'] },
  args: { children: 'Tag', variant: 'primary', size: 'md' },
  controls: {
    variant: { type: 'select', options: tagVariants },
    size: { type: 'radio', options: tagSizes },
    children: { type: 'text', description: 'Primary label.' },
    secondaryText: { type: 'text' },
    leftIcon: { type: 'icon' },
    rightIcon: { type: 'icon' },
    imageSrc: { type: 'text' },
    disabled: { type: 'boolean' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Sizes',
      description: 'xs 20px, sm 24px, md 28px. Paddings, radius, icon size and type scale follow.',
      controls: false,
      render: () => (
        <Row>
          {tagSizes.map((size) => (
            <Tag key={size} variant="secondary" size={size} leftIcon={<IconPlus />}>
              Size {size}
            </Tag>
          ))}
        </Row>
      ),
    },
    {
      name: 'With avatar',
      description:
        'Figma "Tag_special": a pill with an avatar at the start, in sm and md. The tag sizes whatever fills the slot.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {tagAvatarSizes.map((size) => (
            <Labeled key={size} label={`Size ${size}`}>
              <Row>
                {tagVariants.map((variant) => (
                  <Tag key={variant} variant={variant} size={size} avatar={avatar} secondaryText="Admin">
                    Ada
                  </Tag>
                ))}
              </Row>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Disabled',
      description: 'Every variant shares one disabled look. It is visual only.',
      controls: false,
      render: () => (
        <Row>
          <Tag disabled>Archived</Tag>
          <Tag disabled leftIcon={<IconCheck />} secondaryText="3">
            Verified
          </Tag>
          <Tag disabled imageSrc={portrait}>
            Acme
          </Tag>
          <Tag disabled avatar={avatar}>
            Ada Lovelace
          </Tag>
        </Row>
      ),
    },
    {
      name: 'Status',
      description: 'The four semantic variants, with an icon that repeats the meaning.',
      controls: false,
      render: () => (
        <Row>
          <Tag variant="info">In review</Tag>
          <Tag variant="success" leftIcon={<IconCheck />}>
            Paid
          </Tag>
          <Tag variant="warning">Expiring</Tag>
          <Tag variant="danger">Failed</Tag>
        </Row>
      ),
    },
  ],
});
