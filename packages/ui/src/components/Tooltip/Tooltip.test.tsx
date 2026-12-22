import { createRef, useState } from 'react';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { IconInfo } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Button } from '../Button';
import { IconButton } from '../IconButton';
import { Tooltip, TooltipProvider, tooltipAligns, tooltipSides } from './Tooltip';

beforeAll(() => {
  // jsdom has no layout: the positioning engine only needs the observer to exist.
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

/** Fake clock that Testing Library and user-event both know how to advance. */
function setupFakeTimers() {
  vi.useFakeTimers();
  // Testing Library only drains the timers it recognises as Jest's.
  vi.stubGlobal('jest', { advanceTimersByTime: (ms: number) => vi.advanceTimersByTime(ms) });
  return userEvent.setup({ advanceTimers: (ms) => vi.advanceTimersByTime(ms) });
}

const trigger = () => screen.getByRole('button', { name: 'Help' });

describe('Tooltip', () => {
  it('renders only the trigger until it is needed', () => {
    render(
      <Tooltip title="General information">
        <Button>Help</Button>
      </Tooltip>,
    );
    expect(trigger()).toBeInTheDocument();
    expect(trigger()).not.toHaveAttribute('aria-describedby');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('opens on keyboard focus and describes the trigger', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip title="General information" description="Something you might like to know.">
        <Button>Help</Button>
      </Tooltip>,
    );
    await user.tab();
    expect(trigger()).toHaveFocus();
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveClass('root');
    expect(tooltip).toHaveTextContent('General information');
    expect(trigger()).toHaveAttribute('aria-describedby', tooltip.id);
    expect(trigger()).toHaveAccessibleDescription('General information Something you might like to know.');
  });

  it('closes on Escape and when focus leaves', async () => {
    const user = userEvent.setup();
    render(
      <>
        <Tooltip title="General information">
          <Button>Help</Button>
        </Tooltip>
        <Button>Next</Button>
      </>,
    );
    await user.tab();
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();

    await user.tab({ shift: true });
    await user.tab();
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Next' })).toHaveFocus();
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('opens when the pointer rests on the trigger for the delay, 700ms by default', async () => {
    const user = setupFakeTimers();
    render(
      <Tooltip title="General information">
        <Button>Help</Button>
      </Tooltip>,
    );
    await user.hover(trigger());
    act(() => vi.advanceTimersByTime(699));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  it('honours delayDuration and closes when the pointer leaves', async () => {
    const user = setupFakeTimers();
    render(
      <Tooltip title="General information" delayDuration={100} disableHoverableContent>
        <Button>Help</Button>
      </Tooltip>,
    );
    await user.hover(trigger());
    act(() => vi.advanceTimersByTime(99));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    await user.unhover(trigger());
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('closes when the trigger is pressed and keeps the handlers of the trigger', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Tooltip title="General information">
        <Button onClick={onClick}>Help</Button>
      </Tooltip>,
    );
    await user.tab();
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    await user.click(trigger());
    expect(onClick).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('starts open with defaultOpen and then keeps its own state', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Tooltip title="General information" defaultOpen onOpenChange={onOpenChange}>
        <Button>Help</Button>
      </Tooltip>,
    );
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('is controlled with open and onOpenChange', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Tooltip
            title="General information"
            open={open}
            onOpenChange={(next) => {
              onOpenChange(next);
              setOpen(next);
            }}
          >
            <Button>Help</Button>
          </Tooltip>
          <Button onClick={() => setOpen(true)}>Show</Button>
        </>
      );
    }
    render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Show' }));
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenLastCalledWith(false);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('stays open while the owner says so', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Tooltip title="General information" open onOpenChange={onOpenChange}>
        <Button>Help</Button>
      </Tooltip>,
    );
    await user.keyboard('{Escape}');
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByRole('tooltip')).toBeInTheDocument();
  });

  it.each(tooltipSides)('opens on the %s side', (side) => {
    render(
      <Tooltip title="General information" side={side} open>
        <Button>Help</Button>
      </Tooltip>,
    );
    expect(screen.getByRole('tooltip')).toHaveAttribute('data-side', side);
  });

  it.each(tooltipAligns)('lines up at %s', (align) => {
    render(
      <Tooltip title="General information" align={align} open>
        <Button>Help</Button>
      </Tooltip>,
    );
    expect(screen.getByRole('tooltip')).toHaveAttribute('data-align', align);
  });

  it('defaults to the top side, centred', () => {
    render(
      <Tooltip title="General information" open>
        <Button>Help</Button>
      </Tooltip>,
    );
    expect(screen.getByRole('tooltip')).toHaveAttribute('data-side', 'top');
    expect(screen.getByRole('tooltip')).toHaveAttribute('data-align', 'center');
  });

  it('renders description, icon and media', () => {
    render(
      <Tooltip
        open
        title="General information"
        description="Something you might like to know."
        icon={<IconInfo data-testid="icon" />}
        media={<img src="/preview.png" alt="The new editor" />}
      >
        <Button>Help</Button>
      </Tooltip>,
    );
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip).toHaveTextContent('Something you might like to know.');
    const icon = screen.getByTestId('icon');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    // Composes the atom instead of restyling it.
    expect(icon.parentElement).toHaveClass('root', 'secondary', 'xs');
    expect(tooltip).toContainElement(screen.getByRole('img', { name: 'The new editor' }));
  });

  it('draws the Figma pointer', () => {
    render(
      <Tooltip title="General information" open>
        <Button>Help</Button>
      </Tooltip>,
    );
    const pointer = screen.getByRole('tooltip').querySelector('svg.pointer');
    expect(pointer).toHaveAttribute('viewBox', '0 0 16 8');
    expect(pointer).toHaveAttribute('width', '16');
    expect(pointer).toHaveAttribute('height', '8');
    expect(pointer).toHaveAttribute('aria-hidden', 'true');
  });

  it('forwards ref, className and native attributes to the tooltip', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Tooltip ref={ref} title="General information" open className="custom" data-kind="hint">
        <Button>Help</Button>
      </Tooltip>,
    );
    const tooltip = screen.getByRole('tooltip');
    expect(ref.current).toBe(tooltip);
    expect(tooltip).toHaveClass('custom', 'root');
    expect(tooltip).toHaveAttribute('data-kind', 'hint');
  });

  it('works with any focusable trigger that forwards its ref', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip title="Copy link">
        <IconButton aria-label="Copy">
          <IconInfo />
        </IconButton>
      </Tooltip>,
    );
    await user.tab();
    expect(screen.getByRole('button', { name: 'Copy' })).toHaveAccessibleDescription('Copy link');
  });

  it('shares the delay of a TooltipProvider and lets a tooltip override it', async () => {
    const user = setupFakeTimers();
    render(
      <TooltipProvider delayDuration={50} disableHoverableContent>
        <Tooltip title="First tip">
          <Button>Help</Button>
        </Tooltip>
        <Tooltip title="Second tip" delayDuration={200}>
          <Button>More</Button>
        </Tooltip>
      </TooltipProvider>,
    );
    await user.hover(trigger());
    act(() => vi.advanceTimersByTime(50));
    expect(screen.getByRole('tooltip')).toHaveTextContent('First tip');
    await user.unhover(trigger());
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    // Past the skip window (300ms) the next tooltip waits for its own delay again.
    act(() => vi.advanceTimersByTime(300));
    await user.hover(screen.getByRole('button', { name: 'More' }));
    act(() => vi.advanceTimersByTime(199));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByRole('tooltip')).toHaveTextContent('Second tip');
  });

  it('opens the next tooltip at once inside the skip window of the provider', async () => {
    const user = setupFakeTimers();
    render(
      <Tooltip.Provider delayDuration={500} skipDelayDuration={300} disableHoverableContent>
        <Tooltip title="First tip">
          <Button>Help</Button>
        </Tooltip>
        <Tooltip title="Second tip">
          <Button>More</Button>
        </Tooltip>
      </Tooltip.Provider>,
    );
    await user.hover(trigger());
    act(() => vi.advanceTimersByTime(500));
    expect(screen.getByRole('tooltip')).toHaveTextContent('First tip');
    await user.hover(screen.getByRole('button', { name: 'More' }));
    expect(screen.getByRole('tooltip')).toHaveTextContent('Second tip');
  });

  it('exposes the provider as a static member', () => {
    expect(Tooltip.Provider).toBe(TooltipProvider);
  });

  it('carries the theme of a nested ThemeProvider into the portal', () => {
    render(
      <ThemeProvider theme="dark" radius="round">
        <Tooltip title="General information" open>
          <Button>Help</Button>
        </Tooltip>
      </ThemeProvider>,
    );
    const tooltip = screen.getByRole('tooltip');
    expect(tooltip.closest('[data-testid], [data-az-theme]')).toBe(tooltip);
    expect(tooltip).toHaveAttribute('data-az-theme', 'dark');
    expect(tooltip).toHaveAttribute('data-az-radius', 'round');
    expect(tooltip).toHaveAttribute('data-az-brand', 'piccoli-mondi');
  });

  it('inherits the theme of the document when there is no ThemeProvider', () => {
    render(
      <Tooltip title="General information" open>
        <Button>Help</Button>
      </Tooltip>,
    );
    expect(screen.getByRole('tooltip')).not.toHaveAttribute('data-az-theme');
  });

  it('has no accessibility violations', async () => {
    const { baseElement } = render(
      <Tooltip
        open
        title="General information"
        description="Something you might like to know."
        icon={<IconInfo />}
      >
        <IconButton aria-label="Help">
          <IconInfo />
        </IconButton>
      </Tooltip>,
    );
    await expectNoA11yViolations(baseElement);
  });
});
