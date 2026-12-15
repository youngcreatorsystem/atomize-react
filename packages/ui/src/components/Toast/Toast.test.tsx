import { createRef, useState } from 'react';
import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { IconInfo } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Button } from '../Button';
import {
  Toast,
  ToastAction,
  ToastCard,
  Toaster,
  toastTones,
  toasterPositions,
  useToast,
  type ToastOptions,
  type ToasterApi,
} from './Toast';

beforeAll(() => {
  // jsdom does not implement pointer capture, which the swipe gesture relies on.
  Element.prototype.hasPointerCapture ??= () => false;
  Element.prototype.setPointerCapture ??= () => {};
  Element.prototype.releasePointerCapture ??= () => {};
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

/** Fake clock that Testing Library and user-event both know how to advance. */
function setupFakeTimers() {
  vi.useFakeTimers();
  // Testing Library only drains the timers it recognises as Jest's.
  vi.stubGlobal('jest', { advanceTimersByTime: (ms: number) => vi.advanceTimersByTime(ms) });
  return userEvent.setup({ advanceTimers: (ms) => vi.advanceTimersByTime(ms) });
}

/** Lets the Toaster register its viewport, which the toasts are rendered into. */
const settle = () => act(async () => {});

const region = () => screen.getByRole('region', { name: 'Notifications (F8)' });
const viewport = () => within(region()).getByRole('list');
const toast = () => within(viewport()).getByRole('listitem');
const queryToast = () => within(viewport()).queryByRole('listitem');

/** Buttons that drive `useToast`, and a handle on its API. */
function Harness({ options, api }: { options: ToastOptions; api?: (value: ToasterApi) => void }) {
  const value = useToast();
  api?.(value);
  return (
    <>
      <Button onClick={() => value.toast(options)}>Show</Button>
      <Button onClick={() => value.dismiss()}>Dismiss all</Button>
    </>
  );
}

describe('Toast', () => {
  it('is a list item in the region of the toasts', async () => {
    render(
      <Toaster>
        <Toast title="General information" />
      </Toaster>,
    );
    await settle();
    expect(viewport().tagName).toBe('OL');
    expect(toast().tagName).toBe('LI');
    expect(toast()).toHaveClass('root');
    expect(toast()).toHaveTextContent('General information');
    expect(toast()).toHaveAttribute('data-state', 'open');
    for (const tone of toastTones) expect(toast()).not.toHaveClass(tone);
    expect(toast()).not.toHaveClass('toned');
  });

  it('refuses to render outside a Toaster', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Toast title="Lost" />)).toThrow('<Toast> must be rendered inside a <Toaster>.');
  });

  it.each(toastTones.filter((tone) => tone !== 'default'))('renders the %s tone', async (tone) => {
    render(
      <Toaster>
        <Toast tone={tone} title="Title" />
      </Toaster>,
    );
    await settle();
    expect(toast()).toHaveClass('toned', tone);
  });

  it('renders secondary text, description, support text, icon and actions', async () => {
    render(
      <Toaster>
        <Toast
          title="General information"
          secondaryText="• 2 min ago"
          description="Something you might like to know."
          supportText="This message will close in 5 seconds."
          icon={<IconInfo data-testid="icon" />}
          actions={
            <ToastAction altText="Open Settings to accept">
              <Button variant="secondary" size="sm">
                Accept
              </Button>
            </ToastAction>
          }
        />
      </Toaster>,
    );
    await settle();
    const item = within(toast());
    const title = item.getByText('General information');
    expect(title.nextElementSibling).toHaveTextContent('• 2 min ago');
    expect(item.getByText('Something you might like to know.')).toHaveClass('description');
    expect(item.getByText('This message will close in 5 seconds.')).toHaveClass('supportText');
    const icon = item.getByTestId('icon');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    // Composes the atom instead of restyling it.
    expect(icon.parentElement).toHaveClass('root', 'primaryLight', 'xs', 'icon');
    expect(item.getByRole('button', { name: 'Accept' }).parentElement).toHaveClass('actions');
  });

  it('renders nothing for the slots that are empty', async () => {
    render(
      <Toaster>
        <Toast title="Title" closable={false} />
      </Toaster>,
    );
    await settle();
    expect(toast().children).toHaveLength(1);
    expect(within(toast()).queryByRole('button')).not.toBeInTheDocument();
    expect(toast().querySelector('.actions, .description, .secondaryText, .supportText')).toBeNull();
  });

  it('closes from the close button, which is described by the title', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Toaster>
        <Toast title="Payment failed" onOpenChange={onOpenChange} />
      </Toaster>,
    );
    await settle();
    const close = within(toast()).getByRole('button', { name: 'Close' });
    expect(close).toHaveClass('iconOnly', 'tertiary', 'sm');
    expect(close).toHaveAccessibleDescription('Payment failed');
    await user.click(close);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(queryToast()).not.toBeInTheDocument();
  });

  it('names the close button with closeLabel', async () => {
    render(
      <Toaster>
        <Toast title="Title" closeLabel="Dismiss" />
      </Toaster>,
    );
    await settle();
    expect(within(toast()).getByRole('button', { name: 'Dismiss' })).toBeInTheDocument();
  });

  it('is reached with Tab and closed with Escape, and hands focus back to the region', async () => {
    const user = userEvent.setup();
    render(
      <Toaster>
        <Toast
          title="File deleted"
          actions={
            <ToastAction altText="Open Trash to restore the file">
              <Button variant="secondary" size="sm">
                Undo
              </Button>
            </ToastAction>
          }
        />
      </Toaster>,
    );
    await settle();
    await user.tab();
    expect(toast()).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Undo' })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
    await user.keyboard('{Escape}');
    expect(queryToast()).not.toBeInTheDocument();
    expect(viewport()).toHaveFocus();
  });

  it('closes from the close button with the keyboard', async () => {
    const user = userEvent.setup();
    render(
      <Toaster>
        <Toast title="Title" />
      </Toaster>,
    );
    await settle();
    await user.tab();
    await user.tab();
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(queryToast()).not.toBeInTheDocument();
  });

  it('moves focus to the toasts with the hotkey', async () => {
    const user = userEvent.setup();
    render(
      <Toaster>
        <Button>Page</Button>
        <Toast title="Title" />
      </Toaster>,
    );
    await settle();
    await user.keyboard('[F8]');
    expect(viewport()).toHaveFocus();
  });

  it('runs an action, then closes', async () => {
    const user = userEvent.setup();
    const onUndo = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <Toaster>
        <Toast
          title="File deleted"
          onOpenChange={onOpenChange}
          actions={
            <Toast.Action altText="Open Trash to restore the file">
              <Button variant="secondary" size="sm" onClick={onUndo}>
                Undo
              </Button>
            </Toast.Action>
          }
        />
      </Toaster>,
    );
    await settle();
    const undo = screen.getByRole('button', { name: 'Undo' });
    expect(undo).toHaveClass('secondary', 'sm');
    await user.click(undo);
    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(queryToast()).not.toBeInTheDocument();
  });

  it('exposes the action as a static member and forwards its ref', async () => {
    expect(Toast.Action).toBe(ToastAction);
    const ref = createRef<HTMLButtonElement>();
    render(
      <Toaster>
        <Toast
          title="Title"
          actions={
            <ToastAction ref={ref} altText="Open Settings" data-kind="primary">
              <Button size="sm">Open</Button>
            </ToastAction>
          }
        />
      </Toaster>,
    );
    await settle();
    expect(ref.current).toBe(screen.getByRole('button', { name: 'Open' }));
    expect(ref.current).toHaveAttribute('data-kind', 'primary');
  });

  it('announces title, texts and the alternative of each action, not the buttons', async () => {
    render(
      <Toaster>
        <Toast
          title="File deleted"
          secondaryText="• just now"
          description="It stays in Trash for 30 days."
          supportText="Closes in 5 seconds."
          actions={
            <ToastAction altText="Open Trash to restore the file">
              <Button variant="secondary" size="sm">
                Undo
              </Button>
            </ToastAction>
          }
        />
      </Toaster>,
    );
    const status = await screen.findByText(/File deleted/, { selector: '[role="status"]' });
    expect(status).toHaveAttribute('aria-live', 'assertive');
    expect(status.textContent?.replace(/\s+/g, ' ')).toBe(
      'Notification File deleted • just now It stays in Trash for 30 days. Open Trash to restore the file Closes in 5 seconds.',
    );
  });

  it('announces a background toast politely, with the label of the Toaster', async () => {
    render(
      <Toaster label="Update">
        <Toast type="background" title="New version available" closable={false} />
      </Toaster>,
    );
    const status = await screen.findByText(/New version available/, { selector: '[role="status"]' });
    expect(status).toHaveAttribute('aria-live', 'polite');
    expect(status).toHaveTextContent('Update New version available');
  });

  it('closes by itself after the duration of the Toaster, 5 seconds by default', async () => {
    vi.useFakeTimers();
    const onOpenChange = vi.fn();
    render(
      <Toaster>
        <Toast title="Saved" onOpenChange={onOpenChange} />
      </Toaster>,
    );
    await settle();
    act(() => vi.advanceTimersByTime(4999));
    expect(toast()).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(queryToast()).not.toBeInTheDocument();
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it('honours its own duration over the one of the Toaster', async () => {
    vi.useFakeTimers();
    render(
      <Toaster duration={1000}>
        <Toast title="Short" duration={200} />
      </Toaster>,
    );
    await settle();
    act(() => vi.advanceTimersByTime(199));
    expect(toast()).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(queryToast()).not.toBeInTheDocument();
  });

  it('stays until closed with an infinite duration', async () => {
    vi.useFakeTimers();
    render(
      <Toaster duration={Infinity}>
        <Toast title="Sticky" />
      </Toaster>,
    );
    await settle();
    act(() => vi.advanceTimersByTime(60_000));
    expect(toast()).toBeInTheDocument();
  });

  it('pauses the timer while the focus is on the toasts', async () => {
    const user = setupFakeTimers();
    render(
      <Toaster duration={1000}>
        <Button>Page</Button>
        <Toast title="Saved" />
      </Toaster>,
    );
    await settle();
    act(() => vi.advanceTimersByTime(500));
    await user.keyboard('[F8]');
    expect(viewport()).toHaveFocus();
    act(() => vi.advanceTimersByTime(5000));
    expect(toast()).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Page' }));
    act(() => vi.advanceTimersByTime(499));
    expect(toast()).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(queryToast()).not.toBeInTheDocument();
  });

  it('is controlled with open and onOpenChange', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [open, setOpen] = useState(false);
      return (
        <Toaster>
          <Button onClick={() => setOpen(true)}>Save</Button>
          <Toast title="Saved" open={open} onOpenChange={setOpen} />
        </Toaster>
      );
    }
    render(<Controlled />);
    await settle();
    expect(queryToast()).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(toast()).toHaveTextContent('Saved');
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(queryToast()).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Save' }));
    expect(toast()).toBeInTheDocument();
  });

  it('stays open while the owner says so', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Toaster>
        <Toast title="Saved" open onOpenChange={onOpenChange} />
      </Toaster>,
    );
    await settle();
    await user.click(screen.getByRole('button', { name: 'Close' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(toast()).toBeInTheDocument();
  });

  it('can start closed when it keeps its own state', async () => {
    render(
      <Toaster>
        <Toast title="Saved" defaultOpen={false} />
      </Toaster>,
    );
    await settle();
    expect(queryToast()).not.toBeInTheDocument();
  });

  it('closes when swiped past the threshold in the direction of the Toaster', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Toaster swipeThreshold={40}>
        <Toast title="Saved" onOpenChange={onOpenChange} />
      </Toaster>,
    );
    await settle();
    const item = toast();
    await user.pointer([
      { keys: '[MouseLeft>]', target: item, coords: { x: 0, y: 0 } },
      { target: item, coords: { x: 10, y: 0 } },
      { target: item, coords: { x: 60, y: 0 } },
    ]);
    expect(item).toHaveAttribute('data-swipe', 'move');
    expect(item.style.getPropertyValue('--radix-toast-swipe-move-x')).toBe('60px');
    await user.pointer({ keys: '[/MouseLeft]', target: item, coords: { x: 60, y: 0 } });
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(queryToast()).not.toBeInTheDocument();
  });

  it('stays when the swipe is too short', async () => {
    const user = userEvent.setup();
    render(
      <Toaster>
        <Toast title="Saved" />
      </Toaster>,
    );
    await settle();
    const item = toast();
    await user.pointer([
      { keys: '[MouseLeft>]', target: item, coords: { x: 0, y: 0 } },
      { target: item, coords: { x: 10, y: 0 } },
      { target: item, coords: { x: 30, y: 0 } },
      { keys: '[/MouseLeft]', target: item, coords: { x: 30, y: 0 } },
    ]);
    expect(toast()).toHaveAttribute('data-swipe', 'cancel');
  });

  it('forwards ref, className and native attributes to the list item', async () => {
    const ref = createRef<HTMLLIElement>();
    render(
      <Toaster>
        <Toast ref={ref} title="Title" className="custom" id="saved" data-kind="save" />
      </Toaster>,
    );
    await settle();
    expect(ref.current).toBe(toast());
    expect(toast()).toHaveClass('custom', 'root');
    expect(toast()).toHaveAttribute('id', 'saved');
    expect(toast()).toHaveAttribute('data-kind', 'save');
  });

  it('has no accessibility violations', async () => {
    const { baseElement } = render(
      <Toaster duration={Infinity}>
        <Button>Page</Button>
        {toastTones.map((tone) => (
          <Toast
            key={tone}
            tone={tone}
            title={`A ${tone} toast`}
            secondaryText="• now"
            description="Something you might like to know."
            supportText="Stays until closed."
            icon={<IconInfo />}
            actions={
              <ToastAction altText="Open the details page">
                <Button variant="secondary" size="sm">
                  Details
                </Button>
              </ToastAction>
            }
          />
        ))}
      </Toaster>,
    );
    await settle();
    expect(within(viewport()).getAllByRole('listitem')).toHaveLength(toastTones.length);
    await expectNoA11yViolations(baseElement);
  });
});

