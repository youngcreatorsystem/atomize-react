import { defineStories } from '@atomize/story';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Landing, type LandingProps } from './Landing';

export default defineStories<LandingProps>({
  title: 'Landing',
  level: 'templates',
  component: Landing,
  description:
    'The landing page of the kit itself: a floating header with the logo, the navigation and two actions, a headline with two calls to action, and a collage of the library’s own components.',
  usage: [
    'An example screen of the kit rebuilt with the library: Logo, TopNav and Button in the header, then a collage of ToastCard, Chart, ListItem, Switcher, FloatingInput, Toggle, Checkbox, IconButtonGroup, FeatureIcon, Wallet, TokenPair, AvatarGroup, MenuPanel and DatePicker, held by the cards Figma draws around them. It is not exported by the package and takes no props of its own: there is nothing to edit in the Controls panel.',
    'The collage is a picture of the kit, not a part of the page to operate: it is inert and hidden from assistive technology, and named by one sentence. The only controls of the screen are the links and buttons of the header and the two calls to action.',
    'The header and the content share a 1440px column. The collage keeps its components at their real size: the columns that do not fit are left out from the last (four from 1360px of room, then three, two and one), and on a phone the first column narrows with the frame. The two cut-out pictures behind the hero shrink with the page and are left out on a phone.',
    'The header is pinned to the dark theme and the checkbox to the regular radius, as in Figma. Everything else follows the theme around the screen.',
  ],
  figma: { page: 'Example Screens', components: ['Example 5 — Landing'] },
  stories: [
    {
      name: 'Screen',
      description: 'The screen in the theme picked in the toolbar.',
      layout: 'fullscreen',
      controls: false,
    },
    {
      name: 'As drawn in Figma',
      description:
        'The axes Figma pins on the frame: light theme, Project X brand, tertiary colour role, round radius.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <ThemeProvider theme="light" brand="project-x" accent="tertiary" radius="round" asChild>
          <Landing />
        </ThemeProvider>
      ),
    },
  ],
});
