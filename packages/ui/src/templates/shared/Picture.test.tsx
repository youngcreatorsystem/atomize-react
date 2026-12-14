import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Picture, pictureSurfaces } from './Picture';

const pixel = 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';

describe('Picture', () => {
  it('paints only the neutral surface while the image is missing', () => {
    render(<Picture data-testid="picture" />);
    const picture = screen.getByTestId('picture');
    expect(picture.tagName).toBe('SPAN');
    expect(picture).toHaveClass('root', 'neutral');
    expect(picture).toBeEmptyDOMElement();
    expect(picture).not.toHaveAttribute('role');
  });

  it.each(pictureSurfaces)('paints the %s surface', (surface) => {
    render(<Picture data-testid="picture" surface={surface} />);
    expect(screen.getByTestId('picture')).toHaveClass(surface);
  });

  it('renders a decorative image when it has a source and no description', () => {
    render(<Picture data-testid="picture" src={pixel} />);
    const image = screen.getByTestId('picture').querySelector('img');
    expect(image).toHaveAttribute('src', pixel);
    expect(image).toHaveAttribute('alt', '');
    expect(screen.queryByRole('img')).toBeNull();
  });

  it('names the image with alt', () => {
    render(<Picture src={pixel} alt="A frog in a tunic" />);
    expect(screen.getByRole('img', { name: 'A frog in a tunic' }).tagName).toBe('IMG');
  });

  it('keeps a described picture announced while its file is missing', () => {
    render(<Picture alt="A frog in a tunic" />);
    expect(screen.getByRole('img', { name: 'A frog in a tunic' }).tagName).toBe('SPAN');
  });

  it('merges className, forwards the other attributes and the ref to the box', () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Picture ref={ref} className="custom" data-testid="picture" />);
    const picture = screen.getByTestId('picture');
    expect(picture).toHaveClass('root', 'custom');
    expect(ref.current).toBe(picture);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <Picture />
        <Picture src={pixel} />
        <Picture src={pixel} alt="A frog in a tunic" />
        <Picture alt="A frog in a tunic" />
      </>,
    );
    await expectNoA11yViolations(container);
  });
});