describe('Toaster', () => {
  it('renders an empty, labelled region in the body and its children in place', async () => {
    const { container } = render(
      <Toaster>
        <Button>Page</Button>
      </Toaster>,
    );
    await settle();
    expect(container).toContainElement(screen.getByRole('button', { name: 'Page' }));
    expect(container).not.toContainElement(region());
    expect(region().parentElement).toBe(document.body);
    expect(viewport()).toHaveClass('viewport', 'bottomRight');
    expect(viewport()).toBeEmptyDOMElement();
  });

  it.each(toasterPositions)('stacks the toasts at %s', async (position) => {
    render(<Toaster position={position} />);
    await settle();
    const expected = position.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
    expect(viewport()).toHaveClass(expected);
  });

  it.each([
    ['top-left', 'left'],
    ['top-center', 'up'],
    ['top-right', 'right'],
    ['bottom-left', 'left'],
    ['bottom-center', 'down'],
    ['bottom-right', 'right'],
  ] as const)('swipes away from %s towards %s by default', async (position, direction) => {
    render(
      <Toaster position={position}>
        <Toast title="Title" />
      </Toaster>,
    );
    await settle();
    expect(toast()).toHaveAttribute('data-swipe-direction', direction);
  });

  it('lets swipeDirection override the one of the position', async () => {
    render(
      <Toaster position="bottom-right" swipeDirection="down">
        <Toast title="Title" />
      </Toaster>,
    );
    await settle();
    expect(toast()).toHaveAttribute('data-swipe-direction', 'down');
  });

  it('takes its own hotkey and label for the region', async () => {
    const user = userEvent.setup();
    render(<Toaster hotkey={['altKey', 'KeyT']} viewportLabel="Messages ({hotkey})" />);
    await settle();
    const list = within(screen.getByRole('region', { name: 'Messages (alt+T)' })).getByRole('list');
    await user.keyboard('[F8]');
    expect(list).not.toHaveFocus();
    await user.keyboard('{Alt>}t{/Alt}');
    expect(list).toHaveFocus();
  });

  it('forwards ref, className and native attributes to the list', async () => {
    const ref = createRef<HTMLOListElement>();
    render(<Toaster ref={ref} className="custom" data-kind="app" />);
    await settle();
    expect(ref.current).toBe(viewport());
    expect(viewport()).toHaveClass('custom', 'viewport');
    expect(viewport()).toHaveAttribute('data-kind', 'app');
  });

  it('renders into a container when given one', async () => {
    const host = document.createElement('div');
    document.body.append(host);
    render(<Toaster container={host} />);
    await settle();
    expect(region().parentElement).toBe(host);
    host.remove();
  });

  it('carries the theme of a nested ThemeProvider into the portal', async () => {
    render(
      <ThemeProvider theme="dark" radius="round">
        <Toaster />
      </ThemeProvider>,
    );
    await settle();
    expect(viewport()).toHaveAttribute('data-az-theme', 'dark');
    expect(viewport()).toHaveAttribute('data-az-radius', 'round');
  });

  it('inherits the theme of the document when there is no ThemeProvider', async () => {
    render(<Toaster />);
    await settle();
    expect(viewport()).not.toHaveAttribute('data-az-theme');
  });
});

