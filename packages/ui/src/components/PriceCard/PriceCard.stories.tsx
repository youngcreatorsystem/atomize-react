import { defineStories, Labeled, Row, Stack, type Story } from '@atomize/story';
import { IconStar } from '../../icons';
import { Button } from '../Button';
import { PlanFeature } from '../PlanFeature';
import {
  PriceCard,
  priceCardActionsLayouts,
  priceCardVariants,
  type PriceCardProps,
  type PriceCardVariant,
} from './PriceCard';

/** The width Figma draws the card at; in a page it fills its container. */
const column = { inlineSize: '100%', maxInlineSize: 360 } as const;

/** The eight rows Figma draws: six included, two not. */
const figmaFeatures = (
  <>
    <PlanFeature>Feature</PlanFeature>
    <PlanFeature>Feature</PlanFeature>
    <PlanFeature>Feature</PlanFeature>
    <PlanFeature>Feature</PlanFeature>
    <PlanFeature>Feature</PlanFeature>
    <PlanFeature>Feature</PlanFeature>
    <PlanFeature state="not-available">Feature</PlanFeature>
    <PlanFeature state="not-available">Feature</PlanFeature>
  </>
);

/** Figma "Horizontal_CTAs": a neutral and a secondary button, size lg. */
const stackedActions = (
  <>
    <Button variant="neutral" size="lg">
      Select Plan
    </Button>
    <Button variant="secondary" size="lg">
      Start a 30-day Trial
    </Button>
  </>
);

/** Figma "Vertical_CTAs": a secondary and a neutral button, size md. */
const inlineActions = (
  <>
    <Button variant="secondary">Start a 30-day Trial</Button>
    <Button variant="neutral">Select Plan</Button>
  </>
);

const variantNotes: Record<PriceCardVariant, string> = {
  '1': 'Header, features, then the actions at the bottom with an optional note above them. For plans compared feature by feature.',
  '2': 'The actions sit right under the price and the features follow. For long feature lists, so the call to action stays in view.',
};

/** One variant as Figma draws it, then with the other layout of the actions. */
function VariantSheet({ variant }: { variant: PriceCardVariant }) {
  const shared = {
    style: column,
    name: 'Professional',
    description: 'A short description goes here.',
    price: '$59',
    period: '/ one-time payment',
    emoji: '🏄‍♂️',
    subHeader: 'Everything in Starter +',
  };
  return (
    <Row align="start">
      <Labeled label="Stacked actions">
        {variant === '1' ? (
          <PriceCard
            {...shared}
            actionDescription="Use code FEELINGLUCKY for 50% discount"
            actions={stackedActions}
          >
            {figmaFeatures}
          </PriceCard>
        ) : (
          <PriceCard {...shared} variant="2" actions={stackedActions}>
            {figmaFeatures}
          </PriceCard>
        )}
      </Labeled>
      <Labeled label="Inline actions, recommended">
        {variant === '1' ? (
          <PriceCard {...shared} recommended="Recommended" actionsLayout="inline" actions={inlineActions}>
            {figmaFeatures}
          </PriceCard>
        ) : (
          <PriceCard
            {...shared}
            variant="2"
            recommended="Recommended"
            actionsLayout="inline"
            actions={inlineActions}
          >
            {figmaFeatures}
          </PriceCard>
        )}
      </Labeled>
    </Row>
  );
}

const variantStories: Story<PriceCardProps>[] = priceCardVariants.map((variant) => ({
  name: `Type ${variant}`,
  description: variantNotes[variant],
  layout: 'padded',
  controls: false,
  render: () => <VariantSheet variant={variant} />,
}));

