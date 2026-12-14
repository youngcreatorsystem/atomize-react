import { defineStories } from '@atomize/story';
import { MobileDeviceExample, MobilePlainExample } from '../shared/mobile';
import { MobileAddBiometrics, type MobileAddBiometricsProps } from './MobileAddBiometrics';

export default defineStories<MobileAddBiometricsProps>({
  title: 'MobileAddBiometrics',
  level: 'templates',
  component: MobileAddBiometrics,
  description:
    'Mobile template: the step of the onboarding that offers biometric unlock. A back control, a heading and, at the bottom of the screen, a card with the switch and "Next".',
  usage: [
    'The template is the screen: a header with the back control and a main. The row in the card is the label of the switch, so pressing the icon or the text flips it too.',
    'The card and "Next" are pinned to the bottom of the screen, above the home indicator. The status bar and the home indicator are decoration of the example: they are mounted by the device story only.',
    'Props are the data of the step: defaultEnabled (Figma draws the switch on), onEnabledChange, onNext, which receives the state of the switch, and onBack.',
    'The screen is as wide as what it is put in and keeps Figma’s 24px gutters; it is drawn at 402px.',
  ],
  figma: { page: 'Example Screens', components: ['Example / Add Biometrics (22108:29334)'] },
  args: { defaultEnabled: true },
  controls: {
    defaultEnabled: { type: 'boolean' },
  },
  stories: [
    {
      name: 'On a device',
      description:
        'The screen as Figma draws it: in the phone, under the status bar, with the home indicator over the bottom of the display.',
      layout: 'centered',
      render: (args) => (
        <MobileDeviceExample>
          <MobileAddBiometrics key={String(args.defaultEnabled)} {...args} />
        </MobileDeviceExample>
      ),
    },
    {
      name: 'Screen',
      description: 'The screen alone, in a 402×874 frame: what an app renders. No device chrome.',
      layout: 'fullscreen',
      render: (args) => (
        <MobilePlainExample>
          <MobileAddBiometrics key={String(args.defaultEnabled)} {...args} />
        </MobilePlainExample>
      ),
    },
    {
      name: 'Switched off',
      description: 'defaultEnabled={false}. Figma draws only the switch on.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <MobilePlainExample>
          <MobileAddBiometrics defaultEnabled={false} />
        </MobilePlainExample>
      ),
    },
  ],
});
