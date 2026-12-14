import { defineStories } from '@atomize/story';
import { MobileDeviceExample, MobilePlainExample } from '../shared/mobile';
import { MobileUsername, type MobileUsernameProps } from './MobileUsername';

export default defineStories<MobileUsernameProps>({
  title: 'MobileUsername',
  level: 'templates',
  component: MobileUsername,
  description:
    'Mobile template: the step of the onboarding that asks for a username. A back control, a heading, the field and, at the bottom of the screen, "Continue" and "Skip for now".',
  usage: [
    'The template is the screen: a header with the back control and a main with a real form. The field is named by the heading and described by the sentence under it; "Continue" submits, "Skip for now" does not.',
    'Figma draws the field with "@" as its value and "username" as the quieter text after it. The "@" stays in the field, the hint leaves as soon as a name is typed, and onSubmit receives the name without the "@".',
    'The two buttons are pinned to the bottom of the screen, above the home indicator. The status bar and the home indicator are decoration of the example: they are mounted by the device story only.',
    'Props are the data of the step: defaultUsername, onSubmit, onSkip and onBack.',
    'The screen is as wide as what it is put in and keeps Figma’s 24px gutters; it is drawn at 402px.',
  ],
  figma: { page: 'Example Screens', components: ['Example / Username (22183:22479)'] },
  args: { defaultUsername: '' },
  controls: {
    defaultUsername: { type: 'text' },
  },
  stories: [
    {
      name: 'On a device',
      description:
        'The screen as Figma draws it: in the phone, under the status bar, with the home indicator over the bottom of the display.',
      layout: 'centered',
      render: (args) => (
        <MobileDeviceExample>
          <MobileUsername key={args.defaultUsername} {...args} />
        </MobileDeviceExample>
      ),
    },
    {
      name: 'Screen',
      description: 'The screen alone, in a 402×874 frame: what an app renders. No device chrome.',
      layout: 'fullscreen',
      render: (args) => (
        <MobilePlainExample>
          <MobileUsername key={args.defaultUsername} {...args} />
        </MobilePlainExample>
      ),
    },
    {
      name: 'With a username',
      description: 'Once a name is typed the hint is gone. Figma draws only the empty state.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <MobilePlainExample>
          <MobileUsername defaultUsername="akashtyagi" />
        </MobilePlainExample>
      ),
    },
  ],
});
