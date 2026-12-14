import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type HTMLAttributes,
  type MouseEventHandler,
  type ReactNode,
  type Ref,
} from 'react';
import { Dialog } from 'radix-ui';
import clsx from 'clsx';
import { IconChevronLeft, IconCross } from '../../icons';
import { usePortalTheme } from '../../theme/usePortalTheme';
import { Button } from '../Button';
import { FeatureIcon } from '../FeatureIcon';
import { IconButton } from '../IconButton';
import { ModalDragger } from '../ModalDragger';
import { ModalOverlay } from '../ModalOverlay';
import { Scroller, type ScrollerProps } from '../Scroller';
import styles from './Modal.module.css';

export const modalSizes = ['compact', 'large'] as const;
export const modalLayouts = ['auto', 'desktop', 'mobile'] as const;
export const modalHeaderSpacings = ['compact', 'large'] as const;
export const modalTitleSizes = ['sm', 'md', 'lg'] as const;
export const modalActionsVariants = ['horizontal-ctas', 'vertical-ctas', 'cta-group'] as const;

export type ModalSize = (typeof modalSizes)[number];
export type ModalLayout = (typeof modalLayouts)[number];
export type ModalHeaderSpacing = (typeof modalHeaderSpacings)[number];
export type ModalTitleSize = (typeof modalTitleSizes)[number];
export type ModalActionsVariant = (typeof modalActionsVariants)[number];

const isContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

function assignRef<T>(ref: Ref<T> | undefined, node: T | null) {
  if (typeof ref === 'function') ref(node);
  else if (ref) (ref as { current: T | null }).current = node;
}

/** What the parts of a modal read from the `Modal.Content` around them. */
interface ModalContentContextValue {
  size: ModalSize;
  /** Id of the mounted `Modal.Title`, which also names the scrolling body. */
  titleId: string | undefined;
  registerTitle: (id: string | undefined) => void;
}

const ModalContentContext = createContext<ModalContentContextValue>({
  size: 'compact',
  titleId: undefined,
  registerTitle: () => {},
});

/* ── Root ──────────────────────────────────────────────────────────── */

export interface ModalProps {
  /** Whether the modal is open. With it the modal is controlled: update it from `onOpenChange`. */
  open?: boolean;
  /** Whether the modal starts open, when it manages its own state. */
  defaultOpen?: boolean;
  /**
   * Called when the modal asks to open or close: the trigger, the close
   * button, a `Modal.Close`, Escape or a press outside.
   */
  onOpenChange?: (open: boolean) => void;
  /** `Modal.Trigger` and `Modal.Content`. */
  children?: ReactNode;
}

/**
 * A dialog over the page that asks for a decision or a short task: a panel on
 * desktop, a bottom sheet on mobile. While it is open the page behind is inert
 * and does not scroll, focus stays inside, and Escape or a press outside closes it.
 */
const ModalRoot = function Modal({ open, defaultOpen, onOpenChange, children }: ModalProps) {
  return (
    <Dialog.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {children}
    </Dialog.Root>
  );
};

/* ── Trigger and Close ─────────────────────────────────────────────── */

export interface ModalTriggerProps extends ComponentPropsWithoutRef<'button'> {
  /**
   * Render the single child element instead of a plain `<button>`, giving it
   * the trigger behaviour: `<Modal.Trigger asChild><Button>Open</Button></Modal.Trigger>`.
   */
  asChild?: boolean;
}

/** The control that opens the modal. Focus returns to it when the modal closes. */
export const ModalTrigger = forwardRef<HTMLButtonElement, ModalTriggerProps>(
  function ModalTrigger(props, ref) {
    return <Dialog.Trigger ref={ref} {...props} />;
  },
);

export interface ModalCloseProps extends ComponentPropsWithoutRef<'button'> {
  /**
   * Render the single child element instead of a plain `<button>`, giving it
   * the closing behaviour: `<Modal.Close asChild><Button variant="secondary">Cancel</Button></Modal.Close>`.
   */
  asChild?: boolean;
}

/** Closes the modal when pressed. Wrap the action that dismisses it, usually a `Button` with `asChild`. */
export const ModalClose = forwardRef<HTMLButtonElement, ModalCloseProps>(function ModalClose(props, ref) {
  return <Dialog.Close ref={ref} {...props} />;
});

/* ── Content ───────────────────────────────────────────────────────── */

