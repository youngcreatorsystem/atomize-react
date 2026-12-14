import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../../test/a11y';
import { MobileDeviceExample, MobilePlainExample } from './MobileExample';
import { MobileScreen, MobileScreenHeader, MobileScreenIntro } from './MobileScreen';

describe('MobileScreen', () => {
  it('renders its children in a div and forwards ref, className and attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <MobileScreen ref={ref} className="custom" data-testid="screen">
        <main>Content</main>
      </MobileScreen>,
    );
    const root = screen.getByTestId('screen');
    expect(root).toHaveClass('screen', 'custom');
    expect(ref.current).toBe(root);
    expect(screen.getByRole('main')).toHaveTextContent('Content');
  });
});

describe('MobileScreenHeader', () => {
  it('is a banner with a named back button that calls onBack', async () => {
    const onBack = vi.fn();
    render(<MobileScreenHeader onBack={onBack} />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    const back = screen.getByRole('button', { name: 'Back' });
    expect(back).toHaveAttribute('type', 'button');
    await userEvent.click(back);
    back.focus();
    await userEvent.keyboard('{Enter}');
    expect(onBack).toHaveBeenCalledTimes(2);
  });

  it('takes another name for the back control', () => {
    render(<MobileScreenHeader backLabel="Indietro" />);
    expect(screen.getByRole('button', { name: 'Indietro' })).toBeInTheDocument();
  });
});

describe('MobileScreenIntro', () => {
  it('renders the heading and the description with their ids', () => {
    render(
      <MobileScreenIntro title="Set a username" titleId="t" description="Pick one." descriptionId="d" />,
    );
    expect(screen.getByRole('heading', { level: 1, name: 'Set a username' })).toHaveAttribute('id', 't');
    expect(screen.getByText('Pick one.')).toHaveAttribute('id', 'd');
  });

  it('leaves the description out when there is none', () => {
    const { container } = render(<MobileScreenIntro title="Title" />);
    expect(container.querySelector('p')).toBeNull();
  });
});

describe('story fixtures', () => {
  it('frames a screen in the device and tells it what the chrome covers', async () => {
    const { container } = render(
      <MobileDeviceExample>
        <MobileScreen>
          <MobileScreenHeader />
          <main>
            <MobileScreenIntro title="Title" />
          </main>
        </MobileScreen>
      </MobileDeviceExample>,
    );
    const device = container.firstElementChild as HTMLElement;
    expect(device.style.getPropertyValue('--mobile-screen-inset-top')).toBe('var(--az-space-16xl)');
    expect(device.style.getPropertyValue('--mobile-screen-inset-bottom')).toBe('var(--az-space-12xl)');
    expect(container.querySelector('[data-part="status-bar"]')).not.toBeNull();
    expect(container.querySelector('[data-part="home-indicator"]')).not.toBeNull();
    await expectNoA11yViolations(container);
  });

  it('takes another bottom bar and inset, or none', () => {
    const { container } = render(
      <MobileDeviceExample bottomBar={null} insetBottom="0px">
        <MobileScreen />
      </MobileDeviceExample>,
    );
    const device = container.firstElementChild as HTMLElement;
    expect(device.style.getPropertyValue('--mobile-screen-inset-bottom')).toBe('0px');
    expect(container.querySelector('[data-part="bottom-bar"]')).toBeNull();
  });

  it('frames a screen on its own', () => {
    render(
      <MobilePlainExample>
        <MobileScreen data-testid="screen" />
      </MobilePlainExample>,
    );
    expect(screen.getByTestId('screen').parentElement).toHaveClass('plain');
  });
});