describe('useToast', () => {
  it('refuses to work outside a Toaster', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Harness options={{ title: 'Lost' }} />)).toThrow(
      'useToast must be used inside a <Toaster>.',
    );
  });

  it('shows a toast with the given options and removes it when it closes', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Toaster>
        <Harness
          options={{ title: 'Saved', description: 'All changes are stored.', tone: 'success', onOpenChange }}
        />
      </Toaster>,
    );
    await settle();
    expect(queryToast()).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Show' }));
    expect(toast()).toHaveClass('toned', 'success');
    expect(toast()).toHaveTextContent('Saved All changes are stored.');
    await user.click(within(toast()).getByRole('button', { name: 'Close' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(queryToast()).not.toBeInTheDocument();
  });

  it('stacks toasts in the order they were shown and dismisses them all', async () => {
    const user = userEvent.setup();
    let api: ToasterApi | undefined;
    render(
      <Toaster>
        <Harness options={{ title: 'Saved' }} api={(value) => (api = value)} />
      </Toaster>,
    );
    await settle();
    await user.click(screen.getByRole('button', { name: 'Show' }));
    act(() => void api?.toast({ title: 'Second' }));
    const items = within(viewport()).getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Saved');
    expect(items[1]).toHaveTextContent('Second');
    await user.click(screen.getByRole('button', { name: 'Dismiss all' }));
    expect(within(viewport()).queryAllByRole('listitem')).toHaveLength(0);
  });

  it('returns an id that dismisses that toast only', async () => {
    let api: ToasterApi | undefined;
    render(
      <Toaster>
        <Harness options={{ title: 'Saved' }} api={(value) => (api = value)} />
      </Toaster>,
    );
    await settle();
    let first = '';
    let second = '';
    act(() => {
      first = api!.toast({ title: 'First' });
      second = api!.toast({ title: 'Second' });
    });
    expect(first).not.toBe(second);
    act(() => api!.dismiss(first));
    expect(toast()).toHaveTextContent('Second');
  });

  it('updates the toast in place when shown again with the same id', async () => {
    let api: ToasterApi | undefined;
    render(
      <Toaster>
        <Harness options={{ title: 'Saved' }} api={(value) => (api = value)} />
      </Toaster>,
    );
    await settle();
    act(() => void api!.toast({ id: 'upload', title: 'Uploading…' }));
    const item = toast();
    act(() => expect(api!.toast({ id: 'upload', title: 'Upload complete', tone: 'success' })).toBe('upload'));
    expect(toast()).toBe(item);
    expect(toast()).toHaveTextContent('Upload complete');
    expect(toast()).toHaveClass('success');
    expect(toast()).not.toHaveAttribute('id');
  });

  it('closes its toasts by themselves after the duration', async () => {
    vi.useFakeTimers();
    let api: ToasterApi | undefined;
    render(
      <Toaster duration={1000}>
        <Harness options={{ title: 'Saved' }} api={(value) => (api = value)} />
      </Toaster>,
    );
    await settle();
    act(() => void api!.toast({ title: 'Saved' }));
    expect(toast()).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(999));
    expect(toast()).toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(queryToast()).not.toBeInTheDocument();
  });
});

