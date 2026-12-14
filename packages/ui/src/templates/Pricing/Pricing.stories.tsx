import { useState } from 'react';
import { defineStories } from '@atomize/story';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Pricing, pricingBillingPeriods, type PricingBillingPeriod, type PricingProps } from './Pricing';

/** The caller owns the selection and shows it. */
function ControlledExample() {
  const [billing, setBilling] = useState<PricingBillingPeriod>('yearly');
  return <Pricing billing={billing} onBillingChange={setBilling} />;
}

export default defineStories<PricingProps>({
  title: 'Pricing',
  level: 'templates',
  component: Pricing,
  description:
    'The pricing page of a product: a floating header with the logo, the navigation and two actions, a heading, a monthly/yearly switcher and three plans side by side.',
  usage: [
    'An example screen of the kit rebuilt with the library: Logomark, TopNav and Button in the header, then Switcher and three PriceCard (type 2) filled with PlanFeature rows. It is not exported by the package.',
    'The header and the content share a 1440px column. The cards keep the 360px Figma gives them and wrap, centred, when three do not fit; on a phone a card takes the width of the screen and the navigation moves under the logo and the actions.',
    'The middle plan carries the "secondary" colour role, as Figma pins it, so its button takes another brand colour. Everything else follows the theme around the screen.',
    'The only props wire the billing switcher (billing, defaultBilling, onBillingChange). Figma draws the monthly prices only: selecting Yearly does not change the cards.',
  ],
  figma: { page: 'Example Screens', components: ['Example 4 — Pricing'] },
  args: { defaultBilling: 'monthly' },
  controls: {
    billing: {
      type: 'radio',
      options: pricingBillingPeriods,
      description: 'Controls the switcher: once set, clicking it no longer changes the selection.',
    },
  },
  stories: [
    {
      name: 'Screen',
      description: 'The screen in the theme picked in the toolbar, with the billing switcher uncontrolled.',
      layout: 'fullscreen',
    },
    {
      name: 'As drawn in Figma',
      description: 'The axes Figma pins on the frame: dark theme, Atomize brand, round radius.',
      layout: 'fullscreen',
      controls: false,
      render: () => (
        <ThemeProvider theme="dark" brand="atomize" radius="round" asChild>
          <Pricing />
        </ThemeProvider>
      ),
    },
    {
      name: 'Yearly selected',
      description: 'Controlled, starting on Yearly. The prices stay the monthly ones Figma draws.',
      layout: 'fullscreen',
      controls: false,
      render: () => <ControlledExample />,
    },
  ],
});
