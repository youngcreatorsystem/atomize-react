import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IconInfo } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { InfoNote, infoNoteSizes, infoNoteTones } from './InfoNote';

describe('InfoNote', () => {
  it('renders a note with its message', () => {
    render(<InfoNote>Prices include VAT</InfoNote>);
    const note = screen.getByRole('note');
    expect(note.tagName).toBe('DIV');
    expect(note).toHaveTextContent('Prices include VAT');
  });

  it('applies defaults: default tone, md', () => {
    render(<InfoNote>Note</InfoNote>);
    const note = screen.getByRole('note');
    expect(note).toHaveClass('root', 'md');
    for (const tone of infoNoteTones) expect(note).not.toHaveClass(tone);
  });

  it.each(infoNoteTones.filter((tone) => tone !== 'default'))('renders the %s tone', (tone) => {
    render(<InfoNote tone={tone}>Note</InfoNote>);
    expect(screen.getByRole('note')).toHaveClass(tone);
  });

  it.each(infoNoteSizes)('renders the %s size', (size) => {
    render(<InfoNote size={size}>Note</InfoNote>);
    expect(screen.getByRole('note')).toHaveClass(size);
  });

  it('renders the icon slot before the text, hidden from assistive tech', () => {
    render(<InfoNote icon={<IconInfo data-testid="icon" />}>Note</InfoNote>);
    const icon = screen.getByTestId('icon');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon.compareDocumentPosition(screen.getByText('Note'))).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });

  it('renders no icon wrapper when the slot is empty', () => {
    render(<InfoNote>Note</InfoNote>);
    expect(screen.getByRole('note').children).toHaveLength(1);
  });

  it('renders rich content', () => {
    render(
      <InfoNote>
        Read the <a href="/terms">terms</a>
      </InfoNote>,
    );
    expect(screen.getByRole('link', { name: 'terms' })).toHaveAttribute('href', '/terms');
  });

  it('forwards ref, className and native attributes, and lets the role be replaced', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <InfoNote ref={ref} className="custom" id="vat" role="status" data-kind="tax">
        Note
      </InfoNote>,
    );
    expect(ref.current).toBe(screen.getByRole('status'));
    expect(ref.current).toHaveClass('custom', 'root');
    expect(ref.current).toHaveAttribute('id', 'vat');
    expect(ref.current).toHaveAttribute('data-kind', 'tax');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <div>
        {infoNoteTones.map((tone) => (
          <InfoNote key={tone} tone={tone} icon={<IconInfo />}>
            A {tone} note
          </InfoNote>
        ))}
        <InfoNote size="sm">Without an icon</InfoNote>
      </div>,
    );
    await expectNoA11yViolations(container);
  });
});
