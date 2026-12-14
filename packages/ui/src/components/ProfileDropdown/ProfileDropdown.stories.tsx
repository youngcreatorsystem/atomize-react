import { defineStories, Labeled, Row, Stack } from '@atomize/story';
import { Avatar } from '../Avatar';
import { Menu } from '../Menu';
import { Wallet } from '../Wallet';
import { IconLogout, IconSettings, IconUser } from '../../icons';
import { ProfileDropdown, type ProfileDropdownProps } from './ProfileDropdown';

const picture =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#7b6cf6"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40a14 14 0 0 1 28 0z" fill="#fff"/></svg>',
  );

export default defineStories<ProfileDropdownProps>({
  title: 'ProfileDropdown',
  level: 'molecules',
  component: ProfileDropdown,
  description:
    'The trigger of a profile menu: a picture, a name with an optional secondary text such as a wallet address, and a chevron.',
  usage: [
    'Put it in a top bar or a sidebar for the signed-in profile or the connected wallet, and pass it to Menu.Trigger to open the account menu.',
    'It is one button: the round chevron badge is decoration, not a second control. Pass icon to change it, or null to remove it.',
    'The name is the children; secondaryText follows it in a lower emphasis. Long texts are cut with an ellipsis when the trigger runs out of room, the secondary text first.',
    'Figma draws one look and no states: the trigger has the kit focus ring and no hover or open look of its own.',
  ],
  figma: { page: 'Web3', components: ['Profile_dropdown'] },
  args: { children: '@akash', secondaryText: '0xd...e38', imageSrc: picture, disabled: false },
  controls: {
    children: { type: 'text' },
    secondaryText: { type: 'text' },
    imageSrc: { type: 'text' },
    disabled: { type: 'boolean' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    {
      name: 'Content',
      description: 'The Figma booleans: Left (the picture), Secondary_text and Right (the chevron badge).',
      controls: false,
      render: () => (
        <Row>
          <Labeled label="All">
            <ProfileDropdown imageSrc={picture} secondaryText="0xd...e38">
              @akash
            </ProfileDropdown>
          </Labeled>
          <Labeled label="No secondary text">
            <ProfileDropdown imageSrc={picture}>@akash</ProfileDropdown>
          </Labeled>
          <Labeled label="No picture">
            <ProfileDropdown secondaryText="0xd...e38">@akash</ProfileDropdown>
          </Labeled>
          <Labeled label="No chevron">
            <ProfileDropdown imageSrc={picture} secondaryText="0xd...e38" icon={null}>
              @akash
            </ProfileDropdown>
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'Custom lead',
      description: 'An Avatar with initials or a wallet mark in place of the picture, sized by the trigger.',
      controls: false,
      render: () => (
        <Row>
          <ProfileDropdown lead={<Avatar size="xs">AK</Avatar>} secondaryText="0xd...e38">
            @akash
          </ProfileDropdown>
          <ProfileDropdown lead={<Wallet name="metamask" />}>0xd...e38</ProfileDropdown>
        </Row>
      ),
    },
    {
      name: 'As a menu trigger',
      description: 'Passed to Menu.Trigger: press it, or focus it and press Enter, Space or Arrow Down.',
      controls: false,
      render: () => (
        <Menu>
          <Menu.Trigger>
            <ProfileDropdown imageSrc={picture} secondaryText="0xd...e38">
              @akash
            </ProfileDropdown>
          </Menu.Trigger>
          <Menu.Content align="start">
            <Menu.Item leftIcon={<IconUser />}>Profile</Menu.Item>
            <Menu.Item leftIcon={<IconSettings />}>Settings</Menu.Item>
            <Menu.Separator />
            <Menu.Item leftIcon={<IconLogout />}>Logout</Menu.Item>
          </Menu.Content>
        </Menu>
      ),
    },
    {
      name: 'In a narrow container',
      description: 'Never wider than its container: the secondary text is cut first, then the name.',
      controls: false,
      render: () => (
        <Stack>
          {['12rem', '9rem', '6rem'].map((width) => (
            <Labeled key={width} label={width}>
              <div style={{ inlineSize: width }}>
                <ProfileDropdown imageSrc={picture} secondaryText="0xd4f2a81c09e38">
                  @akash-the-collector
                </ProfileDropdown>
              </div>
            </Labeled>
          ))}
        </Stack>
      ),
    },
  ],
});
