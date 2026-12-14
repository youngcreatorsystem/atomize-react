import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconDown, IconWallet } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { DashboardInfo } from './DashboardInfo';

describe('DashboardInfo', () => {
  it('renders the label and the value as a term and its definition', () => {
    render(<DashboardInfo data-testid="card" label="All Revenue:" value="$1820.27" />);
    expect(screen.getByTestId('card').tagName).toBe('DIV');
    expect(screen.getByTestId('card')).toHaveClass('root');
    expect(screen.getByRole('term')).toHaveTextContent('All Revenue:');
    expect(screen.getByRole('definition')).toHaveTextContent('$1820.27');
  });

  it('renders the change only when it is given', () => {
    const { rerender } = render(<DashboardInfo label="All Revenue:" value="$1820.27" />);
    expect(screen.getAllByRole('definition')).toHaveLength(1);
    rerender(<DashboardInfo label="All Revenue:" value="$1820.27" change="24%" />);
    const [, change] = screen.getAllByRole('definition');
    expect(change).toHaveClass('change');
    expect(change).toHaveTextContent('24%');
  });

  it('draws the icons Figma draws by default, all decorative', () => {
    const { container } = render(<DashboardInfo label="All Revenue:" value="$1820.27" change="24%" />);
    const icons = container.querySelectorAll('svg');
    // Info before the label, up before the change, arrow in the badge.
    expect(icons).toHaveLength(3);
    icons.forEach((icon) => expect(icon).toHaveAttribute('aria-hidden', 'true'));
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
  });

  it('composes a round tertiary xs FeatureIcon for the badge', () => {
    const { container } = render(<DashboardInfo label="All Revenue:" value="$1820.27" />);
    const badge = container.querySelector('.badge');
    expect(badge).toHaveAttribute('data-az-radius', 'round');
    expect(badge?.firstElementChild).toHaveClass('tertiary', 'xs');
  });

  it('replaces the three icons', () => {
    render(
      <DashboardInfo
        label="Balance"
        value="$12"
        change="3%"
        labelIcon={<IconWallet data-testid="label-icon" />}
        changeIcon={<IconDown label="Down" />}
        icon={<IconWallet data-testid="badge-icon" />}
      />,
    );
    expect(screen.getByRole('term')).toContainElement(screen.getByTestId('label-icon'));
    expect(screen.getByRole('img', { name: 'Down' })).toBeInTheDocument();
    expect(screen.getByTestId('badge-icon').closest('.badge')).toBeInTheDocument();
  });

  it('removes an icon passed as null', () => {
    const { container } = render(
      <DashboardInfo
        label="All Revenue:"
        value="$1820.27"
        change="24%"
        labelIcon={null}
        changeIcon={null}
        icon={null}
      />,
    );
    expect(container.querySelector('svg')).not.toBeInTheDocument();
    expect(container.querySelector('.badge')).not.toBeInTheDocument();
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <DashboardInfo
        ref={ref}
        className="custom"
        id="revenue"
        aria-live="polite"
        label="All Revenue:"
        value="$1820.27"
      />,
    );
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'revenue');
    expect(ref.current).toHaveAttribute('aria-live', 'polite');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <DashboardInfo label="All Revenue:" value="$1820.27" change="24%" />
        <DashboardInfo label="Orders" value="312" />
        <DashboardInfo
          label="Refunds"
          value="$40.00"
          change="3%"
          changeIcon={<IconDown label="Down" />}
          icon={null}
        />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
