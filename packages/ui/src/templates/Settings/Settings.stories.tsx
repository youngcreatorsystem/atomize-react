import { useState } from 'react';
import { defineStories } from '@atomize/story';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Settings, settingsThemes, type SettingsProps, type SettingsTheme } from './Settings';

/** The switcher of the account menu drives the theme of the screen; `system` leaves the theme around it. */
function WiredExample() {
  const [theme, setTheme] = useState<SettingsTheme>('dark');
  return (
    <ThemeProvider theme={theme === 'system' ? undefined : theme} asChild>
      <Settings defaultAccountMenuOpen theme={theme} onThemeChange={setTheme} />
    </ThemeProvider>
  );
}

export default defineStories<SettingsProps>({
  title: 'Settings',
  level: 'templates',
  component: Settings,
  description:
    'The team page of an app’s settings: the rail of the app with the account menu, the navigation of the settings, a card to invite members and the table of the team with its pagination.',
  usage: [
    'An example screen of the kit rebuilt with the library: Sidebar (collapsed) for the rail, SidebarNav for the pages of the settings, Input and Button in the "Invite members" card, Table with TableCell, Select, IconButton and Pagination, and ListItem, Switcher and Avatar in the account menu. It is not exported by the package.',
    'From 1280px up it is three columns, as in the 1728×1040 frame: the 64px rail, the 280px navigation of the settings and the page, whose card and table are 1008px wide at most. Below 1280px the navigation of the settings moves above the page; below 768px the gutters tighten and the button of the card goes under its field. The table scrolls sideways inside its surface when its columns do not fit.',
    'The avatar at the bottom of the rail opens the account menu: the profile, a theme switcher and three links. The props wire the two things the screen can report: the theme picked in that switcher (theme, defaultTheme, onThemeChange) and whether the menu is open (accountMenuOpen, defaultAccountMenuOpen, onAccountMenuOpenChange). The screen does not change theme by itself: hand the value to a ThemeProvider, as the last story does.',
    'The rail is a Sidebar: its header expands it, with the labels Figma does not draw. The role selects, the pagination, the invite field and the row actions work as the components do; the example sends and loads nothing.',
    'The four photographs (the profile and three members) are generated from the Figma file (images.ts, by tools/figma/build-template-images.mjs); without a source the screen draws the fallback of an Avatar.',
  ],
  figma: { page: 'Example Screens', components: ['Example 2 — Settings'] },
  args: { defaultTheme: 'system', defaultAccountMenuOpen: false },
  controls: {
    defaultTheme: {
      type: 'radio',
      options: settingsThemes,
      description: 'The option selected in the theme switcher of the account menu at first.',
    },
    defaultAccountMenuOpen: {
      type: 'boolean',
      description: 'Whether the account menu starts open. Use the avatar of the rail afterwards.',
    },
  },
  stories: [
    {
      name: 'Screen',
      description:
        'The screen in the theme picked in the toolbar, with the account menu closed: press the avatar at the bottom of the rail to open it.',
      layout: 'fullscreen',
    },
    {
      name: 'As drawn in Figma',
      description:
        'The axes Figma pins on the frame (dark theme, Project Y brand, quaternary accent, round radius) and the account menu open, as the frame shows it.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <ThemeProvider theme="dark" brand="project-y" accent="quaternary" radius="round" asChild>
          <Settings defaultAccountMenuOpen />
        </ThemeProvider>
      ),
    },
    {
      name: 'Theme switcher wired',
      description:
        'Controlled: the switcher of the account menu sets the theme of a ThemeProvider around the screen.',
      layout: 'fullscreen',
      controls: false,
      render: () => <WiredExample />,
    },
  ],
});
