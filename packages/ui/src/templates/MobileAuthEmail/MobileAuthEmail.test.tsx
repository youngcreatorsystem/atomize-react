import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { MobileAuthEmail } from './MobileAuthEmail';

describe('MobileAuthEmail', () => {
  it('renders the landmarks, the heading and the copy of the screen', () => {
    render(<MobileAuthEmail />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/Enter your email\s+address/);
    expect(screen.getByText('We will send you a verification code')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Continue' })).toHaveAttribute('type', 'submit');
  });

  it('names the form and the field after the heading and describes the field', () => {
    render(<MobileAuthEmail />);
    const field = screen.getByRole('textbox', { name: /Enter your email\s+address/ });
    expect(field).toHaveAttribute('type', 'email');
    expect(field).toHaveAttribute('name', 'email');
    expect(field).toBeRequired();
    expect(field).toHaveValue('youremail***@gmail.com');
    expect(field).toHaveAccessibleDescription('We will send you a verification code');
    expect(screen.getByRole('form', { name: /Enter your email\s+address/ })).toContainElement(field);
  });

  it('submits the address typed in the field', async () => {
    const onSubmit = vi.fn();
    render(<MobileAuthEmail defaultEmail="" onSubmit={onSubmit} />);
    const field = screen.getByRole('textbox');
    expect(field).toHaveValue('');
    await userEvent.type(field, 'ada@example.com');
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onSubmit).toHaveBeenCalledWith('ada@example.com');
    await userEvent.type(field, '{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });

  it('calls onBack from the back control', async () => {
    const onBack = vi.fn();
    render(<MobileAuthEmail onBack={onBack} />);
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onBack).toHaveBeenCalledTimes(1);
  });

  it('links to the referral code', () => {
    render(<MobileAuthEmail referralHref="/referral" />);
    expect(screen.getByRole('link', { name: 'Got a referral code? (optional)' })).toHaveAttribute(
      'href',
      '/referral',
    );
  });

  it('forwards ref, className and attributes to the screen', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MobileAuthEmail ref={ref} className="custom" data-testid="screen" />);
    expect(ref.current).toBe(screen.getByTestId('screen'));
    expect(ref.current).toHaveClass('screen', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<MobileAuthEmail />);
    await expectNoA11yViolations(container);
  });
});
