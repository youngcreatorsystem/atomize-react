import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { IconInfo } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { InputLabel, inputLabelSizes } from './InputLabel';

describe('InputLabel', () => {
  it('renders a native label tied to its field', () => {
    render(
      <>
        <InputLabel htmlFor="email">Email</InputLabel>
        <input id="email" />
      </>,
    );
    const label = screen.getByText('Email').closest('label');
    expect(label).toHaveAttribute('for', 'email');
    expect(screen.getByRole('textbox', { name: 'Email' })).toBeInTheDocument();
  });

  it('applies defaults: md, not disabled', () => {
    render(<InputLabel data-testid="label">Email</InputLabel>);
    expect(screen.getByTestId('label')).toHaveClass('root', 'md');
    expect(screen.getByTestId('label')).not.toHaveAttribute('data-disabled');
  });

  it.each(inputLabelSizes)('renders the %s size', (size) => {
    render(
      <InputLabel data-testid="label" size={size}>
        Email
      </InputLabel>,
    );
    expect(screen.getByTestId('label')).toHaveClass(size);
  });

  it('renders support text and icon, and keeps the support text in the accessible name', () => {
    render(
      <>
        <InputLabel htmlFor="phone" supportText="(optional)" icon={<IconInfo data-testid="icon" />}>
          Phone
        </InputLabel>
        <input id="phone" />
      </>,
    );
    expect(screen.getByText('(optional)')).toBeInTheDocument();
    expect(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByRole('textbox', { name: 'Phone (optional)' })).toBeInTheDocument();
  });

  it('renders no empty slots', () => {
    render(<InputLabel data-testid="label">Email</InputLabel>);
    expect(screen.getByTestId('label').children).toHaveLength(1);
  });

  it('focuses the field when the label is clicked', async () => {
    const user = userEvent.setup();
    render(
      <>
        <InputLabel htmlFor="email">Email</InputLabel>
        <input id="email" />
      </>,
    );
    await user.click(screen.getByText('Email'));
    expect(screen.getByRole('textbox')).toHaveFocus();
  });

  it('marks the disabled look without changing semantics', () => {
    render(
      <InputLabel data-testid="label" disabled>
        Email
      </InputLabel>,
    );
    expect(screen.getByTestId('label')).toHaveAttribute('data-disabled');
  });

  it('forwards ref, className and native attributes', () => {
    const ref = createRef<HTMLLabelElement>();
    render(
      <InputLabel ref={ref} className="custom" id="email-label" title="Email address">
        Email
      </InputLabel>,
    );
    expect(ref.current?.tagName).toBe('LABEL');
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'email-label');
    expect(ref.current).toHaveAttribute('title', 'Email address');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <InputLabel htmlFor="a">Email</InputLabel>
        <input id="a" />
        <InputLabel htmlFor="b" supportText="(optional)" icon={<IconInfo />} size="lg">
          Phone
        </InputLabel>
        <input id="b" />
        <InputLabel htmlFor="c" disabled>
          Company
        </InputLabel>
        <input id="c" disabled />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
