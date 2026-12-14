import { defineStories } from '@atomize/story';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { PortfolioCover, type PortfolioCoverProps } from './PortfolioCover';

export default defineStories<PortfolioCoverProps>({
  title: 'PortfolioCover',
  level: 'templates',
  component: PortfolioCover,
  description:
    'The cover of an illustrator’s portfolio: a header with a portrait and three links, a greeting next to one sentence about the author, and a row of four large, overlapping pieces of work that runs off the end of the screen.',
  usage: [
    'An example screen of the kit. Figma draws it without instancing any component: the header bar, the pill of links, the greeting and the row of images are page layout written with tokens. It is not exported by the package.',
    'The row of images is measured in the 1728px frame and scales with the page, so it always runs off the end as in Figma; under 768px it is drawn at twice that scale and the greeting sits above the sentence.',
    'The pill of links stays in the bright-light theme and the hero in typeface 2, as Figma pins them; everything else follows the theme around the screen.',
    'The five images are generated from the Figma file (images.ts, by tools/figma/build-template-images.mjs); without a source each one is a token-coloured surface. The screen takes no props of its own.',
  ],
  figma: { page: 'Example Screens', components: ['Example 3 — Portfolio'] },
  stories: [
    {
      name: 'Screen',
      description:
        'The screen in the theme picked in the toolbar. No controls: it takes no props of its own.',
      layout: 'fullscreen',
      controls: false,
    },
    {
      name: 'As drawn in Figma',
      description: 'The axes Figma pins on the frame: dark theme, Project X brand, round radius.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <ThemeProvider theme="dark" brand="project-x" radius="round" asChild>
          <PortfolioCover />
        </ThemeProvider>
      ),
    },
  ],
});
