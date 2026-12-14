import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconStar } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { FeatureIcon, featureIconSizes, featureIconVariants } from './FeatureIcon';

describe('FeatureIcon', () => {
  it('renders a span around the icon', () => {
    render(
      <FeatureIcon data-testid="feature">
        <IconStar data-testid="icon" />
      </FeatureIcon>,
    );
    const feature = screen.getByTestId('feature');
    expect(feature.tagName).toBe('SPAN');
    expect(feature).toContainElement(screen.getByTestId('icon'));
  });

  it('applies defaults: primary, md', () => {
    render(<FeatureIcon data-testid="feature" />);
    expect(screen.getByTestId('feature')).toHaveClass('root', 'primary', 'md');
  });

  it.each(featureIconVariants)('renders the %s variant', (variant) => {
    render(<FeatureIcon variant={variant} data-testid="feature" />);
    const expected = variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    expect(screen.getByTestId('feature')).toHaveClass(expected);
  });

  it.each(featureIconSizes)('renders the %s size', (size) => {
    render(<FeatureIcon size={size} data-testid="feature" />);
    expect(screen.getByTestId('feature')).toHaveClass(size);
  });

  it('leaves the size of the icon to the --az-icon-size variable', () => {
    render(
      <FeatureIcon>
        <IconStar data-testid="icon" />
      </FeatureIcon>,
    );
    expect(screen.getByTestId('icon').style.width).toBe('var(--az-icon-size, 1.5rem)');
  });

  it('is decorative by default: the icon is hidden and nothing is announced', () => {
    render(
      <FeatureIcon>
        <IconStar data-testid="icon" />
      </FeatureIcon>,
    );
    expect(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('is named through the label of its icon', () => {
    render(
      <FeatureIcon data-testid="feature">
        <IconStar label="Favourite" />
      </FeatureIcon>,
    );
    expect(screen.getByTestId('feature')).toContainElement(screen.getByRole('img', { name: 'Favourite' }));
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <FeatureIcon ref={ref} className="custom" id="feature" title="Favourites" data-testid="feature">
        <IconStar />
      </FeatureIcon>,
    );
    const feature = screen.getByTestId('feature');
    expect(ref.current).toBe(feature);
    expect(feature).toHaveClass('custom', 'root');
    expect(feature).toHaveAttribute('id', 'feature');
    expect(feature).toHaveAttribute('title', 'Favourites');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        {featureIconVariants.map((variant) => (
          <FeatureIcon key={variant} variant={variant}>
            <IconStar />
          </FeatureIcon>
        ))}
        <FeatureIcon>
          <IconStar label="Favourite" />
        </FeatureIcon>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
