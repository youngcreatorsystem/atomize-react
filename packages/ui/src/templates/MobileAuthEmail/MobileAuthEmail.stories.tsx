import { defineStories } from '@atomize/story';
import { Keyboard } from '../../components/Keyboard';
import { MobileDeviceExample, MobilePlainExample } from '../shared/mobile';
import { MobileAuthEmail, type MobileAuthEmailProps } from './MobileAuthEmail';

export default defineStories<MobileAuthEmailProps>({
  title: 'MobileAuthEmail',
  level: 'templates',
  component: MobileAuthEmail,
  description:
    'Mobile template: the first step of the authentication flow. A back control, a heading, the e-mail field, "Continue" and the referral link.',
  usage: [
    'The template is the screen: a header with the back control and a main with a real form. The field is named by the heading and described by the sentence under it, and "Continue" submits the form.',
    'Figma draws the field filled with a sample address and the on-screen keyboard open. The keyboard, the status bar and the home indicator are decoration of the example: they are mounted by the device story only, never by the template.',
    'Props are the data of the step: defaultEmail, onSubmit, onBack and referralHref. The next step is MobileAuthCode.',
    'The screen is as wide as what it is put in and keeps Figma’s 24px gutters; it is drawn at 402px.',
  ],
  figma: { page: 'Example Screens', components: ['Example / Authentication - Email (22143:25610)'] },
  args: { defaultEmail: 'youremail***@gmail.com', referralHref: '#referral-code' },
  controls: {
    defaultEmail: { type: 'text' },
    referralHref: { type: 'text' },
  },
  stories: [
    {
      name: 'On a device',
      description:
        'The screen as Figma draws it: in the phone, under the status bar, with the upper-case keyboard over the bottom of the display. The keyboard is a picture.',
      layout: 'centered',
      render: (args) => (
        <MobileDeviceExample bottomBar={<Keyboard variant="upper-case" />} insetBottom="21.5rem">
          <MobileAuthEmail key={args.defaultEmail} {...args} />
        </MobileDeviceExample>
      ),
    },
    {
      name: 'Screen',
      description: 'The screen alone, in a 402×874 frame: what an app renders. No device chrome.',
      layout: 'fullscreen',
      render: (args) => (
        <MobilePlainExample>
          <MobileAuthEmail key={args.defaultEmail} {...args} />
        </MobilePlainExample>
      ),
    },
  ],
});
