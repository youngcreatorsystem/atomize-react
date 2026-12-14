import { defineStories } from '@atomize/story';
import { MobileDeviceExample, MobilePlainExample } from '../shared/mobile';
import { MobileOnboarding, type MobileOnboardingProps } from './MobileOnboarding';

export default defineStories<MobileOnboardingProps>({
  title: 'MobileOnboarding',
  level: 'templates',
  component: MobileOnboarding,
  description:
    'Mobile template: the first screen of an app. A photograph that fades into the surface and, at the bottom, a centred heading, the position in the sequence, "Get started" and the legal note.',
  usage: [
    'The template is the screen: one main with the heading, a NavIndicator exposed as "Step 1 of 3", the button and the note. The photograph is decorative.',
    'The photograph is an image fill of the Figma frame: it is generated from the Figma file (images.ts, by tools/figma/build-template-images.mjs); without a source it is a plain surface. backgroundSrc replaces it.',
    'Everything is pinned to the bottom of the screen, above the home indicator. The status bar and the home indicator are decoration of the example: they are mounted by the device story only.',
    'Props: backgroundSrc and onGetStarted. The copy is the one Figma writes.',
    'The screen is as wide as what it is put in and keeps Figma’s 24px gutters; the photograph covers it at any size. It is drawn at 402px.',
  ],
  figma: { page: 'Example Screens', components: ['Example / Onboarding (22143:25518)'] },
  controls: {
    backgroundSrc: { type: 'text' },
  },
  stories: [
    {
      name: 'On a device',
      description:
        'The screen as Figma draws it: in the phone, under the status bar, with the home indicator over the bottom of the display.',
      layout: 'centered',
      render: (args) => (
        <MobileDeviceExample>
          <MobileOnboarding {...args} backgroundSrc={args.backgroundSrc || undefined} />
        </MobileDeviceExample>
      ),
    },
    {
      name: 'Screen',
      description: 'The screen alone, in a 402×874 frame: what an app renders. No device chrome.',
      layout: 'fullscreen',
      render: (args) => (
        <MobilePlainExample>
          <MobileOnboarding {...args} backgroundSrc={args.backgroundSrc || undefined} />
        </MobilePlainExample>
      ),
    },
  ],
});