export default defineStories<PriceCardProps>({
  title: 'PriceCard',
  level: 'organisms',
  component: PriceCard,
  description:
    'A pricing plan on a card: name, price and period, an optional icon and "recommended" tag, the list of features and the calls to action.',
  usage: [
    'Put one card per plan side by side and keep the same features in the same order, marking the missing ones as not-available: plans are compared line by line.',
    'Recommend one plan at most. The tag is the only thing that sets it apart, so it has to mean something.',
    'Pass the price already formatted, with its currency; the period says what it buys ("/ month", "/ one-time payment").',
    'The name is a heading: set headingLevel so the cards sit under the heading of their section. The features are announced as a list.',
    'Use a neutral button for the main action and a secondary one for the alternative: size lg when stacked, md when inline.',
  ],
  figma: { page: 'Pricing', components: ['Price_card'] },
  args: {
    variant: '1',
    name: 'Professional',
    description: 'A short description goes here.',
    price: '$59',
    period: '/ one-time payment',
    emoji: '🏄‍♂️',
    subHeader: 'Everything in Starter +',
    actionDescription: 'Use code FEELINGLUCKY for 50% discount',
    actionsLayout: 'stacked',
    headingLevel: 3,
    children: figmaFeatures,
    actions: stackedActions,
    style: column,
  },
  controls: {
    variant: { type: 'radio', options: priceCardVariants },
    name: { type: 'text' },
    description: { type: 'text' },
    price: { type: 'text' },
    period: { type: 'text' },
    emoji: { type: 'text' },
    icon: { type: 'icon' },
    recommended: { type: 'text' },
    subHeader: { type: 'text' },
    actionDescription: { type: 'text', description: 'Drawn in variant 1 only.' },
    actionsLayout: { type: 'radio', options: priceCardActionsLayouts },
    headingLevel: { type: 'number', min: 1, max: 6, step: 1 },
  },
  stories: [
    { name: 'Playground', description: 'Every prop, editable from the Controls panel.' },
    ...variantStories,
    {
      name: 'Header',
      description:
        'The emoji pill, the icon and the recommended tag are optional. Without an icon the name moves below the tag.',
      layout: 'padded',
      controls: false,
      render: () => (
        <Row align="start">
          <Labeled label="Emoji">
            <PriceCard style={column} name="Starter" price="$19" period="/ month" emoji="🌱" />
          </Labeled>
          <Labeled label="Icon">
            <PriceCard style={column} name="Starter" price="$19" period="/ month" icon={<IconStar />} />
          </Labeled>
          <Labeled label="Icon and tag">
            <PriceCard
              style={column}
              name="Starter"
              price="$19"
              period="/ month"
              icon={<IconStar />}
              recommended="Recommended"
            />
          </Labeled>
          <Labeled label="Tag only">
            <PriceCard style={column} name="Starter" price="$19" period="/ month" recommended="Recommended" />
          </Labeled>
          <Labeled label="Name and price only">
            <PriceCard style={column} name="Starter" price="$19" />
          </Labeled>
        </Row>
      ),
    },
    {
      name: 'Actions',
      description:
        'Stacked: full-width lg buttons (Figma "Horizontal_CTAs"). Inline: md buttons sharing the width (Figma "Vertical_CTAs").',
      layout: 'padded',
      controls: false,
      render: () => (
        <Stack>
          {priceCardActionsLayouts.map((layout) => (
            <Labeled key={layout} label={layout === 'stacked' ? 'Stacked' : 'Inline'}>
              <PriceCard
                style={column}
                name="Professional"
                price="$59"
                period="/ one-time payment"
                actionsLayout={layout}
                actions={layout === 'stacked' ? stackedActions : inlineActions}
              />
            </Labeled>
          ))}
        </Stack>
      ),
    },
    {
      name: 'Pricing table',
      description:
        'Three plans in a grid: the same features in the same order, one plan recommended, real feature rows.',
      layout: 'padded',
      controls: false,
      render: () => (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            alignItems: 'start',
            gap: 'var(--az-space-5xl)',
            inlineSize: '100%',
          }}
        >
          <PriceCard
            name="Starter"
            description="For personal projects."
            price="$0"
            period="/ forever"
            emoji="🌱"
            actions={
              <Button variant="secondary" size="lg">
                Get started
              </Button>
            }
          >
            <PlanFeature trailText="3">Projects</PlanFeature>
            <PlanFeature trailText="1">Team members</PlanFeature>
            <PlanFeature state="not-available">Custom domains</PlanFeature>
            <PlanFeature state="not-available">Single sign-on</PlanFeature>
          </PriceCard>
          <PriceCard
            name="Professional"
            description="For freelancers and small teams."
            price="$59"
            period="/ one-time payment"
            emoji="🏄‍♂️"
            recommended="Recommended"
            subHeader="Everything in Starter +"
            actionDescription="Use code FEELINGLUCKY for 50% discount"
            actions={stackedActions}
          >
            <PlanFeature trailText="Unlimited">Projects</PlanFeature>
            <PlanFeature trailText="5">Team members</PlanFeature>
            <PlanFeature tag="New">Custom domains</PlanFeature>
            <PlanFeature state="not-available">Single sign-on</PlanFeature>
          </PriceCard>
          <PriceCard
            name="Enterprise"
            description="For organisations with their own rules."
            price="$199"
            period="/ month"
            emoji="🏢"
            subHeader="Everything in Professional +"
            actions={
              <Button variant="secondary" size="lg">
                Contact sales
              </Button>
            }
          >
            <PlanFeature trailText="Unlimited">Projects</PlanFeature>
            <PlanFeature trailText="Unlimited">Team members</PlanFeature>
            <PlanFeature>Custom domains</PlanFeature>
            <PlanFeature description="SAML and OIDC.">Single sign-on</PlanFeature>
          </PriceCard>
        </div>
      ),
    },
  ],
});
