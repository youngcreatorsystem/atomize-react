import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { plans } from './data';
import { Pricing } from './Pricing';

/**
 * Presses an arrow key the way a person does: the selection follows focus
 * while the key is still down, so the release comes in a second step.
 */
async function press(user: ReturnType<typeof userEvent.setup>, key: 'ArrowLeft' | 'ArrowRight') {
  await user.keyboard(`{${key}>}`);
  await user.keyboard(`{/${key}}`);
}

const card = (name: string) => screen.getByRole('article', { name });

/**
 * The header of the page. Testing Library also reports the `<header>` of each
 * card as a banner, although inside an `<article>` it is not a landmark.
 */
function siteHeader() {
  const [first] = screen.getAllByRole('banner');
  if (!first) throw new Error('No header');
  expect(first.closest('article')).toBeNull();
  return first;
}

describe('Pricing', () => {
  it('renders the landmarks of the screen: banner, navigation and main', () => {
    render(<Pricing />);
    const banner = siteHeader();
    expect(within(banner).getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getAllByRole('navigation')).toHaveLength(1);
  });

  it('has the headings in order: the title, then one per plan', () => {
    render(<Pricing />);
    const headings = screen.getAllByRole('heading');
    expect(headings.map((heading) => [heading.tagName, heading.textContent])).toEqual([
      ['H1', 'A plan for all your video production needs'],
      ['H2', 'Starter'],
      ['H2', 'Pro'],
      ['H2', 'Business'],
    ]);
  });

  it('fills the header: navigation with Pricing as the current page, then the two actions', () => {
    render(<Pricing />);
    const banner = siteHeader();
    const links = within(banner).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(['Features', 'Use cases', 'Pricing', 'Resources']);
    const current = within(banner).getByRole('link', { current: 'page' });
    expect(current).toHaveTextContent('Pricing');
    expect(current).toHaveClass('naked', 'md');
    expect(within(banner).getByRole('button', { name: 'Sign In' })).toHaveClass('tertiary', 'md');
    expect(within(banner).getByRole('button', { name: 'Start Free Trial' })).toHaveClass('secondary', 'md');
  });

  it('draws the billing switcher with Monthly selected', () => {
    render(<Pricing />);
    const switcher = screen.getByRole('radiogroup', { name: 'Billing period' });
    expect(within(switcher).getAllByRole('radio')).toHaveLength(2);
    expect(screen.getByRole('radio', { name: 'Monthly' })).toBeChecked();
    expect(screen.getByRole('radio', { name: 'Yearly 20% off' })).not.toBeChecked();
  });

  it('selects a billing period with the mouse and reports it (uncontrolled)', async () => {
    const user = userEvent.setup();
    const onBillingChange = vi.fn();
    render(<Pricing onBillingChange={onBillingChange} />);
    await user.click(screen.getByRole('radio', { name: 'Yearly 20% off' }));
    expect(onBillingChange).toHaveBeenCalledWith('yearly');
    expect(screen.getByRole('radio', { name: 'Yearly 20% off' })).toBeChecked();
    // Figma draws the monthly prices only: the cards do not change.
    expect(within(card('Starter')).getByText('$15')).toBeInTheDocument();
  });

  it('selects a billing period with the keyboard', async () => {
    const user = userEvent.setup();
    const onBillingChange = vi.fn();
    render(<Pricing onBillingChange={onBillingChange} />);
    screen.getByRole('button', { name: 'Start Free Trial' }).focus();
    await user.tab();
    expect(screen.getByRole('radio', { name: 'Monthly' })).toHaveFocus();
    await press(user, 'ArrowRight');
    expect(onBillingChange).toHaveBeenCalledWith('yearly');
    expect(screen.getByRole('radio', { name: 'Yearly 20% off' })).toBeChecked();
    await user.tab();
    expect(within(card('Starter')).getByRole('button', { name: 'Get started' })).toHaveFocus();
  });

  it('starts on the period asked for, and keeps the selection of the caller when controlled', async () => {
    const user = userEvent.setup();
    const onBillingChange = vi.fn();
    const { unmount } = render(<Pricing defaultBilling="yearly" />);
    expect(screen.getByRole('radio', { name: 'Yearly 20% off' })).toBeChecked();
    unmount();
    render(<Pricing billing="monthly" onBillingChange={onBillingChange} />);
    await user.click(screen.getByRole('radio', { name: 'Yearly 20% off' }));
    expect(onBillingChange).toHaveBeenCalledWith('yearly');
    expect(screen.getByRole('radio', { name: 'Monthly' })).toBeChecked();
  });

  it('lists the three plans as type 2 cards with the copy Figma shows', () => {
    render(<Pricing />);
    const list = screen.getByRole('list', { name: 'Plans' });
    const cards = within(list).getAllByRole('article');
    expect(cards).toHaveLength(plans.length);
    expect(cards).toHaveLength(3);
    for (const article of cards) expect(article).toHaveClass('type2');

    expect(within(card('Starter')).getByText('For individual creators')).toBeInTheDocument();
    expect(within(card('Starter')).getByText('$15')).toBeInTheDocument();
    expect(within(card('Pro')).getByText('For small teams')).toBeInTheDocument();
    expect(within(card('Pro')).getByText('$25')).toBeInTheDocument();
    expect(within(card('Business')).getByText('For larger teams and businesses')).toBeInTheDocument();
    expect(within(card('Business')).getByText('$50')).toBeInTheDocument();
    for (const article of cards) expect(within(article).getByText('/ month')).toBeInTheDocument();
  });

  it.each([
    ['Starter', '200 credits', 2],
    ['Pro', '500 credits', 5],
    ['Business', '1500 credits', 6],
  ])('marks the features the %s plan includes', (name, credits, included) => {
    render(<Pricing />);
    const features = within(card(name)).getAllByRole('listitem');
    expect(features.map((feature) => feature.textContent)).toEqual([
      credits,
      'AI Image Generation',
      'Premium Stock Media Library',
      'No watermark',
      'Commercial use',
      'Priority support',
    ]);
    expect(within(card(name)).queryAllByRole('img', { name: 'Included' })).toHaveLength(included);
    expect(within(card(name)).queryAllByRole('img', { name: 'Not included' })).toHaveLength(6 - included);
  });

  it.each([
    ['Starter', 'secondary'],
    ['Pro', 'primaryLight'],
    ['Business', 'neutral'],
  ])('gives the %s plan one large "Get started" button, %s', (name, variant) => {
    render(<Pricing />);
    const buttons = within(card(name)).getAllByRole('button');
    expect(buttons).toHaveLength(1);
    expect(buttons[0]).toHaveAccessibleName('Get started');
    expect(buttons[0]).toHaveClass(variant, 'lg');
  });

  it('pins the secondary colour role on the middle plan only, keeping the other axes', () => {
    render(
      <ThemeProvider theme="dark" radius="round">
        <Pricing />
      </ThemeProvider>,
    );
    expect(card('Pro')).toHaveAttribute('data-az-accent', 'secondary');
    expect(card('Pro')).toHaveAttribute('data-az-theme', 'dark');
    expect(card('Pro')).toHaveAttribute('data-az-radius', 'round');
    expect(card('Starter')).not.toHaveAttribute('data-az-accent');
    expect(card('Business')).not.toHaveAttribute('data-az-accent');
  });

  it('merges className, forwards the other attributes and the ref to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Pricing ref={ref} className="custom" data-testid="screen" />);
    const root = screen.getByTestId('screen');
    expect(root).toHaveClass('root', 'custom');
    expect(ref.current).toBe(root);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Pricing />);
    await expectNoA11yViolations(container);
  });
});
