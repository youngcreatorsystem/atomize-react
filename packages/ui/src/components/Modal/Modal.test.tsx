import { createRef, useState } from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { IconPlus } from '../../icons';
import { expectNoA11yViolations } from '../../test/a11y';
import { ThemeProvider } from '../../theme/ThemeProvider';
import { Button } from '../Button';
import { Link } from '../Link';
import {
  Modal,
  ModalActions,
  ModalBody,
  ModalClose,
  ModalContent,
  ModalDescription,
  ModalHeader,
  ModalTitle,
  ModalTrigger,
  modalActionsVariants,
  modalHeaderSpacings,
  modalLayouts,
  modalSizes,
  modalTitleSizes,
  type ModalContentProps,
  type ModalProps,
} from './Modal';

/**
 * jsdom has no ResizeObserver and no layout. The scrollbar of the body needs
 * the first to mount; this stand-in reports once, on observe, like the real one.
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

/** Makes every element look 100px tall with 400px of content: the body overflows. */
function mockOverflow() {
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(100);
  vi.spyOn(Element.prototype, 'clientHeight', 'get').mockReturnValue(100);
  vi.spyOn(Element.prototype, 'scrollHeight', 'get').mockReturnValue(400);
}

const viewportOf = (dialog: HTMLElement) =>
  dialog.querySelector<HTMLElement>('[data-radix-scroll-area-viewport]') as HTMLElement;
/** The scrim is the element Radix renders right before the dialog. */
const overlayOf = (dialog: HTMLElement) => dialog.previousElementSibling as HTMLElement;

/** A complete modal: trigger, header with title and description, body, two actions. */
function Fixture({ content, ...props }: ModalProps & { content?: Partial<ModalContentProps> }) {
  return (
    <Modal {...props}>
      <Modal.Trigger asChild>
        <Button>Delete project</Button>
      </Modal.Trigger>
      <Modal.Content {...content}>
        <Modal.Header>
          <Modal.Title>Delete the project?</Modal.Title>
          <Modal.Description>This cannot be undone.</Modal.Description>
        </Modal.Header>
        <Modal.Body>Every file of the project is removed.</Modal.Body>
        <Modal.Actions>
          <Modal.Close asChild>
            <Button variant="secondary">Cancel</Button>
          </Modal.Close>
          <Button>Delete</Button>
        </Modal.Actions>
      </Modal.Content>
    </Modal>
  );
}

