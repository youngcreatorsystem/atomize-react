import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { MobileAddBiometrics } from './MobileAddBiometrics';

describe('MobileAddBiometrics', () => {
  it('renders the landmarks, the heading and the copy of the screen', () => {
    render(<MobileAddBiometrics />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      /Secure your account\s+with Biometrics/,
    );
    expect(
      screen.getByText('Enable biometric protection so only you can unlock this app.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
  });

  it('draws the switch on, named by the text of its row', () => {
    render(<MobileAddBiometrics />);
    const toggle = screen.getByRole('switch', { name: 'Unlock using phone biometrics' });
    expect(toggle).toBeChecked();
    expect(toggle).toHaveAttribute('name', 'biometrics');
  });

  it('flips the switch from the control, the keyboard and the text of the row', async () => {
    const onEnabledChange = vi.fn();
    render(<MobileAddBiometrics onEnabledChange={onEnabledChange} />);
    const toggle = screen.getByRole('switch');
    await userEvent.click(toggle);
    expect(toggle).not.toBeChecked();
    expect(onEnabledChange).toHaveBeenLastCalledWith(false);
    toggle.focus();
    await userEvent.keyboard(' ');
    expect(toggle).toBeChecked();
    expect(onEnabledChange).toHaveBeenLastCalledWith(true);
    await userEvent.click(screen.getByText('Unlock using phone biometrics'));
    expect(toggle).not.toBeChecked();
    expect(onEnabledChange).toHaveBeenCalledTimes(3);
  });

  it('starts off when asked to', () => {
    render(<MobileAddBiometrics defaultEnabled={false} />);
    expect(screen.getByRole('switch')).not.toBeChecked();
  });

  it('hands the state of the switch to onNext', async () => {
    const onNext = vi.fn();
    render(<MobileAddBiometrics onNext={onNext} />);
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onNext).toHaveBeenLastCalledWith(true);
    await userEvent.click(screen.getByRole('switch'));
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onNext).toHaveBeenLastCalledWith(false);
  });

  it('calls onBack from the back control', async () => {
    const onBack = vi.fn();
    render(<MobileAddBiometrics onBack={onBack} />);
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('forwards ref, className and attributes to the screen', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MobileAddBiometrics ref={ref} className="custom" data-testid="screen" />);
    expect(ref.current).toBe(screen.getByTestId('screen'));
    expect(ref.current).toHaveClass('screen', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<MobileAddBiometrics />);
    await expectNoA11yViolations(container);
  });
});
