import { defineStories, Labeled, Stack, type Story } from '@atomize/story';
import { PlanFeature, planFeatureStates, type PlanFeatureProps, type PlanFeatureState } from './PlanFeature';

/** The width Figma draws the row at; in a page it fills its container. */
const column = { inlineSize: '100%', maxInlineSize: 368 } as const;

const stateNotes: Record<PlanFeatureState, string> = {
  available: 'The plan includes the feature: a check and full-contrast text.',
  'not-available':
    'The plan does not include the feature: a dash, quieter text and a greyed-out tag. The icon says "Not included" to assistive technology.',
};

const title = (state: string) => state.charAt(0).toUpperCase() + state.slice(1).replace('-', ' ');

/** One state with every optional part switched on in turn, as in the Figma set. */
function StateSheet({ state }: { state: PlanFeatureState }) {
  return (
    <Stack style={column}>
      <Labeled label="Name only">
        <PlanFeature state={state} style={column}>
          Feature
        </PlanFeature>
      </Labeled>
      <Labeled label="Secondary text">
        <PlanFeature state={state} style={column} secondaryText="• Secondary">
          Feature
        </PlanFeature>
      </Labeled>
      <Labeled label="Description">
        <PlanFeature state={state} style={column} description="Description">
          Feature
        </PlanFeature>
      </Labeled>
      <Labeled label="Trailing text">
        <PlanFeature state={state} style={column} trailText="Trail">
          Feature
        </PlanFeature>
      </Labeled>
      <Labeled label="Tag">
        <PlanFeature state={state} style={column} tag="Label">
          Feature
        </PlanFeature>
      </Labeled>
      <Labeled label="Everything">
        <PlanFeature
          state={state}
          style={column}
          secondaryText="• Secondary"
          description="Description"
          trailText="Trail"
          tag="Label"
        >
          Feature
        </PlanFeature>
      </Labeled>
    </Stack>
  );
}

const stateStories: Story<PlanFeatureProps>[] = planFeatureStates.map((state) => ({
  name: title(state),
  description: stateNotes[state],
  layout: 'padded',
  controls: false,
  render: () => <StateSheet state={state} />,
}));

export default defineStories<PlanFeatureProps>({
  title: 'PlanFeature',
  level: 'molecules',
  component: PlanFeature,
  description:
    'One feature of a pricing plan: a check or a dash, the name and optional secondary text, description, trailing text and tag.',
  usage: [
    'Stack the rows inside a PriceCard, which turns them into a list. Elsewhere wrap each row in a list item, so the number of features is announced.',
    'List the same features in the same order in every plan, and mark the missing ones as not-available instead of leaving them out: plans are compared line by line.',
    'The check and the dash are named "Included" and "Not included" for assistive technology. Pass stateLabel to translate them.',
    'Keep the name to a few words. Put limits and quantities in the trailing text, explanations in the description.',
  ],
  figma: { page: 'Pricing', components: ['Plan_feature'] },
  args: { children: 'Feature', state: 'available' },
  controls: {
    state: { type: 'radio', options: planFeatureStates },
    children: { type: 'text', description: 'Name of the feature.' },
    secondaryText: { type: 'text' },
    description: { type: 'text' },
    trailText: { type: 'text' },
    tag: { type: 'text' },
    stateLabel: { type: 'text' },
  },
  stories: [
    {
      name: 'Playground',
      description: 'Every prop, editable from the Controls panel.',
      args: { style: column },
    },
    ...stateStories,
    {
      name: 'In a list',
      description: 'A plan compared line by line: each row sits in a list item.',
      layout: 'padded',
      controls: false,
      render: () => (
        <ul style={{ ...column, margin: 0, padding: 0, listStyle: 'none' }}>
          <li>
            <PlanFeature trailText="Unlimited">Projects</PlanFeature>
          </li>
          <li>
            <PlanFeature trailText="5">Team members</PlanFeature>
          </li>
          <li>
            <PlanFeature description="Connect the domains you already own." tag="New">
              Custom domains
            </PlanFeature>
          </li>
          <li>
            <PlanFeature secondaryText="• 30 days">Version history</PlanFeature>
          </li>
          <li>
            <PlanFeature state="not-available">Single sign-on</PlanFeature>
          </li>
          <li>
            <PlanFeature state="not-available" tag="Soon">
              Audit log
            </PlanFeature>
          </li>
        </ul>
      ),
    },
  ],
});
