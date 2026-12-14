import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { MobileUsername } from './MobileUsername';

describe('MobileUsername', () => {
  it('renders the landmarks, the heading and the copy of the screen', () => {
    render(<MobileUsername />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getAllByRole('main')).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'Set a username' })).toBeInTheDocument();
    expect(
      screen.getByText('Pick a unique username. You can update it anytime in settings.'),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Continue' })).toHaveAttribute('type', 'submit');
    expect(screen.getByRole('button', { name: 'Skip for now' })).toHaveAttribute('type', 'button');
  });

  it('draws the field as Figma does: "@" as the value and "username" as the hint', () => {
    render(<MobileUsername />);
    const field = screen.getByRole('textbox', { name: 'Set a username' });
    expect(field).toHaveValue('@');
    expect(field).toHaveAttribute('name', 'username');
    expect(field).toHaveAccessibleDescription(
      'Pick a unique username. You can update it anytime in settings.',
    );
    expect(screen.getByText('username')).toBeInTheDocument();
  });

  it('drops the hint once a name is typed and submits it without the "@"', async () => {
    const onSubmit = vi.fn();
    render(<MobileUsername onSubmit={onSubmit} />);
    const field = screen.getByRole('textbox');
    await userEvent.type(field, 'ada');
    expect(field).toHaveValue('@ada');
    expect(screen.queryByText('username')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onSubmit).toHaveBeenCalledWith('ada');
    await userEvent.type(field, '{Enter}');
    expect(onSubmit).toHaveBeenCalledTimes(2);
  });

  it('starts from the username it is given', async () => {
    const onSubmit = vi.fn();
    render(<MobileUsername defaultUsername="akashtyagi" onSubmit={onSubmit} />);
    expect(screen.getByRole('textbox')).toHaveValue('@akashtyagi');
    expect(screen.queryByText('username')).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onSubmit).toHaveBeenCalledWith('akashtyagi');
  });

  it('submits what was typed when the "@" was removed', async () => {
    const onSubmit = vi.fn();
    render(<MobileUsername onSubmit={onSubmit} />);
    const field = screen.getByRole('textbox');
    await userEvent.clear(field);
    await userEvent.type(field, 'ada');
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }));
    expect(onSubmit).toHaveBeenCalledWith('ada');
  });

  it('calls onSkip and onBack without submitting', async () => {
    const onSkip = vi.fn();
    const onBack = vi.fn();
    const onSubmit = vi.fn();
    render(<MobileUsername onSkip={onSkip} onBack={onBack} onSubmit={onSubmit} />);
    await userEvent.click(screen.getByRole('button', { name: 'Skip for now' }));
    await userEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onSkip).toHaveBeenCalledTimes(1);
    expect(onBack).toHaveBeenCalledTimes(1);
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('forwards ref, className and attributes to the screen', () => {
    const ref = createRef<HTMLDivElement>();
    render(<MobileUsername ref={ref} className="custom" data-testid="screen" />);
    expect(ref.current).toBe(screen.getByTestId('screen'));
    expect(ref.current).toHaveClass('screen', 'custom');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<MobileUsername />);
    await expectNoA11yViolations(container);
  });
});
