import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Avatar } from '../Avatar';
import { AvatarGroup, avatarGroupSizes, type AvatarGroupProps, type AvatarGroupSize } from './AvatarGroup';

/** Fixture pictures: the library ships no photographs. */
const picture = (skin: string, hair: string, shirt: string) =>
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56"><rect width="56" height="56" fill="${skin}"/><circle cx="28" cy="22" r="10" fill="${hair}"/><path d="M8 56a20 20 0 0 1 40 0z" fill="${shirt}"/></svg>`,
  );
const ada = picture('#f2c9a5', '#7a4a2b', '#3d5a80');
const dalia = picture('#cfe3f5', '#2b3a55', '#c8553d');

/** The row Figma draws: picture, initials, icon, picture, initials, icon. */
const members = (size: AvatarGroupSize = 'md') => {
  // Figma shows a single letter in the 20px avatars of the xs group, two from sm up.
  const initials = (text: string) => (size === 'xs' ? text.charAt(0) : text);
  return [
    <Avatar key="ada" src={ada} alt="Ada Lovelace" />,
    <Avatar key="brian" alt="Brian Kernighan">
      {initials('BK')}
    </Avatar>,
    <Avatar key="chen" alt="Chen Wei" />,
    <Avatar key="dalia" src={dalia} alt="Dalia Haddad" />,
    <Avatar key="emre" alt="Emre Aydin">
      {initials('EA')}
    </Avatar>,
    <Avatar key="farah" alt="Farah Khan" />,
  ];
};

const sizeNotes: Record<AvatarGroupSize, string> = {
  xs: '20px avatars overlapping by 8px. Figma draws no "+N" button at this size, so none is shown.',
  sm: '32px avatars overlapping by 8px, with a 32px "+N" button.',
  md: '40px avatars overlapping by 12px, with a 40px "+N" button.',
  lg: '48px avatars overlapping by 12px, with a 48px "+N" button.',
  xl: '56px avatars overlapping by 12px, with a 56px "+N" button.',
};

const sizeStories: Story<AvatarGroupProps>[] = avatarGroupSizes.map((size) => ({
  name: `Size ${size}`,
  description: sizeNotes[size],
  controls: false,
  render: () => (
    <AvatarGroup size={size} total={11} aria-label="Project members">
      {members(size)}
    </AvatarGroup>
  ),
}));

export default defineStories<AvatarGroupProps>({
  title: 'AvatarGroup',
  level: 'molecules',
  component: AvatarGroup,
  description:
    'A row of overlapping avatars for the people behind something, in five sizes. When there are more people than avatars shown, a "+N" button closes the row.',
  usage: [
    'Use it where the people matter less than their number: the members of a project, the viewers of a file, the participants of a thread. Pass Avatar elements as children; the group sets their size, so leave size off the avatars.',
    'Each avatar overlaps the one before it. Keep the row short with max: the avatars left out are counted by the "+N" button. When only the first few people are loaded, pass total and the button counts up to it.',
    'The "+N" button is a real button. Give it something to do through moreProps (onClick to open the full list) and an aria-label that says what the number counts, such as "5 more members".',
    'Name the group with aria-label or aria-labelledby when the context does not already say whose avatars these are; it then becomes a group for assistive technology. Give each avatar an alt, unless the names are listed next to the group.',
    'Figma draws no "+N" button in the xs group: at that size the surplus is not shown, so do not rely on it there.',
  ],
  figma: { page: 'Avatars', components: ['Avatar_group'] },
  args: { size: 'md', total: 11, 'aria-label': 'Project members', children: members() },
  controls: {
    size: { type: 'radio', options: avatarGroupSizes },
    max: { type: 'number', min: 0, max: 6, step: 1 },
    total: { type: 'number', min: 0, max: 999, step: 1 },
    'aria-label': { type: 'text', description: 'Names the group and gives it the group role.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...sizeStories,
    {
      name: 'Sizes',
      description:
        'The five sizes side by side. The avatars follow the group: 20, 32, 40, 48 and 56px. The "+N" button matches them from sm up.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {avatarGroupSizes.map((size) => (
            <Labeled key={size} label={size}>
              <AvatarGroup size={size} total={11} aria-label={`Project members, ${size}`}>
                {members(size)}
              </AvatarGroup>
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Overflow',
      description:
        'max caps the avatars drawn and the button counts the rest; total counts people that were never passed as avatars. Without a surplus there is no button.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          <Labeled label="Everyone fits">
            <AvatarGroup aria-label="Reviewers">{members().slice(0, 3)}</AvatarGroup>
          </Labeled>
          <Labeled label="max={3}">
            <AvatarGroup max={3} aria-label="Members, first three">
              {members()}
            </AvatarGroup>
          </Labeled>
          <Labeled label="total={128}">
            <AvatarGroup total={128} aria-label="Viewers" moreProps={{ 'aria-label': '125 more viewers' }}>
              {members().slice(0, 3)}
            </AvatarGroup>
          </Labeled>
        </Row>
      ),
    },
  ],
});
