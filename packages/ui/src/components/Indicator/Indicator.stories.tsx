import type { ReactNode } from 'react';
import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { Indicator, indicatorStates, type IndicatorProps, type IndicatorState } from './Indicator';

const stateNotes: Record<IndicatorState, string> = {
  active: 'The current item as a hollow pill: 32×16, a 5px band around an opening.',
  'active-2': 'The current item as a solid pill: 22×8 in a 24×16 box. The stronger of the two looks.',
  inactive: 'Any other item: an 8px dot in an 8×16 box.',
};

const title = (state: string) => state.charAt(0).toUpperCase() + state.slice(1).replace('-', ' ');

/** A row of indicators 6px apart, as Figma lays them out in Nav_indicator. */
function Dots({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <span
      role={label ? 'group' : undefined}
      aria-label={label}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--az-space-sm)' }}
    >
      {children}
    </span>
  );
}

const stateStories: Story<IndicatorProps>[] = indicatorStates.map((state) => ({
  name: title(state),
  description: stateNotes[state],
  args: { state },
}));

export default defineStories<IndicatorProps>({
  title: 'Indicator',
  level: 'atoms',
  component: Indicator,
  description:
    'One step of a position indicator: a dot for each item of a carousel, an onboarding flow or a set of pages, with the current one drawn as a pill.',
  usage: [
    'Line up one indicator per item and set state on the current one. Use the same active look, active or active-2, across a product.',
    'The indicator only shows position: it is not a control. To let people jump to an item, put it inside a button that has its own accessible name.',
    'On its own the indicator is decorative. Either name the whole row (for example "Slide 2 of 4") or pass label to each indicator: a labelled active indicator is exposed with aria-current.',
  ],
  figma: { page: 'Miscellaneous', components: ['Indicator'] },
  args: { state: 'inactive' },
  controls: {
    state: { type: 'radio', options: indicatorStates },
    label: { type: 'text', description: 'Accessible name. Empty means decorative.' },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...stateStories,
    {
      name: 'States',
      description: 'The three states side by side. All are 16px tall; only the width changes.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {indicatorStates.map((state) => (
            <Labeled key={state} label={state}>
              <Indicator state={state} />
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'In a row',
      description:
        'How it is meant to be used: one per item, the current one active. Each indicator is labelled here, so the active one is announced as current.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          <Labeled label="active">
            <Dots label="Slides">
              <Indicator state="active" label="Slide 1" />
              <Indicator label="Slide 2" />
              <Indicator label="Slide 3" />
              <Indicator label="Slide 4" />
            </Dots>
          </Labeled>
          <Labeled label="active-2">
            <Dots label="Onboarding steps">
              <Indicator label="Step 1" />
              <Indicator state="active-2" label="Step 2" />
              <Indicator label="Step 3" />
              <Indicator label="Step 4" />
            </Dots>
          </Labeled>
        </Stack>
      ),
    },
    {
      name: 'Position',
      description: 'The active indicator moves along the row as the current item changes.',
      controls: false,
      render: () => (
        <Row>
          {[0, 1, 2].map((current) => (
            <Dots key={current}>
              {[0, 1, 2].map((index) => (
                <Indicator key={index} state={index === current ? 'active' : 'inactive'} />
              ))}
            </Dots>
          ))}
        </Row>
      ),
    },
  ],
});
