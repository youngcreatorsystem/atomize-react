import { defineStories, Labeled, Stack } from '@atomize/story';
import { IconDown, IconUp, IconUsers, IconWallet } from '../../icons';
import { DashboardInfo, type DashboardInfoProps } from './DashboardInfo';

/** The width Figma draws the card at; in a page it fills its container. */
const column = { inlineSize: '100%', maxInlineSize: 400 } as const;

export default defineStories<DashboardInfoProps>({
  title: 'DashboardInfo',
  level: 'molecules',
  component: DashboardInfo,
  description:
    'A figure of a dashboard at a glance: what it measures, its value and how much it moved, on a raised card.',
  usage: [
    'Use one card per figure and line several up in a grid: the card fills its column.',
    'Pass the value and the change already formatted: the card does not know the currency or the locale.',
    'Figma draws only a positive change, in green with an up arrow. Until a negative one is designed, say the direction in the text or in the label of the icon, never with the colour alone.',
    'The icons are decorative and the card is not interactive: to open a detail view, put a link next to it or around your own content.',
  ],
  figma: { page: 'Dashboard', components: ['Dashboard_info'] },
  args: { label: 'All Revenue:', value: '$1820.27', change: '24%' },
  controls: {
    label: { type: 'text' },
    value: { type: 'text' },
    change: { type: 'text' },
    labelIcon: { type: 'icon' },
    changeIcon: { type: 'icon' },
    icon: { type: 'icon' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
      args: { style: column },
    },
    {
      name: 'Default',
      description: 'The card as Figma draws it: info icon, value, positive change and the arrow badge.',
      layout: 'padded',
      controls: false,
      render: () => <DashboardInfo style={column} label="All Revenue:" value="$1820.27" change="24%" />,
    },
    {
      name: 'Slots',
      description: 'The change and the three icons are optional; each icon can be replaced.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack style={column}>
          <Labeled label="Without change">
            <DashboardInfo style={column} label="Orders:" value="312" />
          </Labeled>
          <Labeled label="Without icons">
            <DashboardInfo
              style={column}
              label="All Revenue:"
              value="$1820.27"
              change="24%"
              labelIcon={null}
              changeIcon={null}
              icon={null}
            />
          </Labeled>
          <Labeled label="Other icons">
            <DashboardInfo
              style={column}
              label="Customers:"
              value="1,204"
              change="8%"
              labelIcon={<IconUsers />}
              changeIcon={<IconUp label="Up" />}
              icon={<IconWallet />}
            />
          </Labeled>
          <Labeled label="Direction named for assistive technology">
            <DashboardInfo
              style={column}
              label="Refunds:"
              value="$40.00"
              change="3% less than last month"
              changeIcon={<IconDown label="Down" />}
            />
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'In a grid',
      description: 'Cards fill their column and wrap long values instead of overflowing.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
            gap: 'var(--az-space-3xl)',
            inlineSize: '100%',
          }}
        >
          <DashboardInfo label="All Revenue:" value="$1820.27" change="24%" />
          <DashboardInfo label="Orders:" value="312" change="12%" />
          <DashboardInfo label="Average order value:" value="$5.83" change="2%" />
        </div>
      ),
    },
  ],
});
