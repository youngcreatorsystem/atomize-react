import { createRef } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Pepemoji, pepemojiNames, preloadPepemoji } from './Pepemoji';

const image = (root: HTMLElement) => root.querySelector('img');

describe('Pepemoji', () => {
  it('covers the 32 Figma variants', () => {
    expect(pepemojiNames).toHaveLength(32);
    expect(pepemojiNames).toContain('happy');
    expect(pepemojiNames).toContain('crypto-up');
  });

  it('reserves its box, then shows the image once it has loaded', async () => {
    render(<Pepemoji name="angry" data-testid="x" />);
    const root = screen.getByTestId('x');
    expect(root).toHaveAttribute('data-name', 'angry');
    expect(image(root)).toBeNull();
    await waitFor(() => expect(image(root)).not.toBeNull());
    expect(image(root)).toHaveAttribute('src', expect.stringMatching(/^data:image\/webp;base64,/));
    expect(image(root)).toHaveAttribute('alt', '');
  });

  it('shows an image that is already loaded on the first render', async () => {
    await preloadPepemoji(['banana']);
    render(<Pepemoji name="banana" data-testid="x" />);
    expect(image(screen.getByTestId('x'))).not.toBeNull();
  });

  it('follows the name when it changes', async () => {
    await preloadPepemoji(['cry', 'cute']);
    const { rerender } = render(<Pepemoji name="cry" data-testid="x" />);
    const first = image(screen.getByTestId('x'))!.getAttribute('src');
    rerender(<Pepemoji name="cute" data-testid="x" />);
    expect(image(screen.getByTestId('x'))!.getAttribute('src')).not.toBe(first);
    rerender(<Pepemoji name="dance" data-testid="x" />);
    expect(image(screen.getByTestId('x'))).toBeNull();
    await waitFor(() => expect(image(screen.getByTestId('x'))).not.toBeNull());
  });

  it('has a different image for every name', async () => {
    await preloadPepemoji();
    const sources = pepemojiNames.map((name) => {
      const { container, unmount } = render(<Pepemoji name={name} />);
      const source = container.querySelector('img')!.getAttribute('src');
      unmount();
      return source;
    });
    expect(new Set(sources).size).toBe(pepemojiNames.length);
  });

  it('is decorative without a label and an image with one', async () => {
    const { rerender } = render(<Pepemoji name="happy" data-testid="x" />);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(screen.getByTestId('x')).toHaveAttribute('aria-hidden', 'true');
    rerender(<Pepemoji name="happy" data-testid="x" label="Happy" />);
    expect(screen.getByRole('img', { name: 'Happy' })).toBe(screen.getByTestId('x'));
  });

  it('sets the size, treating numbers as px', () => {
    const { rerender } = render(<Pepemoji name="happy" data-testid="x" size={32} />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('32px');
    rerender(<Pepemoji name="happy" data-testid="x" size="4rem" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('4rem');
    rerender(<Pepemoji name="happy" data-testid="x" />);
    expect(screen.getByTestId('x').style.getPropertyValue('--_size')).toBe('');
  });

  it('merges className and style, forwards other props and the ref', () => {
    const ref = createRef<HTMLSpanElement>();
    render(
      <Pepemoji ref={ref} name="happy" data-testid="x" className="custom" style={{ opacity: 0.5 }} id="p" />,
    );
    const root = screen.getByTestId('x');
    expect(root).toHaveClass('custom');
    expect(root).toHaveStyle({ opacity: '0.5' });
    expect(root).toHaveAttribute('id', 'p');
    expect(ref.current).toBe(root);
  });

  it('has no accessibility violations', async () => {
    await preloadPepemoji(['happy', 'love']);
    const { container } = render(
      <p>
        <Pepemoji name="happy" label="Happy" /> <Pepemoji name="love" /> Thanks!
      </p>,
    );
    await expectNoA11yViolations(container);
  });
});
