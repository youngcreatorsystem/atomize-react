import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { QRCode, qrCodeVariants } from './QRCode';
import { roundPath, squarePath, toMatrix } from './matrix';

const FINDER = ['1111111', '1000001', '1011101', '1011101', '1011101', '1000001', '1111111'];
const block = (matrix: ReturnType<typeof toMatrix>, x: number, y: number) =>
  matrix.slice(y, y + 7).map((row) =>
    row
      .slice(x, x + 7)
      .map((dark) => (dark ? 1 : 0))
      .join(''),
  );

describe('QR matrix', () => {
  it('encodes a short value as a version 1 symbol with the three finder patterns', () => {
    const matrix = toMatrix('atomize', 'L');
    expect(matrix).toHaveLength(21);
    expect(matrix.every((row) => row.length === 21)).toBe(true);
    expect(block(matrix, 0, 0)).toEqual(FINDER);
    expect(block(matrix, 14, 0)).toEqual(FINDER);
    expect(block(matrix, 0, 14)).toEqual(FINDER);
  });

  it('alternates the timing patterns', () => {
    const matrix = toMatrix('https://atomizedesign.com', 'M');
    for (let i = 8; i < matrix.length - 8; i++) {
      expect(matrix[6]![i]).toBe(i % 2 === 0);
      expect(matrix[i]![6]).toBe(i % 2 === 0);
    }
  });

  it('grows with the content and with the error correction level', () => {
    const short = toMatrix('a', 'L').length;
    expect(toMatrix('a'.repeat(200), 'L').length).toBeGreaterThan(short);
    expect(toMatrix('a'.repeat(40), 'H').length).toBeGreaterThan(toMatrix('a'.repeat(40), 'L').length);
  });

  it('rejects a value that cannot fit', () => {
    expect(() => toMatrix('a'.repeat(8000), 'H')).toThrow(RangeError);
  });

  it('draws one square run per group of dark modules on a row', () => {
    const matrix = [
      [true, true, false],
      [false, false, true],
      [true, false, true],
    ];
    expect(squarePath(matrix)).toBe('M0 0h2v1h-2zM2 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1z');
  });

  it('draws the finders as three nested rounded squares and the rest as dots', () => {
    const matrix = toMatrix('atomize', 'L');
    const path = roundPath(matrix);
    const dark = matrix.flat().filter(Boolean).length;
    const finderModules = 3 * 33;
    // 9 rounded squares (4 arcs each) plus one dot (2 arcs) per dark module outside the finders.
    expect(path.match(/z/g)).toHaveLength(9 + dark - finderModules);
    expect(path.startsWith('M2.25 0h2.5a2.25 2.25 0 0 1 2.25 2.25')).toBe(true);
  });
});

describe('QRCode', () => {
  it('is an image named by label, with the drawing hidden', () => {
    const { container } = render(<QRCode value="https://example.com" label="QR code for example.com" />);
    expect(screen.getByRole('img', { name: 'QR code for example.com' })).toHaveAttribute(
      'data-variant',
      'square',
    );
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });

  it.each(qrCodeVariants)('draws the %s variant', (variant) => {
    const { container } = render(<QRCode value="https://example.com" label="QR" variant={variant} />);
    expect(screen.getByRole('img')).toHaveAttribute('data-variant', variant);
    expect(container.querySelector('path')?.getAttribute('d')?.length).toBeGreaterThan(100);
  });

  it('keeps the Figma margin of 1/14 of the symbol around it', () => {
    const { container } = render(<QRCode value="atomize" label="QR" errorCorrection="L" />);
    expect(container.querySelector('svg')).toHaveAttribute('viewBox', '-1.5 -1.5 24 24');
  });

  it('changes when the value, the variant or the error correction change', () => {
    const d = () => document.querySelector('path')!.getAttribute('d');
    const { rerender } = render(<QRCode value="one" label="QR" />);
    const first = d();
    rerender(<QRCode value="two" label="QR" />);
    const second = d();
    expect(second).not.toBe(first);
    rerender(<QRCode value="two" label="QR" variant="round" />);
    expect(d()).not.toBe(second);
    rerender(<QRCode value="two" label="QR" errorCorrection="H" />);
    expect(d()).not.toBe(second);
  });

  it('sets the size, treating numbers as px', () => {
    const { rerender } = render(<QRCode value="x" label="QR" size={200} />);
    expect(screen.getByRole('img').style.getPropertyValue('--_size')).toBe('200px');
    rerender(<QRCode value="x" label="QR" size="10rem" />);
    expect(screen.getByRole('img').style.getPropertyValue('--_size')).toBe('10rem');
    rerender(<QRCode value="x" label="QR" />);
    expect(screen.getByRole('img').style.getPropertyValue('--_size')).toBe('');
  });

  it('merges className and style, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<QRCode ref={ref} value="x" label="QR" className="custom" style={{ opacity: 0.5 }} id="qr" />);
    const root = screen.getByRole('img');
    expect(root).toHaveClass('custom');
    expect(root).toHaveStyle({ opacity: '0.5' });
    expect(root).toHaveAttribute('id', 'qr');
    expect(ref.current).toBe(root);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        <QRCode value="https://example.com" label="QR code for example.com" />
        <QRCode value="https://example.com" label="Round QR code for example.com" variant="round" />
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
