import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { SiteHeader, siteHeaderVariants } from './SiteHeader';

describe('SiteHeader', () => {
  it('renders a header landmark, as a bar by default', () => {
    render(<SiteHeader start={<a href="#home">Home</a>} />);
    const header = screen.getByRole('banner');
    expect(header.tagName).toBe('HEADER');
    expect(header).toHaveClass('root', 'bar');
    expect(header).not.toHaveClass('centered');
  });

  it.each(siteHeaderVariants)('renders the %s variant', (variant) => {
    render(<SiteHeader variant={variant} start="Start" />);
    expect(screen.getByRole('banner')).toHaveClass(variant);
  });

  it('renders only the groups that are filled', () => {
    render(<SiteHeader start={<span>Start</span>} end={<span>End</span>} />);
    const header = screen.getByRole('banner');
    expect(header.children).toHaveLength(2);
    expect(header.children[0]).toHaveClass('group', 'start');
    expect(header.children[0]).toHaveTextContent('Start');
    expect(header.children[1]).toHaveClass('group', 'end');
    expect(header.children[1]).toHaveTextContent('End');
  });

  it('keeps both sides around a centred group, in reading order', () => {
    render(<SiteHeader center={<span>Middle</span>} end={<span>End</span>} />);
    const header = screen.getByRole('banner');
    expect(header).toHaveClass('centered');
    expect([...header.children].map((group) => group.className)).toEqual([
      'group start',
      'group center',
      'group end',
    ]);
    expect(header.children[0]).toBeEmptyDOMElement();
    expect(header.children[1]).toHaveTextContent('Middle');
  });

  it('merges className, forwards the other attributes and the ref to the header', () => {
    const ref = createRef<HTMLElement>();
    render(<SiteHeader ref={ref} className="custom" data-testid="header" aria-label="Site" start="Start" />);
    const header = screen.getByTestId('header');
    expect(header).toHaveClass('root', 'custom');
    expect(header).toHaveAttribute('aria-label', 'Site');
    expect(ref.current).toBe(header);
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <SiteHeader
        variant="floating"
        start={<a href="#home">Home</a>}
        center={
          <nav aria-label="Main">
            <a href="#pricing">Pricing</a>
          </nav>
        }
        end={<button type="button">Sign in</button>}
      />,
    );
    await expectNoA11yViolations(container);
  });
});
