import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { IconVerificationTick } from '../../icons';
import { Avatar, avatarSizes, type AvatarProps, type AvatarSize } from './Avatar';
import { Status } from '../Status';

/** Fixture picture: the library ships no photographs. */
const picture =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="#f2c9a5"/><circle cx="28" cy="22" r="10" fill="#7a4a2b"/><path d="M8 56a20 20 0 0 1 40 0z" fill="#3d5a80"/></svg>',
  );

/** A URL that never resolves to a picture, to show the fallback. */
const brokenPicture = 'data:image/png;base64,';

const online = <Status variant="success" outline label="Online" />;

/** Figma shows a single letter at xxs, two from xs up. */
const initials = (size: AvatarSize) => (size === 'xxs' ? 'A' : 'AT');

type AvatarType = 'image' | 'text' | 'icon';

const typeProps = (type: AvatarType, size: AvatarSize): AvatarProps =>
  type === 'image' ? { src: picture } : type === 'text' ? { children: initials(size) } : {};

/** One Figma type in every size, bare and with its corner icon and status. */
function TypeSheet({ type }: { type: AvatarType }) {
  return (
    <Stack>
      <Labeled label="Sizes">
        <Row>
          {avatarSizes.map((size) => (
            <Avatar key={size} size={size} alt={`Avatar ${size}`} {...typeProps(type, size)} />
          ))}
        </Row>
      </Labeled>
      <Labeled label="With icon and status">
        <Row>
          {avatarSizes.map((size) => (
            <Avatar
              key={size}
              size={size}
              alt={`Avatar ${size}`}
              icon={<IconVerificationTick label="Verified" />}
              status={online}
              {...typeProps(type, size)}
            />
          ))}
        </Row>
      </Labeled>
    </Stack>
  );
}

export default defineStories<AvatarProps>({
  title: 'Avatar',
  level: 'atoms',
  component: Avatar,
  description:
    'Represents a person or an entity with a picture, initials or an icon, in six sizes, with an optional corner icon and status.',
  usage: [
    'The content decides the type: pass src for a picture, children for initials, nothing for the user icon. Pass src and children together, so the initials show while the picture loads and if it fails.',
    'Next to a visible name the avatar is decorative: leave alt out. On its own (a stack of members, a profile button) give it alt, the name of who it represents.',
    'The corner icon and the status are slots: pass an icon such as IconVerificationTick, and a Status. Give them a label when they carry meaning nothing else conveys.',
    'Use one or two characters of text; xxs fits a single one.',
  ],
  figma: { page: 'Avatars', components: ['avatar'] },
  args: { size: 'md', children: 'AT', alt: 'Ada Thompson' },
  controls: {
    size: { type: 'radio', options: avatarSizes },
    src: { type: 'text', description: 'URL of the picture.' },
    alt: { type: 'text', description: 'Accessible name; empty when decorative.' },
    children: { type: 'text', description: 'Initials shown without a picture.' },
    icon: { type: 'icon', description: 'Icon over the top end corner.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Image',
      description: 'A picture, cropped to the circle. Pass src.',
      layout: 'padded',
      controls: false,
      render: () => <TypeSheet type="image" />,
    },
    {
      name: 'Text',
      description: 'Initials on the brand gradient. Pass children.',
      layout: 'padded',
      controls: false,
      render: () => <TypeSheet type="text" />,
    },
    {
      name: 'Icon',
      description: 'The user icon, when there is neither a picture nor initials.',
      layout: 'padded',
      controls: false,
      render: () => <TypeSheet type="icon" />,
    },
    {
      name: 'Sizes',
      description:
        'xxs 20px, xs 24px, sm 32px, md 40px, lg 48px, xl 56px. Text style, icons and status follow.',
      controls: false,
      render: () => (
        <Row align="end">
          {avatarSizes.map((size) => (
            <Avatar key={size} size={size} alt={`Avatar ${size}`}>
              {initials(size)}
            </Avatar>
          ))}
        </Row>
      ),
    },
    {
      name: 'Icon and status',
      description:
        'The icon overlaps the top end corner (not drawn at xxs); the status sits inside the bottom end corner.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Icon">
            <Row>
              <Avatar
                size="xl"
                src={picture}
                alt="Ada Thompson"
                icon={<IconVerificationTick label="Verified" />}
              />
              <Avatar size="xl" alt="Ada Thompson" icon={<IconVerificationTick label="Verified" />}>
                AT
              </Avatar>
            </Row>
          </Labeled>
          <Labeled label="Status">
            <Row>
              <Avatar size="xl" src={picture} alt="Ada Thompson" status={online} />
              <Avatar size="xl" alt="Ada Thompson" status={online}>
                AT
              </Avatar>
            </Row>
          </Labeled>
          <Labeled label="Both">
            <Row>
              <Avatar
                size="xl"
                src={picture}
                alt="Ada Thompson"
                icon={<IconVerificationTick label="Verified" />}
                status={online}
              />
            </Row>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Image fallback',
      description:
        'While the picture loads, and when it fails, the avatar shows the initials if given, otherwise the user icon.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Picture that fails, with initials">
            <Avatar size="lg" src={brokenPicture} alt="Ada Thompson">
              AT
            </Avatar>
          </Labeled>
          <Labeled label="Picture that fails, without initials">
            <Avatar size="lg" src={brokenPicture} alt="Ada Thompson" />
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Accessible name',
      description:
        'Decorative next to a visible name (no alt); named with alt when the avatar is all there is.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="Next to the name: decorative">
            <Row style={{ gap: 'var(--az-space-md)' }}>
              <Avatar src={picture}>AT</Avatar>
              <span style={{ color: 'var(--az-text-high-em)', font: 'var(--az-type-body-1-medium)' }}>
                Ada Thompson
              </span>
            </Row>
          </Labeled>
          <Labeled label="On its own: named with alt">
            <Row>
              <Avatar src={picture} alt="Ada Thompson">
                AT
              </Avatar>
              <Avatar alt="Samuel Berg">SB</Avatar>
              <Avatar alt="Unknown member" />
            </Row>
          </Labeled>
        </Stack>
      ),
    },
  ],
});
