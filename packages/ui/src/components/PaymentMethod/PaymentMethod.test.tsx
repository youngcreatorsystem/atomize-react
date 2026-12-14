import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { PaymentMethod, paymentMethodLabels, paymentMethodNames } from './PaymentMethod';

describe('PaymentMethod', () => {
  it('covers the four Figma variants', () => {
    expect([...paymentMethodNames].sort()).toEqual(['apple-pay', 'g-pay', 'mastercard', 'visa']);
  });

  it.each(paymentMethodNames)('draws %s as an image named after the brand', (name) => {
    const { container } = render(<PaymentMethod name={name} />);
    expect(screen.getByRole('img', { name: paymentMethodLabels[name] })).toHaveAttribute('data-method', name);
    expect(container.querySelectorAll('svg path').length).toBeGreaterThan(0);
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it('draws different artwork for each name', () => {
    const markup = paymentMethodNames.map((name) => {
      const { container, unmount } = render(<PaymentMethod name={name} />);
      const paths = [...container.querySelectorAll('path')].map((node) => node.getAttribute('d'));
      unmount();
      return paths.join('|');
    });
    expect(new Set(markup).size).toBe(paymentMethodNames.length);
  });

  it('keeps the height each mark has in Figma', () => {
    const heights = Object.fromEntries(
      paymentMethodNames.map((name) => {
        const { unmount } = render(<PaymentMethod name={name} data-testid="x" />);
        const height = screen.getByTestId('x').style.getPropertyValue('--_art-height');
        unmount();
        return [name, height];
      }),
    );
    expect(heights).toEqual({
      'apple-pay': '1rem',
      'g-pay': '1rem',
      mastercard: '1.125rem',
      visa: '0.875rem',
    });
  });

  it('takes a custom label', () => {
    render(<PaymentMethod name="visa" label="Paga con Visa" />);
    expect(screen.getByRole('img', { name: 'Paga con Visa' })).toBeInTheDocument();
  });

  it('is hidden from assistive tech with an empty label', () => {
    render(<PaymentMethod name="visa" label="" data-testid="x" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByTestId('x')).toHaveAttribute('aria-hidden', 'true');
  });

  it('merges className and style, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <PaymentMethod
        ref={ref}
        name="visa"
        data-testid="x"
        className="custom"
        style={{ opacity: 0.5 }}
        id="pm"
      />,
    );
    const root = screen.getByTestId('x');
    expect(root).toHaveClass('custom');
    expect(root).toHaveStyle({ opacity: '0.5' });
    expect(root.style.getPropertyValue('--_art-height')).toBe('0.875rem');
    expect(root).toHaveAttribute('id', 'pm');
    expect(ref.current).toBe(root);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        {paymentMethodNames.map((name) => (
          <PaymentMethod key={name} name={name} />
        ))}
        <PaymentMethod name="visa" label="" /> Visa
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
