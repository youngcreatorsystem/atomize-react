import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { NavIndicator, navIndicatorCounts, type NavIndicatorProps } from './NavIndicator';

const countNames = { 2: 'Two dots', 3: 'Three dots', 4: 'Four dots' } as const;

const countStories: Story<NavIndicatorProps>[] = navIndicatorCounts.map((count) => ({
  name: countNames[count],
  description: `A sequence of ${count} items, the first one current.`,
  controls: false,
  render: () => <NavIndicator count={count} label={`1 of ${count}`} />,
}));

export default defineStories<NavIndicatorProps>({
  title: 'NavIndicator',
  level: 'atoms',
  component: NavIndicator,
  description:
    'A row of dots that shows where you are in a short sequence — the slides of a carousel, the steps of an onboarding — with the current one drawn as a pill.',
  usage: [
    'Put it under or over the content it tracks, set count to the number of items and current to the position of the one on screen, starting from zero.',
    'Figma draws it with two, three or four dots, so those are the counts it takes. The current item is always drawn as the hollow pill.',
    'It only shows position: it is not a control and cannot be focused. Give people real buttons, or swipe, to move between items.',
    'On its own the row is decorative. Pass label (for example "Slide 2 of 4") to expose it as an image with that name, unless the position is already announced by something else.',
  ],
  figma: { page: 'Miscellaneous', components: ['Nav_indicator'] },
  args: { count: 4, current: 0 },
  controls: {
    count: { type: 'number', min: 2, max: 4, step: 1 },
    current: { type: 'number', min: 0, max: 3, step: 1, description: 'Zero-based position.' },
    label: { type: 'text', description: 'Accessible name. Empty means decorative.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...countStories,
    {
      name: 'Counts',
      description: 'Two, three and four dots. The row hugs its dots, 6px apart.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {navIndicatorCounts.map((count) => (
            <Labeled key={count} label={`count ${count}`}>
              <NavIndicator count={count} />
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Position',
      description: 'The pill moves along the row as the current item changes.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {[0, 1, 2, 3].map((current) => (
            <Labeled key={current} label={`current ${current}`}>
              <NavIndicator count={4} current={current} />
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Labelled',
      description:
        'With a label the row is one image with that name; the dots inside stay hidden from assistive tech.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row>
          <NavIndicator count={3} current={0} label="Step 1 of 3" />
          <NavIndicator count={3} current={1} label="Step 2 of 3" />
          <NavIndicator count={3} current={2} label="Step 3 of 3" />
        </Row>
      ),
    },
  ],
});
