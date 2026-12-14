import { defineStories } from '@atomize/story';
import { MobileDeviceExample, MobilePlainExample } from '../shared/mobile';
import { portfolioRanges } from './data';
import { MobilePortfolio, type MobilePortfolioProps } from './MobilePortfolio';

export default defineStories<MobilePortfolioProps>({
  title: 'MobilePortfolio',
  level: 'templates',
  component: MobilePortfolio,
  description:
    'Mobile template: the home of a wallet. The account, the balance with its chart and range switcher, the three main actions, the list of assets and the docked navigation.',
  usage: [
    'The template is the screen: a header with the account, a main with the balance, the chart, the actions and the assets, and the bottom navigation as its own landmark. The heading of the page is kept for assistive technology; "Your assets" heads the list.',
    'The range switcher is the TopNav Figma draws: picking a range moves the selection and calls onRangeChange. The line is the sample Figma draws, whatever the range: load real data from the callback.',
    'The navigation is docked: it sticks to the bottom of the screen and the content scrolls under it, as in Figma, where the last asset lies under it.',
    'The portrait is an image fill of the Figma frame: it is generated from the Figma file (images.ts, by tools/figma/build-template-images.mjs); without a source it is a plain surface. avatarSrc replaces it.',
    'The status bar and the home indicator are decoration of the example: the device story mounts the first and switches on the second, which the navigation draws itself.',
    'The screen is as wide as what it is put in and keeps Figma’s 24px gutters; the line of the chart stretches with it. It is drawn at 402px.',
  ],
  figma: { page: 'Example Screens', components: ['Example / Portfolio (22102:74553)'] },
  args: { defaultRange: '1H', homeIndicator: false },
  controls: {
    defaultRange: { type: 'select', options: portfolioRanges },
    homeIndicator: { type: 'boolean' },
    avatarSrc: { type: 'text' },
  },
  stories: [
    {
      name: 'On a device',
      description:
        'The screen as Figma draws it: in the phone, under the status bar, with the home indicator under the navigation. Figma lays no browser bar over this screen.',
      layout: 'centered',
      args: { homeIndicator: true },
      render: (args) => (
        <MobileDeviceExample bottomBar={null} insetBottom="0px">
          <MobilePortfolio key={args.defaultRange} {...args} avatarSrc={args.avatarSrc || undefined} />
        </MobileDeviceExample>
      ),
    },
    {
      name: 'Screen',
      description:
        'The screen alone, in a 402×874 frame: what an app renders. No device chrome; the frame scrolls and the navigation stays at its bottom.',
      layout: 'fullscreen',
      render: (args) => (
        <MobilePlainExample>
          <MobilePortfolio key={args.defaultRange} {...args} avatarSrc={args.avatarSrc || undefined} />
        </MobilePlainExample>
      ),
    },
  ],
});
