import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { MobileOnboarding } from './MobileOnboarding';

// The raster behind images.ts is generated later: the tests do not depend on it being there.
vi.mock('./images', () => ({ onboardingBackground: undefined }));

describe('MobileOnboarding', () => {
  it('renders one main with the heading and the copy of the screen', () => {
    render(<MobileOnboarding />);
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /A simple onboarding\s+screen for a mobile app/,
    );
    expect(screen.getByRole('button', { name: 'Get started' })).toBeInTheDocument();
    expect(
      screen.getByText(/By tapping on "Get Started", you agree to our\s+Terms and Privacy Policy\./),
    ).toBeInTheDocument();
  });

  it('exposes the position in the sequence: the first of three dots', () => {
    render(<MobileOnboarding />);
    const indicator = screen.getByRole('img', { name: 'Step 1 of 3' });
    expect(indicator.children).toHaveLength(3);
  });

  it('draws a plain surface until the photograph exists', () => {
    const { container } = render(<MobileOnboarding />);
    expect(container.querySelector('img')).toBeNull();
    expect(container.querySelector('.backdrop')).toHaveAttribute('aria-hidden', 'true');
  });

  it('draws the photograph it is given, as decoration', () => {
    const { container } = render(<MobileOnboarding backgroundSrc="/photo.jpg" />);
    const photo = container.querySelector('img');
    expect(photo).toHaveAttribute('src', '/photo.jpg');
    expect(photo).toHaveAttribute('alt', '');
    expect(screen.queryByRole('img', { name: '' })).not.toBeInTheDocument();
  });

  it('calls onGetStarted from the button, with the pointer and the keyboard', async () => {
    const onGetStarted = vi.fn();
    render(<MobileOnboarding onGetStarted={onGetStarted} />);
    const button = screen.getByRole('button', { name: 'Get started' });
    await userEvent.click(button);
    button.focus();
    await userEvent.keyboard('{Enter}');
    expect(onGetStarted).toHaveBeenCalledTimes(2);
  });

  it('forwards ref, className and attributes to the screen', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MobileOnboarding ref={ref} className="custom" data-testid="screen" />);
    expect(ref.current).toBe(screen.getByTestId('screen'));
    expect(ref.current).toHaveClass('screen', 'root', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<MobileOnboarding backgroundSrc="/photo.jpg" />);
    await expectNoA11yViolations(container);
  });
});
