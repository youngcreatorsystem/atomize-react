import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { MobileAuthCode } from './MobileAuthCode';

describe('MobileAuthCode', () => {
  it('renders the landmarks, the heading and the copy of the screen', () => {
    render(<MobileAuthCode />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'Enter the 6 digit code' })).toBeInTheDocument();
    expect(screen.getByText('We’ve sent to youremail***@gmail.com')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Resend code' })).toHaveAttribute('type', 'button');
    expect(screen.getByRole('button', { name: 'Continue' })).toHaveAttribute('type', 'submit');
    expect(screen.getByRole('link', { name: 'Got a referral code? (optional)' })).toHaveAttribute(
      'href',
      '#referral-code',
    );
  });

  it('draws six cells, named by the heading, filled with the code Figma shows', () => {
    render(<MobileAuthCode />);
    const group = screen.getByRole('group', { name: 'Enter the 6 digit code' });
    expect(group).toHaveAccessibleDescription('We’ve sent to youremail***@gmail.com');
    const cells = within(group).getAllByRole('textbox');
    expect(cells.map((cell) => (cell as HTMLInputElement).value)).toEqual(['8', '5', '2', '3', '3', '0']);
  });

  it('shows the address it is given', () => {
    render(<MobileAuthCode email="ada@example.com" />);
    expect(screen.getByText('We’ve sent to ada@example.com')).toBeInTheDocument();
  });

  it('submits the code as one value', async () => {
    const onSubmit = vi.fn();
    render(<MobileAuthCode defaultCode="" onSubmit={onSubmit} />);
    const cells = screen.getAllByRole('textbox');
    expect(cells).toHaveLength(6);
    await userEvent.click(cells[0]!);
    await userEvent.keyboard('123456');
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onSubmit).toHaveBeenCalledWith('123456');
  });

  it('calls onResend and onBack, and neither submits the form', async () => {
    const onResend = vi.fn();
    const onBack = vi.fn();
    const onSubmit = vi.fn();
    render(<MobileAuthCode onResend={onResend} onBack={onBack} onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole('button', { name: 'Resend code' }));
    screen.getByRole('button', { name: 'Resend code' }).focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onResend).toHaveBeenCalledTimes(2);
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('forwards ref, className and attributes to the screen', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MobileAuthCode ref={ref} className="custom" data-testid="screen" />);
    expect(ref.current).toBe(screen.getByTestId('screen'));
    expect(ref.current).toHaveClass('screen', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<MobileAuthCode />);
    await expectNoA11yViolations(container);
  });
});
