import { useState } from 'react';
import { defineStories } from '@atomize/story';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { PortfolioGallery, type PortfolioGalleryProps, type PortfolioGalleryTheme } from './PortfolioGallery';

/** The switcher in the header drives the theme of the screen. */
function WiredExample() {
  const [theme, setTheme] = useState<PortfolioGalleryTheme>('dark');
  return (
    <ThemeProvider theme={theme} asChild>
      <PortfolioGallery theme={theme} onThemeChange={setTheme} />
    </ThemeProvider>
  );
}

export default defineStories<PortfolioGalleryProps>({
  title: 'PortfolioGallery',
  level: 'templates',
  component: PortfolioGallery,
  description:
    'The home of a designer’s portfolio: a header with the navigation, a theme switcher and a call to action, three lines of introduction and a loose collage of seven pieces of work.',
  usage: [
    'An example screen of the kit rebuilt with the library: TopNav, Switcher and Button in the header, the rest is page layout. It is not exported by the package.',
    'The introduction and the collage are anchored to the bottom of the screen, where Figma draws them in the 1728×1040 frame. The collage keeps its proportions and scales with the page; under 768px the images fall into two columns and the text into one.',
    'The seven images are generated from the Figma file (images.ts, by tools/figma/build-template-images.mjs); without a source each one is a token-coloured surface.',
    'The only props wire the theme switcher (theme, defaultTheme, onThemeChange). The screen does not change theme by itself: hand the value to a ThemeProvider, as the last story does.',
  ],
  figma: { page: 'Example Screens', components: ['Example 1 — Portfolio'] },
  stories: [
    {
      name: 'Screen',
      description:
        'The screen in the theme picked in the toolbar. No controls: the props only wire the theme switcher.',
      layout: 'fullscreen',
      controls: false,
    },
    {
      name: 'As drawn in Figma',
      description:
        'The axes Figma pins on the frame: dark theme, round radius, typeface 2. The button stays in typeface 1, as in Figma.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <ThemeProvider theme="dark" radius="round" typeface="2" asChild>
          <PortfolioGallery />
        </ThemeProvider>
      ),
    },
    {
      name: 'Theme switcher wired',
      description: 'Controlled: the switcher sets the theme of a ThemeProvider around the screen.',
      layout: 'fullscreen',
      controls: false,
      render: () => <WiredExample />,
    },
  ],
});
