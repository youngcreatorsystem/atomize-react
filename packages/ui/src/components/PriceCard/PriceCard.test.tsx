import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IconStar } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { Button } from '../Button';
import { PlanFeature } from '../PlanFeature';
import {
  PriceCard,
  priceCardActionsLayouts,
  priceCardHeadingLevels,
  priceCardVariants,
  type PriceCardProps,
} from './PriceCard';

const features = (
  <>
    <PlanFeature>Unlimited projects</PlanFeature>
    <PlanFeature>Custom domains</PlanFeature>
    <PlanFeature state="not-available">Single sign-on</PlanFeature>
  </>
);

describe('PriceCard', () => {
  it('renders an article named by the plan, with price and period', () => {
    render(<PriceCard name="Professional" price="$59" period="/ one-time payment" />);
    const card = screen.getByRole('article', { name: 'Professional' });
    expect(card).toHaveClass('root', 'type1');
    expect(screen.getByRole('heading', { name: 'Professional', level: 3 })).toBeInTheDocument();
    expect(screen.getByText('$59')).toHaveClass('amount');
    expect(screen.getByText('/ one-time payment')).toHaveClass('period');
    // Price and period stay apart when read aloud.
    expect(screen.getByText('$59').parentElement).toHaveTextContent('$59 / one-time payment');
  });

  it.each(priceCardVariants)('renders variant %s', (variant) => {
    const props = { variant, name: 'Plan', price: '$1' } as PriceCardProps;
    render(<PriceCard {...props} />);
    expect(screen.getByRole('article')).toHaveClass(`type${variant}`);
  });

  it.each(priceCardHeadingLevels)('renders the name as a level %s heading', (level) => {
    render(<PriceCard name="Plan" price="$1" headingLevel={level} />);
    expect(screen.getByRole('heading', { name: 'Plan', level })).toBeInTheDocument();
  });

  it.each(priceCardActionsLayouts)('lays the actions out %s', (layout) => {
    render(
      <PriceCard name="Plan" price="$1" actionsLayout={layout} actions={<Button>Select Plan</Button>} />,
    );
    expect(screen.getByRole('button', { name: 'Select Plan' }).parentElement).toHaveClass('ctas', layout);
  });

  it('renders only the header when nothing else is given', () => {
    const { container } = render(<PriceCard name="Plan" price="$1" />);
    expect(screen.getByRole('article').children).toHaveLength(1);
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(container.querySelector('.description')).not.toBeInTheDocument();
    expect(container.querySelector('.period')).not.toBeInTheDocument();
    expect(container.querySelector('.icon')).not.toBeInTheDocument();
    expect(container.querySelector('.recommended')).not.toBeInTheDocument();
    expect(container.querySelector('.subHeader')).not.toBeInTheDocument();
    expect(container.querySelector('.actions')).not.toBeInTheDocument();
  });

  it('renders the features as a list, one item per feature, through fragments', () => {
    render(
      <PriceCard name="Plan" price="$1">
        {features}
        <PlanFeature key="extra">Priority support</PlanFeature>
      </PriceCard>,
    );
    const items = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(items).toHaveLength(4);
    expect(items[0]).toHaveTextContent('Unlimited projects');
    expect(items[2]).toContainElement(screen.getByRole('img', { name: 'Not included' }));
    expect(items[3]).toHaveTextContent('Priority support');
  });

  it('renders description, sub-header and action description', () => {
    render(
      <PriceCard
        name="Plan"
        price="$1"
        description="A short description goes here."
        subHeader="Everything in Starter +"
        actionDescription="Use code FEELINGLUCKY for 50% discount"
        actions={<Button>Select Plan</Button>}
      >
        {features}
      </PriceCard>,
    );
    expect(screen.getByText('A short description goes here.')).toHaveClass('description');
    expect(screen.getByText('Everything in Starter +')).toHaveClass('subHeader');
    expect(screen.getByText('Use code FEELINGLUCKY for 50% discount')).toHaveClass('actionDescription');
  });

  it('orders the sections: features then actions in 1, actions then features in 2', () => {
    const content = {
      name: 'Plan',
      price: '$1',
      subHeader: 'Includes',
      actions: <Button>Select Plan</Button>,
    };
    const order = () => Array.from(screen.getByRole('article').children).map((child) => child.className);
    const { unmount } = render(<PriceCard {...content}>{features}</PriceCard>);
    expect(order()).toEqual(['header', 'subHeader', 'features', 'actions']);
    unmount();
    render(
      <PriceCard variant="2" {...content}>
        {features}
      </PriceCard>,
    );
    expect(order()).toEqual(['header', 'actions', 'subHeader', 'features']);
  });

  it('ignores the action description in variant 2, where Figma does not draw it', () => {
    // Reachable only from untyped callers (plain JS, spread of unknown props).
    const props = {
      variant: '2',
      name: 'Plan',
      price: '$1',
      actionDescription: 'Use code FEELINGLUCKY',
    } as unknown as PriceCardProps;
    const { container } = render(<PriceCard {...props} />);
    expect(screen.queryByText('Use code FEELINGLUCKY')).not.toBeInTheDocument();
    expect(container.querySelector('.actions')).not.toBeInTheDocument();
  });

  it('shows the emoji in a decorative pill and the icon in a round tertiary md FeatureIcon', () => {
    const { container } = render(
      <PriceCard name="Plan" price="$1" emoji="🏄‍♂️" icon={<IconStar data-testid="icon" />} />,
    );
    const row = container.querySelector('.icon');
    expect(row).toHaveAttribute('data-az-radius', 'round');
    expect(screen.getByText('🏄‍♂️')).toHaveClass('emoji');
    expect(screen.getByText('🏄‍♂️')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('icon').parentElement).toHaveClass('tertiary', 'md');
    expect(row).toContainElement(screen.getByTestId('icon'));
  });

  it('shows the recommended tag as a round primary-light md Tag with the verification tick', () => {
    const { container } = render(<PriceCard name="Plan" price="$1" emoji="🏄‍♂️" recommended="Recommended" />);
    const wrap = container.querySelector('.recommended');
    expect(wrap).toHaveAttribute('data-az-radius', 'round');
    const tag = wrap?.firstElementChild;
    expect(tag).toHaveClass('primaryLight', 'md');
    expect(tag).toHaveTextContent('Recommended');
    expect(tag?.querySelector('svg')).toBeInTheDocument();
    // Next to the icon, as Figma draws it: the text keeps its place.
    expect(container.querySelector('.headerText')).not.toHaveClass('belowTag');
  });

  it('moves the name below the recommended tag when there is no icon beside it', () => {
    const { container } = render(<PriceCard name="Plan" price="$1" recommended="Recommended" />);
    expect(container.querySelector('.headerText')).toHaveClass('belowTag');
  });

  it('keeps the actions interactive, with mouse and keyboard', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    const onTrial = vi.fn();
    render(
      <PriceCard
        name="Plan"
        price="$1"
        actions={
          <>
            <Button variant="neutral" size="lg" onClick={onSelect}>
              Select Plan
            </Button>
            <Button variant="secondary" size="lg" onClick={onTrial}>
              Start a 30-day Trial
            </Button>
          </>
        }
      />,
    );
    await user.click(screen.getByRole('button', { name: 'Select Plan' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Start a 30-day Trial' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(onTrial).toHaveBeenCalledTimes(1);
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLElement>();
    render(<PriceCard ref={ref} className="custom" id="pro" data-plan="pro" name="Plan" price="$1" />);
    expect(ref.current).toBe(screen.getByRole('article'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'pro');
    expect(ref.current).toHaveAttribute('data-plan', 'pro');
  });

  it('lets aria-label replace the name taken from the heading', () => {
    render(<PriceCard aria-label="Professional plan" name="Pro" price="$1" />);
    const card = screen.getByRole('article', { name: 'Professional plan' });
    expect(card).not.toHaveAttribute('aria-labelledby');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <PriceCard
          name="Professional"
          description="A short description goes here."
          price="$59"
          period="/ one-time payment"
          emoji="🏄‍♂️"
          recommended="Recommended"
          subHeader="Everything in Starter +"
          actionDescription="Use code FEELINGLUCKY for 50% discount"
          actions={
            <>
              <Button variant="neutral" size="lg">
                Select Plan
              </Button>
              <Button variant="secondary" size="lg">
                Start a 30-day Trial
              </Button>
            </>
          }
        >
          {features}
        </PriceCard>
        <PriceCard
          variant="2"
          name="Starter"
          price="$19"
          period="/ month"
          icon={<IconStar />}
          actionsLayout="inline"
          actions={
            <>
              <Button variant="secondary">Start a 30-day Trial</Button>
              <Button variant="neutral">Select Plan</Button>
            </>
          }
        >
          {features}
        </PriceCard>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
