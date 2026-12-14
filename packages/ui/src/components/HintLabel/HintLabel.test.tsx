import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconAlert, IconInfo } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { HintLabel, hintLabelSizes, hintLabelTones } from './HintLabel';

describe('HintLabel', () => {
  it('renders its message in a plain element, without a live role', () => {
    render(<HintLabel data-testid="hint">At least 8 characters</HintLabel>);
    const hint = screen.getByTestId('hint');
    expect(hint.tagName).toBe('DIV');
    expect(hint).toHaveTextContent('At least 8 characters');
    expect(hint).not.toHaveAttribute('role');
  });

  it('applies defaults: md, default tone, not disabled', () => {
    render(<HintLabel data-testid="hint">Hint</HintLabel>);
    const hint = screen.getByTestId('hint');
    expect(hint).toHaveClass('root', 'md');
    expect(hint).not.toHaveClass('danger');
    expect(hint).not.toHaveAttribute('data-disabled');
  });

  it.each(hintLabelSizes)('renders the %s size', (size) => {
    render(
      <HintLabel data-testid="hint" size={size}>
        Hint
      </HintLabel>,
    );
    expect(screen.getByTestId('hint')).toHaveClass(size);
  });

  it.each(hintLabelTones)('renders the %s tone', (tone) => {
    render(
      <HintLabel data-testid="hint" tone={tone}>
        Hint
      </HintLabel>,
    );
    const hint = screen.getByTestId('hint');
    if (tone === 'danger') expect(hint).toHaveClass('danger');
    else expect(hint).not.toHaveClass('danger');
  });

  it('announces an error as an alert', () => {
    render(<HintLabel tone="danger">Enter a valid email</HintLabel>);
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email');
  });

  it('lets the caller change the live role', () => {
    render(
      <HintLabel tone="danger" role="status">
        Enter a valid email
      </HintLabel>,
    );
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  it('renders icon and support text', () => {
    render(
      <HintLabel data-testid="hint" icon={<IconInfo data-testid="icon" />} supportText="0/120">
        Shown on your profile
      </HintLabel>,
    );
    expect(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByText('0/120')).toBeInTheDocument();
    expect(screen.getByTestId('hint')).toHaveTextContent('Shown on your profile 0/120');
  });

  it('renders no empty slots', () => {
    render(<HintLabel data-testid="hint">Hint</HintLabel>);
    expect(screen.getByTestId('hint').children).toHaveLength(1);
  });

  it('describes a field through aria-describedby', () => {
    render(
      <>
        <input aria-label="Password" aria-describedby="password-hint" />
        <HintLabel id="password-hint">At least 8 characters</HintLabel>
      </>,
    );
    expect(screen.getByRole('textbox', { name: 'Password' })).toHaveAccessibleDescription(
      'At least 8 characters',
    );
  });

  it('marks the disabled look', () => {
    render(
      <HintLabel data-testid="hint" disabled>
        Hint
      </HintLabel>,
    );
    expect(screen.getByTestId('hint')).toHaveAttribute('data-disabled');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <HintLabel ref={ref} className="custom" id="hint" title="More">
        Hint
      </HintLabel>,
    );
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'hint');
    expect(ref.current).toHaveAttribute('title', 'More');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <input aria-label="Email" aria-describedby="h1" />
        <HintLabel id="h1">We never share it</HintLabel>
        <input aria-label="Password" aria-describedby="h2" aria-invalid="true" />
        <HintLabel id="h2" tone="danger" icon={<IconAlert />} supportText="3/8">
          Too short
        </HintLabel>
        <input aria-label="Company" aria-describedby="h3" disabled />
        <HintLabel id="h3" disabled size="lg">
          Managed by your organisation
        </HintLabel>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
