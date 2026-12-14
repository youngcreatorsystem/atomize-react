import { defineStories } from '@atomize/story';
import { Keyboard } from '../../components/Keyboard';
import { MobileDeviceExample, MobilePlainExample } from '../shared/mobile';
import { MobileAuthCode, type MobileAuthCodeProps } from './MobileAuthCode';

export default defineStories<MobileAuthCodeProps>({
  title: 'MobileAuthCode',
  level: 'templates',
  component: MobileAuthCode,
  description:
    'Mobile template: the second step of the authentication flow. A back control, a heading, the six cells of the verification code, "Resend code", "Continue" and the referral link.',
  usage: [
    'The template is the screen: a header with the back control and a main with a real form. The cells are one OtpField, named by the heading and described by the sentence under it; "Continue" submits the code as one value.',
    'Figma draws the code entered and the numeric keyboard open. The keyboard, the status bar and the home indicator are decoration of the example: they are mounted by the device story only, never by the template.',
    'Props are the data of the step: email (the address in the sentence), defaultCode, onSubmit, onResend, onBack and referralHref. The step before is MobileAuthEmail.',
    'The screen is as wide as what it is put in and keeps Figma’s 24px gutters; the cells share the width. It is drawn at 402px.',
  ],
  figma: { page: 'Example Screens', components: ['Example / Authentication - Code entered (22143:25755)'] },
  args: { email: 'youremail***@gmail.com', defaultCode: '852330', referralHref: '#referral-code' },
  controls: {
    email: { type: 'text' },
    referralHref: { type: 'text' },
  },
  stories: [
    {
      name: 'On a device',
      description:
        'The screen as Figma draws it: in the phone, under the status bar, with the number pad over the bottom of the display. The keyboard is a picture.',
      layout: 'centered',
      render: (args) => (
        <MobileDeviceExample bottomBar={<Keyboard variant="numeric" />} insetBottom="20rem">
          <MobileAuthCode {...args} />
        </MobileDeviceExample>
      ),
    },
    {
      name: 'Screen',
      description: 'The screen alone, in a 402×874 frame: what an app renders. No device chrome.',
      layout: 'fullscreen',
      render: (args) => (
        <MobilePlainExample>
          <MobileAuthCode {...args} />
        </MobilePlainExample>
      ),
    },
    {
      name: 'Empty code',
      description: 'Before anything is typed: defaultCode="". Figma draws only the entered state.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <MobilePlainExample>
          <MobileAuthCode defaultCode="" />
        </MobilePlainExample>
      ),
    },
  ],
});