export interface ModalContentProps extends Omit<ComponentPropsWithoutRef<typeof Dialog.Content>, 'asChild'> {
  /**
   * Radius and elevation of the panel, the padding of the body and the
   * spacing of the header (Figma "Size").
   */
  size?: ModalSize;
  /**
   * How the modal is presented: `desktop` is a panel in the middle of the
   * viewport, `mobile` a sheet attached to its bottom edge, with the dragger in
   * the header. `auto` is the sheet below the tablet breakpoint (768px) and the
   * panel from there up.
   */
  layout?: ModalLayout;
  /** Element the modal is rendered into. Defaults to `document.body`. */
  container?: Element | DocumentFragment | null;
  /**
   * The parts of the modal: `Modal.Header`, `Modal.Body`, `Modal.Actions`.
   * A `Modal.Title` is required, in the header or on its own; hide it with
   * `visuallyHidden` when the design shows none.
   */
  children?: ReactNode;
}

/**
 * The modal itself, rendered in a portal over the dimmed page while the modal
 * is open. It takes the dialog role and is named by its `Modal.Title` and
 * described by its `Modal.Description`.
 */
export const ModalContent = forwardRef<HTMLDivElement, ModalContentProps>(function ModalContent(
  { size = 'compact', layout = 'auto', container, className, children, ...rest },
  ref,
) {
  const theme = usePortalTheme();
  const [titleId, setTitleId] = useState<string>();
  const context = useMemo(() => ({ size, titleId, registerTitle: setTitleId }), [size, titleId]);

  return (
    <Dialog.Portal container={container}>
      <Dialog.Overlay asChild>
        <ModalOverlay {...theme} className={styles.overlay} />
      </Dialog.Overlay>
      <Dialog.Content
        ref={ref}
        {...theme}
        data-size={size}
        data-layout={layout}
        className={clsx(styles.content, styles[size], styles[layout], className)}
        {...rest}
      >
        <ModalContentContext.Provider value={context}>{children}</ModalContentContext.Provider>
      </Dialog.Content>
    </Dialog.Portal>
  );
});

/* ── Header ────────────────────────────────────────────────────────── */

export interface ModalHeaderProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Paddings, the size of the icon and of the back button, and the type scale
   * of the title. Defaults to the `size` of the `Modal.Content` around it.
   */
  spacing?: ModalHeaderSpacing;
  /** Icon shown above the title, in a decorated square. Pass an `Icon*` component; it is decorative. */
  icon?: ReactNode;
  /**
   * Called when the back button is pressed. Passing it shows the button, at
   * the start of the header: use it for the previous step of a flow.
   */
  onBack?: MouseEventHandler<HTMLButtonElement>;
  /** Label of the back button. */
  backLabel?: ReactNode;
  /** Shows the button that closes the modal, at the end of the header. */
  closeButton?: boolean;
  /** Accessible name of the close button, which shows only an icon. */
  closeLabel?: string;
  /** `Modal.Title` and, optionally, `Modal.Description`. */
  children?: ReactNode;
}

const spacingClass: Record<ModalHeaderSpacing, string | undefined> = {
  compact: styles.spacingCompact,
  large: styles.spacingLarge,
};

/**
 * The top of a modal: title and description, centred, with an optional icon
 * above them, a back button and the close button. On a mobile sheet it also
 * carries the dragger.
 */
export const ModalHeader = forwardRef<HTMLDivElement, ModalHeaderProps>(function ModalHeader(
  {
    spacing,
    icon,
    onBack,
    backLabel = 'Back',
    closeButton = true,
    closeLabel = 'Close',
    className,
    children,
    ...rest
  },
  ref,
) {
  const { size } = useContext(ModalContentContext);
  const resolved = spacing ?? size;
  const large = resolved === 'large';

  return (
    <div
      ref={ref}
      data-spacing={resolved}
      className={clsx(styles.header, spacingClass[resolved], className)}
      {...rest}
    >
      {/* Shown by the sheet layout only; it is a mark, it does not drag. */}
      <ModalDragger className={styles.dragger} />
      {onBack ? (
        <Button
          className={styles.back}
          variant="secondary"
          size={large ? 'md' : 'sm'}
          leftIcon={<IconChevronLeft />}
          onClick={onBack}
        >
          {backLabel}
        </Button>
      ) : null}
      {closeButton ? (
        <Dialog.Close asChild>
          <IconButton className={styles.close} variant="secondary" size="sm" aria-label={closeLabel}>
            <IconCross />
          </IconButton>
        </Dialog.Close>
      ) : null}
      {isContent(icon) ? (
        <span className={styles.headerIcon}>
          <FeatureIcon variant="primary-light" size={large ? 'xl' : 'md'}>
            {icon}
          </FeatureIcon>
        </span>
      ) : null}
      {isContent(children) ? <div className={styles.headerText}>{children}</div> : null}
    </div>
  );
});