describe('ToastCard', () => {
  it('draws the toast in the flow of the page, outside a Toaster, and announces nothing', () => {
    const { container } = render(
      <ToastCard
        data-testid="card"
        tone="success"
        icon={<IconInfo />}
        title="General information"
        secondaryText="• now"
        description="Saved to your library"
        supportText="This toast will close in 5 seconds"
      />,
    );
    const card = screen.getByTestId('card');
    expect(card.tagName).toBe('DIV');
    expect(card).toHaveClass('root', 'toned', 'success');
    expect(card).toHaveTextContent('General information • now Saved to your library');
    expect(card).toHaveTextContent('This toast will close in 5 seconds');
    // No live region, no viewport: only the card is rendered.
    expect(container.querySelector('[role="status"], [aria-live], ol')).toBeNull();
    expect(document.body.querySelector('[role="status"], [role="region"]')).toBeNull();
  });

  it('reports the close button and leaves the card in place', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ToastCard data-testid="card" title="Saved" onClose={onClose} />);
    const close = screen.getByRole('button', { name: 'Close' });
    expect(close).toHaveAccessibleDescription('Saved');
    await user.click(close);
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('card')).toBeInTheDocument();
  });

  it('hides the close button, names it, takes actions, ref and className', () => {
    const ref = createRef<HTMLDivElement>();
    const { rerender } = render(
      <ToastCard
        ref={ref}
        className="mine"
        title="Saved"
        closable={false}
        actions={<Button size="sm">Undo</Button>}
      />,
    );
    expect(ref.current).toHaveClass('root', 'mine');
    expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Undo' })).toBeInTheDocument();
    rerender(<ToastCard title="Saved" closeLabel="Dismiss" />);
    expect(screen.getByRole('button', { name: 'Dismiss' })).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(
      <ToastCard
        icon={<IconInfo />}
        title="General information"
        supportText="This toast will close in 5 seconds"
      />,
    );
    await expectNoA11yViolations(container);
  });
});
