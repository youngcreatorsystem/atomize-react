import type { ButtonVariant } from '../../components/Button';
import type { Accent } from '../../tokens/generated/axes';

export interface NavLink {
  /** Text of the link, as Figma writes it. */
  label: string;
  /** Where the link goes. */
  href: string;
  /** The page the visitor is on. */
  current?: boolean;
}

export interface PlanFeatureItem {
  /** Name of the feature. */
  label: string;
  /** Whether the plan includes it. */
  included: boolean;
}

export interface Plan {
  /** Stable key of the plan. */
  id: string;
  /** Name of the plan, the heading of its card. */
  name: string;
  /** Who the plan is for. */
  description: string;
  /** Emoji in the pill above the name. */
  emoji: string;
  /** The price, formatted. */
  price: string;
  /** What the price buys. */
  period: string;
  /** Emphasis of the "Get started" button, as Figma swaps it in each card. */
  action: ButtonVariant;
  /** Colour role Figma pins on the card ("Color Type"); the page's own when undefined. */
  accent?: Accent;
  /** The six features, in the same order in every plan. */
  features: PlanFeatureItem[];
}

/** The four items of the Top_nav; Figma draws "Pricing" as the current page (active_naked). */
export const navLinks: NavLink[] = [
  { label: 'Features', href: '#features' },
  { label: 'Use cases', href: '#use-cases' },
  { label: 'Pricing', href: '#pricing', current: true },
  { label: 'Resources', href: '#resources' },
];

const featureNames = [
  'AI Image Generation',
  'Premium Stock Media Library',
  'No watermark',
  'Commercial use',
  'Priority support',
];

/** The first feature is the plan's credits; of the other five the plan includes the first `included`. */
const features = (credits: string, included: number): PlanFeatureItem[] => [
  { label: credits, included: true },
  ...featureNames.map((label, index) => ({ label, included: index < included })),
];

/** The three Price_card instances, start to end. */
export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For individual creators',
    emoji: '🏄‍♂️',
    price: '$15',
    period: '/ month',
    action: 'secondary',
    features: features('200 credits', 1),
  },
  {
    id: 'pro',
    name: 'Pro',
    description: 'For small teams',
    emoji: '🦄',
    price: '$25',
    period: '/ month',
    action: 'primary-light',
    accent: 'secondary',
    features: features('500 credits', 4),
  },
  {
    id: 'business',
    name: 'Business',
    description: 'For larger teams and businesses',
    emoji: '💼',
    price: '$50',
    period: '/ month',
    action: 'neutral',
    features: features('1500 credits', 5),
  },
];