describe('Modal', () => {
  describe('opening and closing', () => {
    it('is closed by default, with a trigger that announces a dialog', () => {
      render(<Fixture />);
      const trigger = screen.getByRole('button', { name: 'Delete project' });
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
    });

    it('opens when the trigger is clicked', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      const trigger = screen.getByRole('button', { name: 'Delete project' });
      await user.click(trigger);
      const dialog = screen.getByRole('dialog', { name: 'Delete the project?' });
      expect(dialog).toBeInTheDocument();
      expect(trigger).toHaveAttribute('aria-expanded', 'true');
      expect(trigger).toHaveAttribute('aria-controls', dialog.id);
    });

    it.each(['{Enter}', ' '])('opens from the keyboard with "%s"', async (key) => {
      const user = userEvent.setup();
      render(<Fixture />);
      await user.tab();
      expect(screen.getByRole('button', { name: 'Delete project' })).toHaveFocus();
      await user.keyboard(key);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('starts open with defaultOpen', () => {
      render(<Fixture defaultOpen />);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('follows the open prop when controlled', () => {
      const { rerender } = render(<Fixture open={false} />);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      rerender(<Fixture open />);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      rerender(<Fixture open={false} />);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('asks to close without closing itself when controlled', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Fixture open onOpenChange={onOpenChange} />);
      await user.keyboard('{Escape}');
      expect(onOpenChange).toHaveBeenCalledWith(false);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('works controlled by state', async () => {
      const user = userEvent.setup();
      function Controlled() {
        const [open, setOpen] = useState(false);
        return (
          <>
            <Button onClick={() => setOpen(true)}>Open from outside</Button>
            <Fixture open={open} onOpenChange={setOpen} />
          </>
        );
      }
      render(<Controlled />);
      await user.click(screen.getByRole('button', { name: 'Open from outside' }));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      await user.click(screen.getByRole('button', { name: 'Close' }));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('closes on Escape', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Fixture onOpenChange={onOpenChange} />);
      await user.click(screen.getByRole('button', { name: 'Delete project' }));
      expect(onOpenChange).toHaveBeenLastCalledWith(true);
      await user.keyboard('{Escape}');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(onOpenChange).toHaveBeenLastCalledWith(false);
      expect(onOpenChange).toHaveBeenCalledTimes(2);
    });

    it('closes with the close button of the header', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Fixture defaultOpen onOpenChange={onOpenChange} />);
      await user.click(screen.getByRole('button', { name: 'Close' }));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('closes with the close button from the keyboard', async () => {
      const user = userEvent.setup();
      render(<Fixture defaultOpen />);
      expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
      await user.keyboard('{Enter}');
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('closes with a Modal.Close around an action', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Fixture defaultOpen onOpenChange={onOpenChange} />);
      await user.click(screen.getByRole('button', { name: 'Cancel' }));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('closes on a press outside, on the overlay', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Fixture defaultOpen onOpenChange={onOpenChange} />);
      await user.click(overlayOf(screen.getByRole('dialog')));
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(onOpenChange).toHaveBeenCalledWith(false);
    });

    it('stays open on a press inside', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(<Fixture defaultOpen onOpenChange={onOpenChange} />);
      await user.click(screen.getByText('Every file of the project is removed.'));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
      expect(onOpenChange).not.toHaveBeenCalled();
    });

    it('lets the content veto a dismissal', async () => {
      const user = userEvent.setup();
      render(
        <Fixture
          defaultOpen
          content={{
            onEscapeKeyDown: (event) => event.preventDefault(),
            onPointerDownOutside: (event) => event.preventDefault(),
          }}
        />,
      );
      await user.keyboard('{Escape}');
      await user.click(overlayOf(screen.getByRole('dialog')));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  describe('focus', () => {
    it('moves focus inside on open and back to the trigger on close', async () => {
      const user = userEvent.setup();
      render(<Fixture />);
      const trigger = screen.getByRole('button', { name: 'Delete project' });
      await user.click(trigger);
      const dialog = screen.getByRole('dialog');
      expect(dialog).toContainElement(document.activeElement as HTMLElement);
      expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus();
      await user.keyboard('{Escape}');
      expect(trigger).toHaveFocus();
    });

    it('keeps Tab and Shift+Tab inside the modal', async () => {
      const user = userEvent.setup();
      render(<Fixture defaultOpen />);
      const close = screen.getByRole('button', { name: 'Close' });
      const cancel = screen.getByRole('button', { name: 'Cancel' });
      const confirm = screen.getByRole('button', { name: 'Delete' });
      expect(close).toHaveFocus();
      await user.tab();
      expect(cancel).toHaveFocus();
      await user.tab();
      expect(confirm).toHaveFocus();
      await user.tab();
      expect(close).toHaveFocus();
      await user.tab({ shift: true });
      expect(confirm).toHaveFocus();
    });

    it('lets the content choose what is focused first', () => {
      const ref = createRef<HTMLButtonElement>();
      render(
        <Modal defaultOpen>
          <Modal.Content
            onOpenAutoFocus={(event) => {
              event.preventDefault();
              ref.current?.focus();
            }}
          >
            <Modal.Header>
              <Modal.Title>Rename</Modal.Title>
            </Modal.Header>
            <Modal.Actions>
              <Button ref={ref}>Save</Button>
            </Modal.Actions>
          </Modal.Content>
        </Modal>,
      );
      expect(screen.getByRole('button', { name: 'Save' })).toHaveFocus();
    });

    it('makes the rest of the page inert and locks its scroll while open', async () => {
      const user = userEvent.setup();
      render(
        <>
          <main data-testid="page">Page</main>
          <Fixture />
        </>,
      );
      await user.click(screen.getByRole('button', { name: 'Delete project' }));
      expect(screen.getByTestId('page').closest('[aria-hidden="true"]')).not.toBeNull();
      expect(document.body).toHaveAttribute('data-scroll-locked');
      await user.keyboard('{Escape}');
      expect(screen.getByTestId('page').closest('[aria-hidden="true"]')).toBeNull();
      expect(document.body).not.toHaveAttribute('data-scroll-locked');
    });
  });

  describe('title and description', () => {
    it('names the dialog with the title and describes it with the description', () => {
      render(<Fixture defaultOpen />);
      const dialog = screen.getByRole('dialog');
      const title = screen.getByRole('heading', { level: 2, name: 'Delete the project?' });
      const description = screen.getByText('This cannot be undone.');
      expect(dialog).toHaveAttribute('aria-labelledby', title.id);
      expect(dialog).toHaveAttribute('aria-describedby', description.id);
      expect(dialog).toHaveAccessibleName('Delete the project?');
      expect(dialog).toHaveAccessibleDescription('This cannot be undone.');
      expect(description.tagName).toBe('P');
    });

    it('leaves the dialog without description when there is none', () => {
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Header>
              <Modal.Title>Saved</Modal.Title>
            </Modal.Header>
          </Modal.Content>
        </Modal>,
      );
      const dialog = screen.getByRole('dialog', { name: 'Saved' });
      expect(dialog).not.toHaveAttribute('aria-describedby');
    });

    it('still names the dialog with a visually hidden title, outside a header', () => {
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title visuallyHidden>Deposit address</Modal.Title>
            <Modal.Description visuallyHidden>Scan the code to deposit.</Modal.Description>
            <Modal.Body>QR code</Modal.Body>
          </Modal.Content>
        </Modal>,
      );
      const dialog = screen.getByRole('dialog', { name: 'Deposit address' });
      expect(dialog).toHaveAccessibleDescription('Scan the code to deposit.');
      expect(screen.getByRole('heading', { name: 'Deposit address' })).toHaveClass('visuallyHidden');
      expect(screen.getByText('Scan the code to deposit.')).toHaveClass('visuallyHidden');
    });

    it('accepts an id for the title', () => {
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title id="rename-title">Rename</Modal.Title>
          </Modal.Content>
        </Modal>,
      );
      expect(screen.getByRole('heading', { name: 'Rename' })).toHaveAttribute('id', 'rename-title');
      expect(screen.getByRole('dialog')).toHaveAttribute('aria-labelledby', 'rename-title');
    });

    it.each(modalTitleSizes)('renders the %s title', (size) => {
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title size={size}>Heading</Modal.Title>
          </Modal.Content>
        </Modal>,
      );
      const expected = `title${size.charAt(0).toUpperCase()}${size.slice(1)}`;
      expect(screen.getByRole('heading', { name: 'Heading' })).toHaveClass('title', expected);
    });

    it('defaults to the md title and shows its icon', () => {
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title icon={<IconPlus data-testid="icon" />}>Heading</Modal.Title>
          </Modal.Content>
        </Modal>,
      );
      const title = screen.getByRole('heading', { name: 'Heading' });
      expect(title).toHaveClass('titleMd', 'titleWithIcon');
      expect(title).toContainElement(screen.getByTestId('icon'));
      expect(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true');
    });

    it('ignores the icon on the titles Figma draws without one', () => {
      // Reachable only from untyped callers (plain JS, spread of unknown props).
      const props = { size: 'lg', icon: <IconPlus data-testid="icon" /> } as unknown as { size: 'lg' };
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title {...props}>Heading</Modal.Title>
          </Modal.Content>
        </Modal>,
      );
      expect(screen.queryByTestId('icon')).not.toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Heading' })).not.toHaveClass('titleWithIcon');
    });

    it('renders a link after the description', () => {
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title>Heading</Modal.Title>
            <Modal.Description link={<Link href="/terms">Read the terms</Link>}>
              A short description.
            </Modal.Description>
          </Modal.Content>
        </Modal>,
      );
      const link = screen.getByRole('link', { name: 'Read the terms' });
      expect(screen.getByText('A short description.')).toContainElement(link);
      expect(link.parentElement).toHaveClass('link', 'linkAfterText');
    });

    it('forwards ref, className and attributes of title and description', () => {
      const titleRef = createRef<HTMLHeadingElement>();
      const descriptionRef = createRef<HTMLParagraphElement>();
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title ref={titleRef} className="custom-title" data-testid="title">
              Heading
            </Modal.Title>
            <Modal.Description ref={descriptionRef} className="custom-description" data-testid="description">
              Text
            </Modal.Description>
          </Modal.Content>
        </Modal>,
      );
      expect(titleRef.current).toBe(screen.getByTestId('title'));
      expect(titleRef.current).toHaveClass('title', 'custom-title');
      expect(descriptionRef.current).toBe(screen.getByTestId('description'));
      expect(descriptionRef.current).toHaveClass('description', 'custom-description');
    });
  });

  describe('Modal.Content', () => {
    it('applies defaults: compact, auto', () => {
      render(<Fixture defaultOpen />);
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveClass('content', 'compact', 'auto');
      expect(dialog).toHaveAttribute('data-size', 'compact');
      expect(dialog).toHaveAttribute('data-layout', 'auto');
      expect(dialog).toHaveAttribute('data-state', 'open');
    });

    it.each(modalSizes)('renders the %s size', (size) => {
      render(<Fixture defaultOpen content={{ size }} />);
      expect(screen.getByRole('dialog')).toHaveClass(size);
      expect(screen.getByRole('dialog')).toHaveAttribute('data-size', size);
    });

    it.each(modalLayouts)('renders the %s layout', (layout) => {
      render(<Fixture defaultOpen content={{ layout }} />);
      expect(screen.getByRole('dialog')).toHaveClass(layout);
      expect(screen.getByRole('dialog')).toHaveAttribute('data-layout', layout);
    });

    it('renders in a portal on the body, after the overlay', () => {
      const { container } = render(<Fixture defaultOpen />);
      const dialog = screen.getByRole('dialog');
      expect(container).not.toContainElement(dialog);
      expect(dialog.parentElement).toBe(document.body);
      const overlay = overlayOf(dialog);
      expect(overlay).toHaveClass('root', 'overlay');
      expect(overlay).toHaveAttribute('data-state', 'open');
    });

    it('renders into the given container', () => {
      const host = document.createElement('div');
      document.body.append(host);
      render(<Fixture defaultOpen content={{ container: host }} />);
      expect(host).toContainElement(screen.getByRole('dialog'));
      host.remove();
    });

    it('forwards ref, className and attributes', () => {
      const ref = createRef<HTMLDivElement>();
      render(<Fixture defaultOpen content={{ ref, className: 'custom', id: 'delete-modal' } as never} />);
      const dialog = screen.getByRole('dialog');
      expect(ref.current).toBe(dialog);
      expect(dialog).toHaveClass('content', 'custom');
      expect(dialog).toHaveAttribute('id', 'delete-modal');
      // The page behind the modal, trigger included, is hidden from assistive technology.
      expect(screen.getByRole('button', { name: 'Delete project', hidden: true })).toHaveAttribute(
        'aria-controls',
        'delete-modal',
      );
    });

    it('carries the theme of its provider into the portal', () => {
      render(
        <ThemeProvider theme="dark" radius="round">
          <Fixture defaultOpen />
        </ThemeProvider>,
      );
      const dialog = screen.getByRole('dialog');
      expect(dialog).toHaveAttribute('data-az-theme', 'dark');
      expect(dialog).toHaveAttribute('data-az-radius', 'round');
      expect(overlayOf(dialog)).toHaveAttribute('data-az-theme', 'dark');
    });

    it('adds no theme attributes outside a provider', () => {
      render(<Fixture defaultOpen />);
      expect(screen.getByRole('dialog')).not.toHaveAttribute('data-az-theme');
    });
  });

  describe('Modal.Trigger and Modal.Close', () => {
    it('render a native button by default and forward ref and attributes', async () => {
      const user = userEvent.setup();
      const triggerRef = createRef<HTMLButtonElement>();
      const closeRef = createRef<HTMLButtonElement>();
      render(
        <Modal>
          <Modal.Trigger ref={triggerRef} className="custom-trigger">
            Open
          </Modal.Trigger>
          <Modal.Content>
            <Modal.Title>Heading</Modal.Title>
            <Modal.Close ref={closeRef} className="custom-close">
              Done
            </Modal.Close>
          </Modal.Content>
        </Modal>,
      );
      const trigger = screen.getByRole('button', { name: 'Open' });
      expect(triggerRef.current).toBe(trigger);
      expect(trigger).toHaveAttribute('type', 'button');
      expect(trigger).toHaveClass('custom-trigger');
      await user.click(trigger);
      const close = screen.getByRole('button', { name: 'Done' });
      expect(closeRef.current).toBe(close);
      expect(close).toHaveClass('custom-close');
      await user.click(close);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('does not open from a disabled trigger', async () => {
      const user = userEvent.setup();
      const onOpenChange = vi.fn();
      render(
        <Modal onOpenChange={onOpenChange}>
          <Modal.Trigger asChild>
            <Button disabled>Open</Button>
          </Modal.Trigger>
          <Modal.Content>
            <Modal.Title>Heading</Modal.Title>
          </Modal.Content>
        </Modal>,
      );
      await user.click(screen.getByRole('button', { name: 'Open' }));
      expect(onOpenChange).not.toHaveBeenCalled();
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  describe('Modal.Header', () => {
    const renderHeader = (header: React.ReactNode, content?: Partial<ModalContentProps>) =>
      render(
        <Modal defaultOpen>
          <Modal.Content {...content}>{header}</Modal.Content>
        </Modal>,
      );

    it.each(modalSizes)('takes its spacing from the %s modal', (size) => {
      renderHeader(
        <Modal.Header data-testid="header">
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
        { size },
      );
      expect(screen.getByTestId('header')).toHaveAttribute('data-spacing', size);
    });

    it.each(modalHeaderSpacings)('renders the %s spacing', (spacing) => {
      renderHeader(
        <Modal.Header data-testid="header" spacing={spacing}>
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
        { size: spacing === 'compact' ? 'large' : 'compact' },
      );
      const header = screen.getByTestId('header');
      expect(header).toHaveAttribute('data-spacing', spacing);
      expect(header).toHaveClass('header', spacing === 'compact' ? 'spacingCompact' : 'spacingLarge');
    });

    it('shows the close button by default and can leave it out', () => {
      const { unmount } = renderHeader(
        <Modal.Header>
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
      );
      const close = screen.getByRole('button', { name: 'Close' });
      expect(close).toHaveClass('secondary', 'sm', 'iconOnly');
      unmount();
      renderHeader(
        <Modal.Header closeButton={false}>
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
      );
      expect(screen.queryByRole('button', { name: 'Close' })).not.toBeInTheDocument();
    });

    it('names the close button with closeLabel', () => {
      renderHeader(
        <Modal.Header closeLabel="Chiudi">
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
      );
      expect(screen.getByRole('button', { name: 'Chiudi' })).toBeInTheDocument();
    });

    it('shows a back button when onBack is given, without closing the modal', async () => {
      const user = userEvent.setup();
      const onBack = vi.fn();
      renderHeader(
        <Modal.Header onBack={onBack}>
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
      );
      const back = screen.getByRole('button', { name: 'Back' });
      expect(back).toHaveClass('secondary', 'sm');
      // First in the tab order, so it takes focus on open.
      expect(back).toHaveFocus();
      await user.click(back);
      await user.keyboard('{Enter}');
      expect(onBack).toHaveBeenCalledTimes(2);
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });

    it('has no back button without onBack', () => {
      renderHeader(
        <Modal.Header>
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
      );
      expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument();
    });

    it('sizes the back button and the icon with the spacing', () => {
      renderHeader(
        <Modal.Header onBack={() => {}} backLabel="Previous" icon={<IconPlus data-testid="icon" />}>
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
        { size: 'large' },
      );
      expect(screen.getByRole('button', { name: 'Previous' })).toHaveClass('md');
      expect(screen.getByTestId('icon').parentElement).toHaveClass('primaryLight', 'xl');
    });

    it('renders the icon in a primary-light feature icon, md when compact', () => {
      renderHeader(
        <Modal.Header icon={<IconPlus data-testid="icon" />}>
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
      );
      expect(screen.getByTestId('icon').parentElement).toHaveClass('primaryLight', 'md');
      expect(screen.getByTestId('icon')).toHaveAttribute('aria-hidden', 'true');
    });

    it('carries the dragger of the mobile sheet, hidden from assistive technology', () => {
      renderHeader(
        <Modal.Header data-testid="header">
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
        { layout: 'mobile' },
      );
      const dragger = screen.getByTestId('header').querySelector('.dragger');
      expect(dragger).toBeInTheDocument();
      expect(dragger).toHaveAttribute('aria-hidden', 'true');
    });

    it('forwards ref, className and attributes', () => {
      const ref = createRef<HTMLDivElement>();
      renderHeader(
        <Modal.Header ref={ref} className="custom" data-testid="header">
          <Modal.Title>Heading</Modal.Title>
        </Modal.Header>,
      );
      expect(ref.current).toBe(screen.getByTestId('header'));
      expect(ref.current).toHaveClass('header', 'custom');
      expect(ref.current?.tagName).toBe('DIV');
    });
  });

  describe('Modal.Body', () => {
    it('renders its content inside the scrolling area of the modal', () => {
      render(<Fixture defaultOpen />);
      const dialog = screen.getByRole('dialog');
      const viewport = viewportOf(dialog);
      expect(viewport).toContainElement(screen.getByText('Every file of the project is removed.'));
      expect(viewport).toHaveStyle({ overflowY: 'scroll', overflowX: 'hidden' });
    });

    it('is not a tab stop while its content fits', () => {
      render(<Fixture defaultOpen />);
      const viewport = viewportOf(screen.getByRole('dialog'));
      expect(viewport).not.toHaveAttribute('tabindex');
      expect(viewport).not.toHaveAttribute('role');
    });

    it('scrolls a long body inside the modal, not the page', async () => {
      mockOverflow();
      const user = userEvent.setup();
      render(<Fixture defaultOpen />);
      const dialog = screen.getByRole('dialog');
      const viewport = viewportOf(dialog);
      // The page behind cannot scroll; the body of the modal is the scroll container…
      expect(document.body).toHaveAttribute('data-scroll-locked');
      expect(viewport).toHaveStyle({ overflowY: 'scroll' });
      expect(dialog).toContainElement(viewport);
      // …with the Atomize scrollbar…
      await waitFor(() =>
        expect(viewport.parentElement?.querySelector('[data-orientation="vertical"]')).toBeInTheDocument(),
      );
      // …and reachable with the keyboard, named by the title.
      const region = within(dialog).getByRole('region', { name: 'Delete the project?' });
      expect(region).toBe(viewport);
      expect(viewport).toHaveAttribute('tabindex', '0');
      await user.tab();
      expect(viewport).toHaveFocus();
      // Header and actions are outside the scrolling area: they stay in place.
      expect(viewport).not.toContainElement(screen.getByRole('heading', { name: 'Delete the project?' }));
      expect(viewport).not.toContainElement(screen.getByRole('button', { name: 'Delete' }));
    });

    it('keeps a name given by the caller', () => {
      mockOverflow();
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title>Terms</Modal.Title>
            <Modal.Body aria-label="Terms of service">Long text</Modal.Body>
          </Modal.Content>
        </Modal>,
      );
      const region = screen.getByRole('region', { name: 'Terms of service' });
      expect(region).not.toHaveAttribute('aria-labelledby');
    });

    it('forwards ref, viewportRef, className and attributes', () => {
      const ref = createRef<HTMLDivElement>();
      const viewportRef = createRef<HTMLDivElement>();
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title>Heading</Modal.Title>
            <Modal.Body ref={ref} viewportRef={viewportRef} className="custom" data-testid="body">
              Content
            </Modal.Body>
          </Modal.Content>
        </Modal>,
      );
      const body = screen.getByTestId('body');
      expect(ref.current).toBe(body);
      expect(body).toHaveClass('body', 'custom');
      expect(viewportRef.current).toBe(viewportOf(screen.getByRole('dialog')));
    });
  });

  describe('Modal.Actions', () => {
    const renderActions = (actions: React.ReactNode) =>
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title>Heading</Modal.Title>
            {actions}
          </Modal.Content>
        </Modal>,
      );

    it('defaults to vertical-ctas', () => {
      renderActions(
        <Modal.Actions data-testid="actions">
          <Button>Accept</Button>
        </Modal.Actions>,
      );
      const actions = screen.getByTestId('actions');
      expect(actions).toHaveClass('actions', 'verticalCtas');
      expect(actions).toHaveAttribute('data-variant', 'vertical-ctas');
    });

    it.each(modalActionsVariants)('renders the %s variant', (variant) => {
      renderActions(
        <Modal.Actions data-testid="actions" variant={variant}>
          <Button variant="secondary">Learn more</Button>
          <Button>Accept</Button>
        </Modal.Actions>,
      );
      const actions = screen.getByTestId('actions');
      const expected = variant.replace(/-(\w)/g, (_, c: string) => c.toUpperCase());
      expect(actions).toHaveClass(expected);
      expect(actions).toHaveAttribute('data-variant', variant);
      const buttons = within(actions).getAllByRole('button');
      expect(buttons.map((button) => button.textContent)).toEqual(['Learn more', 'Accept']);
    });

    it('renders the note and its link under the buttons', () => {
      renderActions(
        <Modal.Actions
          data-testid="actions"
          description="By accepting you agree to the terms."
          link={<Link href="/terms">Read them</Link>}
        >
          <Button>Accept</Button>
        </Modal.Actions>,
      );
      const note = screen.getByText('By accepting you agree to the terms.');
      expect(note.tagName).toBe('P');
      expect(note).toContainElement(screen.getByRole('link', { name: 'Read them' }));
      expect(screen.getByRole('button', { name: 'Accept' }).compareDocumentPosition(note)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      );
    });

    it('renders the left group of cta-group before the buttons', () => {
      renderActions(
        <Modal.Actions
          data-testid="actions"
          variant="cta-group"
          left={<Button variant="tertiary">Try again</Button>}
        >
          <Button variant="secondary">Learn more</Button>
          <Button variant="primary-light">Accept</Button>
        </Modal.Actions>,
      );
      const buttons = within(screen.getByTestId('actions')).getAllByRole('button');
      expect(buttons.map((button) => button.textContent)).toEqual(['Try again', 'Learn more', 'Accept']);
      expect(buttons[0]?.parentElement).toHaveClass('left');
    });

    it('ignores the slots a variant does not draw', () => {
      // Reachable only from untyped callers (plain JS, spread of unknown props).
      const group = { variant: 'cta-group', description: 'A note' } as unknown as { variant: 'cta-group' };
      const ctas = { left: <Button>Left</Button> } as unknown as { variant?: 'vertical-ctas' };
      renderActions(
        <>
          <Modal.Actions {...group}>
            <Button>Accept</Button>
          </Modal.Actions>
          <Modal.Actions {...ctas}>
            <Button>Confirm</Button>
          </Modal.Actions>
        </>,
      );
      expect(screen.queryByText('A note')).not.toBeInTheDocument();
      expect(screen.queryByRole('button', { name: 'Left' })).not.toBeInTheDocument();
    });

    it('forwards ref, className and attributes', () => {
      const ref = createRef<HTMLDivElement>();
      renderActions(
        <Modal.Actions ref={ref} className="custom" data-testid="actions">
          <Button>Accept</Button>
        </Modal.Actions>,
      );
      expect(ref.current).toBe(screen.getByTestId('actions'));
      expect(ref.current).toHaveClass('actions', 'custom');
    });
  });

  describe('compound parts', () => {
    it('exposes every part as a static member and as a named export', () => {
      expect(Modal.Trigger).toBe(ModalTrigger);
      expect(Modal.Content).toBe(ModalContent);
      expect(Modal.Header).toBe(ModalHeader);
      expect(Modal.Title).toBe(ModalTitle);
      expect(Modal.Description).toBe(ModalDescription);
      expect(Modal.Body).toBe(ModalBody);
      expect(Modal.Actions).toBe(ModalActions);
      expect(Modal.Close).toBe(ModalClose);
    });
  });

  describe('accessibility', () => {
    it('has no violations when closed', async () => {
      const { container } = render(<Fixture />);
      await expectNoA11yViolations(container);
    });

    it('has no violations when open', async () => {
      render(<Fixture defaultOpen />);
      await expectNoA11yViolations(document.body);
    });

    it('has no violations with every part filled in, on a long body', async () => {
      mockOverflow();
      render(
        <Modal defaultOpen>
          <Modal.Content size="large" layout="mobile">
            <Modal.Header icon={<IconPlus />} onBack={() => {}}>
              <Modal.Title icon={<IconPlus />}>Invite people</Modal.Title>
              <Modal.Description link={<Link href="/roles">About roles</Link>}>
                They get access to the whole project.
              </Modal.Description>
            </Modal.Header>
            <Modal.Body>
              <p>Long content</p>
            </Modal.Body>
            <Modal.Actions
              variant="horizontal-ctas"
              description="You can remove them later."
              link={<Link href="/members">Members</Link>}
            >
              <Button>Send invites</Button>
              <Modal.Close asChild>
                <Button variant="secondary">Cancel</Button>
              </Modal.Close>
            </Modal.Actions>
          </Modal.Content>
        </Modal>,
      );
      await expectNoA11yViolations(document.body);
    });

    it('has no violations with a visually hidden title and a cta-group', async () => {
      render(
        <Modal defaultOpen>
          <Modal.Content>
            <Modal.Title visuallyHidden>Connection lost</Modal.Title>
            <Modal.Body>We could not reach the server.</Modal.Body>
            <Modal.Actions variant="cta-group" left={<Link href="/status">Status page</Link>}>
              <Modal.Close asChild>
                <Button variant="secondary">Dismiss</Button>
              </Modal.Close>
              <Button variant="primary-light">Try again</Button>
            </Modal.Actions>
          </Modal.Content>
        </Modal>,
      );
      await expectNoA11yViolations(document.body);
    });
  });
});
