import { createRef } from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Scroller, scrollerOrientations, scrollerTypes } from './Scroller';

/**
 * jsdom has no ResizeObserver and no layout. Radix needs the first to mount its
 * scrollbars; this stand-in reports once, on observe, like the real one does.
 */
class ResizeObserverStub implements ResizeObserver {
  constructor(private readonly callback: ResizeObserverCallback) {}
  observe() {
    this.callback([], this);
  }
  unobserve() {}
  disconnect() {}
}

beforeAll(() => {
  vi.stubGlobal('ResizeObserver', ResizeObserverStub);
});

afterEach(() => {
  vi.restoreAllMocks();
});

/** Makes every element look 100px tall and wide with 400px of content, i.e. overflowing on both axes. */
function mockOverflow() {
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(100);
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(400);
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(400);
}

const viewportOf = (root: HTMLElement) =>
  root.querySelector<HTMLElement>('[data-radix-scroll-area-viewport]') as HTMLElement;
/** Radix marks its scrollbars, and nothing else, with `data-orientation`. */
const scrollbarsOf = (root: HTMLElement) =>
  Array.from(root.querySelectorAll<HTMLElement>(':scope > [data-orientation]')).map(
    (scrollbar) => scrollbar.dataset.orientation,
  );

describe('Scroller', () => {
  it('renders the content inside a div', () => {
    render(
      <Scroller data-testid="scroller">
        <p>Content</p>
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    expect(root.tagName).toBe('DIV');
    expect(root).toHaveClass('root');
    expect(viewportOf(root)).toContainElement(screen.getByText('Content'));
  });

  it('scrolls vertically by default', () => {
    render(<Scroller data-testid="scroller">Content</Scroller>);
    expect(viewportOf(screen.getByTestId('scroller'))).toHaveStyle({
      overflowY: 'scroll',
      overflowX: 'hidden',
    });
  });

  it.each([
    ['vertical', 'hidden', 'scroll', ['vertical']],
    ['horizontal', 'scroll', 'hidden', ['horizontal']],
    ['both', 'scroll', 'scroll', ['vertical', 'horizontal']],
  ] as const)('orientation %s scrolls on its axes and draws their scrollbars', (orientation, x, y, bars) => {
    render(
      <Scroller orientation={orientation} type="always" data-testid="scroller">
        Content
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    expect(viewportOf(root)).toHaveStyle({ overflowX: x, overflowY: y });
    expect(scrollbarsOf(root)).toEqual(bars);
  });

  it('covers every orientation and type the component exports', () => {
    expect(scrollerOrientations).toEqual(['vertical', 'horizontal', 'both']);
    expect(scrollerTypes).toEqual(['hover', 'scroll', 'auto', 'always']);
  });

  it.each(scrollerTypes)('renders with type %s', (type) => {
    render(
      <Scroller type={type} orientation="both" data-testid="scroller">
        Content
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    expect(viewportOf(root)).toHaveTextContent('Content');
    // Only `always` shows scrollbars over content that does not overflow.
    expect(scrollbarsOf(root)).toEqual(type === 'always' ? ['vertical', 'horizontal'] : []);
  });

  it('styles the scrollbar and the thumb', () => {
    render(
      <Scroller type="always" orientation="both" data-testid="scroller">
        Content
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    const [vertical, horizontal] = Array.from(root.querySelectorAll(':scope > [data-orientation]'));
    expect(vertical).toHaveClass('scrollbar', 'vertical');
    expect(horizontal).toHaveClass('scrollbar', 'horizontal');
  });

  it('draws a thumb in each scrollbar when the content overflows', async () => {
    mockOverflow();
    render(
      <Scroller type="always" orientation="both" data-testid="scroller">
        Content
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    await waitFor(() => expect(root.querySelectorAll('.thumb')).toHaveLength(2));
  });

  it('type "auto" shows the scrollbar only when the content overflows', async () => {
    mockOverflow();
    render(
      <Scroller type="auto" data-testid="scroller">
        Content
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    await waitFor(() => expect(scrollbarsOf(root)).toEqual(['vertical']));
  });

  it('type "hover" shows the scrollbar while the pointer is over the scroller', async () => {
    mockOverflow();
    const user = userEvent.setup();
    render(
      <>
        <Scroller scrollHideDelay={0} data-testid="scroller">
          Content
        </Scroller>
        <button type="button">Outside</button>
      </>,
    );
    const root = screen.getByTestId('scroller');
    expect(scrollbarsOf(root)).toEqual([]);

    await user.hover(root);
    await waitFor(() => expect(scrollbarsOf(root)).toEqual(['vertical']));

    await user.hover(screen.getByRole('button', { name: 'Outside' }));
    await waitFor(() => expect(scrollbarsOf(root)).toEqual([]));
  });

  it('type "scroll" shows the scrollbar while the content scrolls', async () => {
    mockOverflow();
    render(
      <Scroller type="scroll" scrollHideDelay={0} data-testid="scroller">
        Content
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    const viewport = viewportOf(root);
    expect(scrollbarsOf(root)).toEqual([]);

    viewport.scrollTop = 40;
    fireEvent.scroll(viewport);
    await waitFor(() => expect(scrollbarsOf(root)).toEqual(['vertical']));
    // Scrolling stops: the scrollbar goes away after the delay.
    await waitFor(() => expect(scrollbarsOf(root)).toEqual([]));
  });

  it('makes the scrolling area a tab stop, so the keyboard can scroll it', async () => {
    const user = userEvent.setup();
    render(
      <Scroller aria-label="Release notes">
        <p>Content</p>
      </Scroller>,
    );
    const region = screen.getByRole('region', { name: 'Release notes' });
    expect(region).toHaveAttribute('tabindex', '0');
    await user.tab();
    expect(region).toHaveFocus();
    expect(region).toHaveClass('viewport');
  });

  it('keeps the tab order: the scrolling area first, then its content', async () => {
    const user = userEvent.setup();
    render(
      <Scroller aria-label="Actions">
        <button type="button">Inside</button>
      </Scroller>,
    );
    await user.tab();
    expect(screen.getByRole('region', { name: 'Actions' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Inside' })).toHaveFocus();
  });

  it('is not a tab stop with focusable={false}', async () => {
    const user = userEvent.setup();
    render(
      <Scroller focusable={false} data-testid="scroller">
        <button type="button">Inside</button>
      </Scroller>,
    );
    expect(viewportOf(screen.getByTestId('scroller'))).not.toHaveAttribute('tabindex');
    await user.tab();
    expect(screen.getByRole('button', { name: 'Inside' })).toHaveFocus();
  });

  it('exposes a region only when it has a name', () => {
    const { rerender } = render(<Scroller data-testid="scroller">Content</Scroller>);
    const viewport = viewportOf(screen.getByTestId('scroller'));
    expect(viewport).not.toHaveAttribute('role');
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    // Still reachable from the keyboard without a name.
    expect(viewport).toHaveAttribute('tabindex', '0');

    rerender(
      <>
        <h2 id="notes">Notes</h2>
        <Scroller aria-labelledby="notes">Content</Scroller>
      </>,
    );
    expect(screen.getByRole('region', { name: 'Notes' })).toHaveTextContent('Content');
  });

  it('puts the name on the scrolling element, not on the outer box', () => {
    render(
      <Scroller aria-label="Log" data-testid="scroller">
        Content
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    expect(root).not.toHaveAttribute('aria-label');
    expect(viewportOf(root)).toHaveAttribute('aria-label', 'Log');
  });

  it('calls onScroll when the content scrolls', () => {
    const onScroll = vi.fn();
    render(
      <Scroller onScroll={onScroll} data-testid="scroller">
        Content
      </Scroller>,
    );
    const viewport = viewportOf(screen.getByTestId('scroller'));
    viewport.scrollTop = 24;
    fireEvent.scroll(viewport);
    expect(onScroll).toHaveBeenCalledTimes(1);
    expect(onScroll.mock.calls[0]?.[0].target).toBe(viewport);
  });

  it('gives access to the scrolling element through viewportRef', () => {
    const viewportRef = createRef<HTMLDivElement>();
    render(
      <Scroller viewportRef={viewportRef} data-testid="scroller">
        Content
      </Scroller>,
    );
    expect(viewportRef.current).toBe(viewportOf(screen.getByTestId('scroller')));
  });

  it('forwards ref, className and native attributes to the root', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Scroller ref={ref} className="custom" id="panel" style={{ maxHeight: 200 }} data-testid="scroller">
        Content
      </Scroller>,
    );
    const root = screen.getByTestId('scroller');
    expect(ref.current).toBe(root);
    expect(root).toHaveClass('custom', 'root');
    expect(root).toHaveAttribute('id', 'panel');
    // Radix adds its own inline styles; the caller's are kept.
    expect(root).toHaveStyle({ maxHeight: '200px', position: 'relative' });
  });

  it.each(['ltr', 'rtl'] as const)('sets the %s reading direction', (dir) => {
    render(
      <Scroller dir={dir} data-testid="scroller">
        Content
      </Scroller>,
    );
    expect(screen.getByTestId('scroller')).toHaveAttribute('dir', dir);
  });

  it('has no accessibility violations', async () => {
    mockOverflow();
    const { container } = render(
      <div>
        <Scroller aria-label="Release notes" type="always" orientation="both">
          <p>Named and focusable.</p>
        </Scroller>
        <h2 id="terms">Terms</h2>
        <Scroller aria-labelledby="terms" type="auto">
          <p>Named by a heading.</p>
        </Scroller>
        <Scroller>
          <p>Focusable, without a name.</p>
        </Scroller>
        <Scroller focusable={false} orientation="horizontal">
          <button type="button">Focusable content</button>
        </Scroller>
      </div>,
    );
    await waitFor(() => expect(container.querySelectorAll('.thumb').length).toBeGreaterThan(0));
    await expectNoA11yViolations(container);
  });
});
