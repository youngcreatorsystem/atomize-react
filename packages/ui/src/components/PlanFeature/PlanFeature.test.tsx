import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { PlanFeature, planFeatureStates } from './PlanFeature';

describe('PlanFeature', () => {
  it('renders the feature name with the available state by default', () => {
    render(<PlanFeature data-testid="row">Custom domains</PlanFeature>);
    const row = screen.getByTestId('row');
    expect(row.tagName).toBe('DIV');
    expect(row).toHaveClass('root', 'available');
    expect(row).toHaveAttribute('data-state', 'available');
    expect(screen.getByText('Custom domains')).toBeInTheDocument();
  });

  it.each(planFeatureStates)('renders the %s state', (state) => {
    render(
      <PlanFeature state={state} data-testid="row">
        Feature
      </PlanFeature>,
    );
    const expected = state.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    expect(screen.getByTestId('row')).toHaveClass(expected);
    expect(screen.getByTestId('row')).toHaveAttribute('data-state', state);
  });

  it('exposes the state through the icon, not just its colour', () => {
    const { rerender } = render(<PlanFeature>Feature</PlanFeature>);
    expect(screen.getByRole('img', { name: 'Included' })).toBeInTheDocument();
    rerender(<PlanFeature state="not-available">Feature</PlanFeature>);
    expect(screen.getByRole('img', { name: 'Not included' })).toBeInTheDocument();
  });

  it('takes a translated state label, and none at all', () => {
    const { rerender, container } = render(<PlanFeature stateLabel="Incluso">Feature</PlanFeature>);
    expect(screen.getByRole('img', { name: 'Incluso' })).toBeInTheDocument();
    rerender(<PlanFeature stateLabel="">Feature</PlanFeature>);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders only the name when no slot is filled', () => {
    const { container } = render(<PlanFeature>Feature</PlanFeature>);
    expect(container.querySelector('.secondaryText')).not.toBeInTheDocument();
    expect(container.querySelector('.description')).not.toBeInTheDocument();
    expect(container.querySelector('.trailText')).not.toBeInTheDocument();
    expect(container.querySelector('.tag')).not.toBeInTheDocument();
  });

  it('renders secondary text, description, trailing text and tag', () => {
    render(
      <PlanFeature
        data-testid="row"
        secondaryText="• Beta"
        description="Up to 10 projects"
        trailText="Unlimited"
        tag="New"
      >
        Projects
      </PlanFeature>,
    );
    expect(screen.getByText('• Beta')).toHaveClass('secondaryText');
    expect(screen.getByText('Up to 10 projects')).toHaveClass('description');
    expect(screen.getByText('Unlimited')).toHaveClass('trailText');
    // A real Tag, with the configuration Figma draws.
    expect(screen.getByText('New').closest('.tag')).toHaveClass('secondary', 'sm');
    // The two texts of the first line stay apart when read aloud.
    expect(screen.getByTestId('row')).toHaveTextContent('Projects • Beta');
  });

  it('greys the tag out when the feature is not available', () => {
    const { rerender } = render(<PlanFeature tag="New">Feature</PlanFeature>);
    expect(screen.getByText('New').closest('.tag')).not.toHaveAttribute('data-disabled');
    rerender(
      <PlanFeature state="not-available" tag="New">
        Feature
      </PlanFeature>,
    );
    expect(screen.getByText('New').closest('.tag')).toHaveAttribute('data-disabled');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <PlanFeature ref={ref} className="custom" id="feature" aria-describedby="note">
        Feature
      </PlanFeature>,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'feature');
    expect(ref.current).toHaveAttribute('aria-describedby', 'note');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <ul>
        <li>
          <PlanFeature>Custom domains</PlanFeature>
        </li>
        <li>
          <PlanFeature secondaryText="• Beta" description="Up to 10 projects" trailText="Unlimited" tag="New">
            Projects
          </PlanFeature>
        </li>
        <li>
          <PlanFeature state="not-available" trailText="—" tag="Soon">
            Single sign-on
          </PlanFeature>
        </li>
      </ul>,
    );
    await expectNoA11yViolations(container);
  });
});