/* ── Title and Description ─────────────────────────────────────────── */

interface ModalTitleBaseProps extends HTMLAttributes<HTMLHeadingElement> {
  /**
   * Keeps the title for assistive technology and hides it from the screen.
   * A modal always needs a title: use this when the design shows none.
   */
  visuallyHidden?: boolean;
  /** The name of the modal. */
  children?: ReactNode;
}

interface ModalTitleMediumProps extends ModalTitleBaseProps {
  /** Type scale of the title (Figma "Heading_sm", "Heading_md", "Heading_lg"); it also follows the header spacing. */
  size?: 'md';
  /** Icon before the text, in the brand colour. Figma draws it for the `md` title only. */
  icon?: ReactNode;
}

interface ModalTitleOtherProps extends ModalTitleBaseProps {
  size: 'sm' | 'lg';
  icon?: never;
}

export type ModalTitleProps = ModalTitleMediumProps | ModalTitleOtherProps;

const titleClass: Record<ModalTitleSize, string | undefined> = {
  sm: styles.titleSm,
  md: styles.titleMd,
  lg: styles.titleLg,
};

/**
 * The heading that names the modal for everyone, assistive technology
 * included. Every modal needs one; it usually sits in the `Modal.Header`.
 */
export const ModalTitle = forwardRef<HTMLHeadingElement, ModalTitleProps>(function ModalTitle(
  { size = 'md', icon, visuallyHidden = false, id: idProp, className, children, ...rest },
  ref,
) {
  const generatedId = useId();
  const id = idProp ?? generatedId;
  const { registerTitle } = useContext(ModalContentContext);
  // The content names its scrolling body after the title.
  useEffect(() => {
    registerTitle(id);
    return () => registerTitle(undefined);
  }, [id, registerTitle]);

  // The types already keep the icon to the `md` title; untyped callers get no icon.
  const withIcon = size === 'md' && isContent(icon);

  return (
    <Dialog.Title
      ref={ref}
      id={id}
      className={clsx(
        styles.title,
        titleClass[size],
        withIcon && styles.titleWithIcon,
        visuallyHidden && styles.visuallyHidden,
        className,
      )}
      {...rest}
    >
      {withIcon ? (
        <>
          <span className={styles.titleIcon}>{icon}</span>
          <span className={styles.titleText}>{children}</span>
        </>
      ) : (
        children
      )}
    </Dialog.Title>
  );
});

export interface ModalDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
  /** A link after the text, e.g. "Learn more". Pass a `Link`; Figma draws it `secondary`, size `md`. */
  link?: ReactNode;
  /** Keeps the description for assistive technology and hides it from the screen. */
  visuallyHidden?: boolean;
  /** A sentence or two that explain the modal. Announced with the title when the modal opens. */
  children?: ReactNode;
}

/** The quieter text under the title. Optional; when present it describes the modal to assistive technology. */
export const ModalDescription = forwardRef<HTMLParagraphElement, ModalDescriptionProps>(
  function ModalDescription({ link, visuallyHidden = false, className, children, ...rest }, ref) {
    return (
      <Dialog.Description
        ref={ref}
        className={clsx(styles.description, visuallyHidden && styles.visuallyHidden, className)}
        {...rest}
      >
        {children}
        {isContent(link) ? (
          <span className={clsx(styles.link, isContent(children) && styles.linkAfterText)}>{link}</span>
        ) : null}
      </Dialog.Description>
    );
  },
);

/* ── Body ──────────────────────────────────────────────────────────── */

export interface ModalBodyProps extends Omit<ScrollerProps, 'orientation' | 'focusable'> {
  /**
   * The content of the modal. It is not laid out for you: the body only gives
   * it the paddings and the text style Figma draws (small, quiet, centred).
   */
  children?: ReactNode;
}

/**
 * The content area of a modal. When the content is taller than the room the
 * viewport leaves, the body scrolls inside the modal, with the Atomize
 * scrollbar, while header and actions stay in place.
 */
