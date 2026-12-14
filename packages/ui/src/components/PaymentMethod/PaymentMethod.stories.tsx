import { defineStories, Labeled, Row } from '@atomize/story';
import { PaymentMethod, paymentMethodNames, type PaymentMethodProps } from './PaymentMethod';

export default defineStories<PaymentMethodProps>({
  title: 'PaymentMethod',
  level: 'atoms',
  component: PaymentMethod,
  description: 'The mark of a payment method on a small card.',
  usage: [
    'Use it in checkouts, payment selectors and footers to show which methods are accepted or selected.',
    'It is announced with the brand name. When the name is written next to it, pass an empty label so it is not read twice.',
    'The card is 32px tall and as wide as its mark; the surface, outline and radius follow the theme, the marks keep the colours Figma gives them.',
  ],
  figma: { page: 'Miscellaneous', components: ['Payment_method'] },
  args: { name: 'visa' },
  controls: {
    name: { type: 'select', options: paymentMethodNames },
    label: { type: 'text' },
  },
  stories: [
    { name: 'Playground' },
    ...paymentMethodNames.map((name) => ({
      name:
        name === 'g-pay'
          ? 'Google Pay'
          : name === 'apple-pay'
            ? 'Apple Pay'
            : name === 'visa'
              ? 'Visa'
              : 'Mastercard',
      description: `Figma variant Select_method=${name.replace('-', '_')}.`,
      args: { name },
      controls: false as const,
    })),
    {
      name: 'All',
      description: 'The four methods in the kit, side by side as in a checkout footer.',
      controls: false,
      render: () => (
        <Row>
          {paymentMethodNames.map((name) => (
            <Labeled key={name} label={name}>
              <PaymentMethod name={name} />
            </Labeled>
          ))}
        </Row>
      ),
    },
  ],
});
