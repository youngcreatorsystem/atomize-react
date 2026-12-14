import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Button } from '../../components/Button';
import { Logomark } from '../../components/Logo';
import { PlanFeature } from '../../components/PlanFeature';
import { PriceCard } from '../../components/PriceCard';
import { Switcher } from '../../components/Switcher';
import { TopNav } from '../../components/TopNav';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { SiteHeader } from '../shared';
import { navLinks, plans, type Plan } from './data';
import styles from './Pricing.module.css';

/** The two options of the billing switcher. */
export const pricingBillingPeriods = ['monthly', 'yearly'] as const;

export type PricingBillingPeriod = (typeof pricingBillingPeriods)[number];

export interface PricingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Option selected in the billing switcher, when controlled. Use with `onBillingChange`. */
  billing?: PricingBillingPeriod;
  /** Option selected in the billing switcher at first, when uncontrolled. Figma draws `monthly`. */
  defaultBilling?: PricingBillingPeriod;
  /**
   * Called with the option the visitor picks in the billing switcher. Figma
   * draws the monthly prices only, so the cards do not change with it.
   */
  onBillingChange?: (billing: PricingBillingPeriod) => void;
}

/** One Price_card (Type 2) as the frame fills it: emoji, name, price, one action, six features. */
function planCard(plan: Plan) {
  return (
    <PriceCard
      variant="2"
      headingLevel={2}
      name={plan.name}
      description={plan.description}
      emoji={plan.emoji}
      price={plan.price}
      period={plan.period}
      actions={
        <Button variant={plan.action} size="lg">
          Get started
        </Button>
      }
    >
      {plan.features.map((feature) => (
        <PlanFeature key={feature.label} state={feature.included ? 'available' : 'not-available'}>
          {feature.label}
        </PlanFeature>
      ))}
    </PriceCard>
  );
}

/**
 * "Example 4 — Pricing": the pricing page of a product. A floating header
 * with the logo, the navigation and two actions, a heading, a monthly/yearly
 * switcher and three plans side by side.
 */
export const Pricing = forwardRef<HTMLDivElement, PricingProps>(function Pricing(
  { billing, defaultBilling = 'monthly', onBillingChange, className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={clsx(styles.root, className)} {...rest}>
      <SiteHeader
        variant="floating"
        start={<Logomark variant="placeholder" size="var(--az-space-10xl)" />}
        center={
          <TopNav aria-label="Main" activeVariant="naked">
            {navLinks.map((link) => (
              <TopNav.Item key={link.href} href={link.href} current={link.current}>
                {link.label}
              </TopNav.Item>
            ))}
          </TopNav>
        }
        end={
          <>
            <Button variant="tertiary">Sign In</Button>
            <Button variant="secondary">Start Free Trial</Button>
          </>
        }
      />
      <main id="pricing" className={styles.main}>
        <h1 className={styles.title}>
          A plan for all your video <br className={styles.break} />
          production needs
        </h1>
        <Switcher
          aria-label="Billing period"
          value={billing}
          defaultValue={defaultBilling}
          onValueChange={onBillingChange as ((value: string) => void) | undefined}
        >
          <Switcher.Item value="monthly">Monthly</Switcher.Item>
          <Switcher.Item value="yearly" secondaryText="20% off">
            Yearly
          </Switcher.Item>
        </Switcher>
        <ul aria-label="Plans" className={styles.plans}>
          {plans.map((plan) => (
            <li key={plan.id} className={styles.plan}>
              {plan.accent ? (
                // Figma pins a "Color Type" on the card: its primary colour is another brand colour.
                <ThemeProvider accent={plan.accent} asChild>
                  {planCard(plan)}
                </ThemeProvider>
              ) : (
                planCard(plan)
              )}
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
});