export const ModalBody = forwardRef<HTMLDivElement, ModalBodyProps>(function ModalBody(
  {
    type = 'auto',
    viewportRef,
    'aria-label': ariaLabel,
    'aria-labelledby': ariaLabelledby,
    className,
    children,
    ...rest
  },
  ref,
) {
  const { titleId } = useContext(ModalContentContext);
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [overflowing, setOverflowing] = useState(false);

  const setViewportRefs = useCallback(
    (node: HTMLDivElement | null) => {
      setViewport(node);
      assignRef(viewportRef, node);
    },
    [viewportRef],
  );

  // Whether the content overflows is a fact of the layout: follow it as the
  // viewport or the content change size.
  useEffect(() => {
    if (!viewport || typeof ResizeObserver === 'undefined') return;
    const measure = () => setOverflowing(viewport.scrollHeight > viewport.clientHeight);
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    if (contentRef.current) observer.observe(contentRef.current);
    measure();
    return () => observer.disconnect();
  }, [viewport]);

  const named = Boolean(ariaLabel) || Boolean(ariaLabelledby);

  return (
    <Scroller
      ref={ref}
      type={type}
      viewportRef={setViewportRefs}
      // A body that scrolls must be reachable with the keyboard; one that fits
      // is not worth a stop on the way to the actions.
      focusable={overflowing}
      aria-label={ariaLabel}
      // Once it is a tab stop it needs a name: the title of the modal.
      aria-labelledby={ariaLabelledby ?? (overflowing && !named ? titleId : undefined)}
      className={clsx(styles.body, className)}
      {...rest}
    >
      <div ref={contentRef} className={styles.bodyContent}>
        {children}
      </div>
    </Scroller>
  );
});

/* ── Actions ───────────────────────────────────────────────────────── */

interface ModalActionsBaseProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * The buttons. With `cta-group` they are the group at the end of the row.
   * In the reading order Figma draws: the main action first when stacked
   * (`horizontal-ctas`), last when side by side.
   */
  children?: ReactNode;
}

interface ModalActionsCtasProps extends ModalActionsBaseProps {
  /**
   * Arrangement of the buttons (Figma "Type" and its layouts, with the Figma
   * names): `vertical-ctas` puts them side by side, sharing the width equally;
   * `horizontal-ctas` stacks them, each as wide as the modal; `cta-group`
   * keeps them at their own width, in a group at the start (`left`) and one at
   * the end (`children`).
   */
  variant?: 'horizontal-ctas' | 'vertical-ctas';
  /** A short note under the buttons. */
  description?: ReactNode;
  /** A link after the note. Pass a `Link`; Figma draws it `secondary`, size `sm`. */
  link?: ReactNode;
  left?: never;
}

interface ModalActionsGroupProps extends ModalActionsBaseProps {
  variant: 'cta-group';
  /** Lower-emphasis actions at the start of the row: a tertiary `Button`, a `Link`. */
  left?: ReactNode;
  description?: never;
  link?: never;
}

export type ModalActionsProps = ModalActionsCtasProps | ModalActionsGroupProps;

const actionsClass: Record<ModalActionsVariant, string | undefined> = {
  'horizontal-ctas': styles.horizontalCtas,
  'vertical-ctas': styles.verticalCtas,
  'cta-group': styles.ctaGroup,
};

/** The bottom of a modal: the buttons that answer it, in one of three arrangements. */
export const ModalActions = forwardRef<HTMLDivElement, ModalActionsProps>(function ModalActions(
  { variant = 'vertical-ctas', left, description, link, className, children, ...rest },
  ref,
) {
  const group = variant === 'cta-group';
  const hasNote = !group && (isContent(description) || isContent(link));

  return (
    <div
      ref={ref}
      data-variant={variant}
      className={clsx(styles.actions, actionsClass[variant], className)}
      {...rest}
    >
      {group && isContent(left) ? <div className={styles.left}>{left}</div> : null}
      {isContent(children) ? <div className={styles.ctas}>{children}</div> : null}
      {hasNote ? (
        <p className={styles.note}>
          {description}
          {isContent(link) ? (
            <span className={clsx(styles.link, isContent(description) && styles.linkAfterText)}>{link}</span>
          ) : null}
        </p>
      ) : null}
    </div>
  );
});

/* ── Compound ──────────────────────────────────────────────────────── */

export const Modal = Object.assign(ModalRoot, {
  Trigger: ModalTrigger,
  Content: ModalContent,
  Header: ModalHeader,
  Title: ModalTitle,
  Description: ModalDescription,
  Body: ModalBody,
  Actions: ModalActions,
  Close: ModalClose,
});
