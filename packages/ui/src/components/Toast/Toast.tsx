import {
  createContext,
  forwardRef,
  useContext,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Portal, Toast as RadixToast } from 'radix-ui';
import clsx from 'clsx';
import { IconCross } from '../../icons';
import { usePortalTheme } from '../../theme/usePortalTheme';
import { FeatureIcon } from '../FeatureIcon';
import { IconButton } from '../IconButton';
import styles from './Toast.module.css';

export const toastTones = ['default', 'info', 'success', 'warning', 'danger'] as const;
export const toastTypes = ['foreground', 'background'] as const;
export const toasterPositions = [
  'top-left',
  'top-center',
  'top-right',
  'bottom-left',
  'bottom-center',
  'bottom-right',
] as const;
export const toasterSwipeDirections = ['up', 'down', 'left', 'right'] as const;

export type ToastTone = (typeof toastTones)[number];
export type ToastType = (typeof toastTypes)[number];
export type ToasterPosition = (typeof toasterPositions)[number];
export type ToasterSwipeDirection = (typeof toasterSwipeDirections)[number];

type RadixToastProps = ComponentPropsWithoutRef<typeof RadixToast.Root>;

export interface ToastProps extends Omit<RadixToastProps, 'title' | 'children' | 'forceMount' | 'asChild'> {
  /**
   * Meaning of the message (Figma "State"). It colours the icon and, for
   * `success`, `warning` and `danger`, the frame around the toast.
   */
  tone?: ToastTone;
  /** The message in a few words (Figma "Primary_text"). */
  title: ReactNode;
  /** Quieter text at the end of the title row, e.g. `• 2 min ago`. */
  secondaryText?: ReactNode;
  /** Quieter text under the title. */
  description?: ReactNode;
  /** Small centred line under the toast, e.g. when it will close by itself. */
  supportText?: ReactNode;
  /**
   * Icon shown before the text, in a round tinted badge that follows the tone.
   * Pass an `Icon*` component; it is decorative.
   */
  icon?: ReactNode;
  /**
   * Actions after the text. Figma draws a `secondary` and a `tertiary`
   * `Button`, size `sm`. Wrap each one in `Toast.Action`, which closes the
   * toast and tells screen reader users another way to do the same.
   */
  actions?: ReactNode;
  /** Shows the close button. The toast can still be closed with Escape or by swiping. */
  closable?: boolean;
  /** Accessible name of the close button. */
  closeLabel?: string;
  /** Whether the toast is shown. Makes it controlled; pair it with `onOpenChange`. */
  open?: boolean;
  /** Whether the toast starts shown, when it keeps its own state. */
  defaultOpen?: boolean;
  /** Called with the next state when the timer, the close button, an action, Escape or a swipe closes it. */
  onOpenChange?: (open: boolean) => void;
  /**
   * Time in ms before the toast closes by itself; `Infinity` keeps it until it
   * is closed. Defaults to the `duration` of the `Toaster`. The timer pauses
   * while the pointer or the focus is on the toasts, or the window is not active.
   */
  duration?: number;
  /**
   * How urgently it is announced. `foreground` (the result of something the
   * user just did) interrupts the screen reader, `background` (something that
   * happened by itself) waits for a pause.
   */
  type?: ToastType;
}

export interface ToastActionProps extends Omit<ComponentPropsWithoutRef<'button'>, 'children'> {
  /**
   * What a screen reader user can do instead of reaching the button before the
   * toast closes, e.g. `"Go to Trash to restore the file"`. Read with the toast.
   */
  altText: string;
  /** The button: a `Button` in size `sm`. It keeps its own `onClick`. */
  children: ReactElement;
}

/** Options of a toast shown with `useToast`: the props of `Toast`, minus its open state. */
export interface ToastOptions extends Omit<ToastProps, 'open' | 'defaultOpen' | 'id'> {
  /**
   * Identity of the toast. Showing a toast with the id of one that is still
   * open updates it in place instead of adding another.
   */
  id?: string;
}

export interface ToasterApi {
  /** Shows a toast and returns its id. */
  toast: (options: ToastOptions) => string;
  /** Closes the toast with that id, or every toast when called without one. */
  dismiss: (id?: string) => void;
}

export interface ToasterProps extends Omit<ComponentPropsWithoutRef<'ol'>, 'children'> {
  /** The part of the app that shows toasts, with `useToast` or by rendering `Toast` elements. */
  children?: ReactNode;
  /** Corner or edge of the viewport the toasts stack in. The newest is the closest to that edge. */
  position?: ToasterPosition;
  /** Time in ms a toast stays before it closes by itself, unless it sets its own. */
  duration?: number;
  /** Direction of the swipe that closes a toast. Defaults to the nearest edge of `position`. */
  swipeDirection?: ToasterSwipeDirection;
  /** Distance in px a swipe must cover to close the toast. */
  swipeThreshold?: number;
  /** Word read by screen readers before each toast. */
  label?: string;
  /** Keys that move focus to the toasts, as `event.code` values or modifier names (`altKey`, `KeyT`). */
  hotkey?: string[];
  /** Accessible name of the region that holds the toasts; `{hotkey}` is replaced by the keys. */
  viewportLabel?: string;
  /** Element the toasts are rendered into instead of `<body>`. */
  container?: Element | DocumentFragment | null;
}

const ToasterContext = createContext<ToasterApi | null>(null);

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

type ToastBodyProps = Pick<
  ToastProps,
  'title' | 'secondaryText' | 'description' | 'supportText' | 'icon' | 'actions'
> & {
  /** Id of the title, which describes the close button. */
  titleId: string;
  /** The close button, already wired, or nothing. */
  close: ReactNode;
};

/** What a toast holds: the card and the line under it. `Toast` and `ToastCard` wrap it. */
function ToastBody({
  title,
  secondaryText,
  description,
  supportText,
  icon,
  actions,
  titleId,
  close,
}: ToastBodyProps) {
  // The single spaces are collapsed by the flex layouts; they keep the texts
  // apart in the announcement, which is built from the text nodes of the toast.
  return (
    <>
      <div className={styles.card}>
        {isFilled(icon) ? (
          <FeatureIcon variant="primary-light" size="xs" className={styles.icon}>
            {icon}
          </FeatureIcon>
        ) : null}
        <div className={styles.body}>
          <div className={styles.text}>
            <div className={styles.heading}>
              <div id={titleId} className={styles.title}>
                {title}
              </div>
              {isFilled(secondaryText) ? (
                <>
                  {' '}
                  <div className={styles.secondaryText}>{secondaryText}</div>
                </>
              ) : null}
            </div>
            {isFilled(description) ? (
              <>
                {' '}
                <div className={styles.description}>{description}</div>
              </>
            ) : null}
          </div>{' '}
          {isFilled(actions) ? <div className={styles.actions}>{actions}</div> : null}
        </div>
        {close}
      </div>
      {isFilled(supportText) ? (
        <>
          {' '}
          <div className={styles.supportText}>{supportText}</div>
        </>
      ) : null}
    </>
  );
}

const toneClass = (tone: ToastTone) => tone !== 'default' && [styles.toned, styles[tone]];

const ToastRoot = forwardRef<HTMLLIElement, ToastProps>(function Toast(
  {
    tone = 'default',
    title,
    secondaryText,
    description,
    supportText,
    icon,
    actions,
    closable = true,
    closeLabel = 'Close',
    className,
    ...rest
  },
  ref,
) {
  const titleId = useId();
  if (!useContext(ToasterContext)) throw new Error('<Toast> must be rendered inside a <Toaster>.');

  return (
    <RadixToast.Root ref={ref} className={clsx(styles.root, toneClass(tone), className)} {...rest}>
      <ToastBody
        title={title}
        secondaryText={secondaryText}
        description={description}
        supportText={supportText}
        icon={icon}
        actions={actions}
        titleId={titleId}
        close={
          closable ? (
            <RadixToast.Close asChild>
              {/* Named "Close" and described by the title, to tell several toasts apart. */}
              <IconButton variant="tertiary" size="sm" aria-label={closeLabel} aria-describedby={titleId}>
                <IconCross />
              </IconButton>
            </RadixToast.Close>
          ) : null
        }
      />
    </RadixToast.Root>
  );
});

export interface ToastCardProps
  extends
    Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'>,
    Pick<
      ToastProps,
      'tone' | 'title' | 'secondaryText' | 'description' | 'supportText' | 'icon' | 'closable' | 'closeLabel'
    > {
  /** Actions after the text: plain `Button`s in size `sm`, with their own `onClick`. */
  actions?: ReactNode;
  /** Called when the close button is pressed. The card does not go away by itself: remove it. */
  onClose?: () => void;
}

/**
 * The look of a toast on its own, in the flow of the page and outside a
 * `Toaster`: for a picture of the component in documentation or on a marketing
 * page. It is not announced, has no timer and does not close by itself. For
 * feedback to the user, use `Toast`.
 */
export const ToastCard = forwardRef<HTMLDivElement, ToastCardProps>(function ToastCard(
  {
    tone = 'default',
    title,
    secondaryText,
    description,
    supportText,
    icon,
    actions,
    closable = true,
    closeLabel = 'Close',
    onClose,
    className,
    ...rest
  },
  ref,
) {
  const titleId = useId();
  return (
    <div ref={ref} className={clsx(styles.root, toneClass(tone), className)} {...rest}>
      <ToastBody
        title={title}
        secondaryText={secondaryText}
        description={description}
        supportText={supportText}
        icon={icon}
        actions={actions}
        titleId={titleId}
        close={
          closable ? (
            <IconButton
              variant="tertiary"
              size="sm"
              aria-label={closeLabel}
              aria-describedby={titleId}
              onClick={onClose}
            >
              <IconCross />
            </IconButton>
          ) : null
        }
      />
    </div>
  );
});

/**
 * An action of a toast. Renders the `Button` passed as its child, closes the
 * toast when it is pressed and announces `altText` in place of the button.
 */
export const ToastAction = forwardRef<HTMLButtonElement, ToastActionProps>(function ToastAction(
  { altText, children, ...rest },
  ref,
) {
  return (
    <RadixToast.Action ref={ref} asChild altText={altText} {...rest}>
      {children}
    </RadixToast.Action>
  );
});

/**
 * Brief feedback that appears over the page and goes away by itself: a title
 * with optional icon, description, actions, close button and support text, in
 * five tones. It lives inside a `Toaster`.
 */
export const Toast = Object.assign(ToastRoot, { Action: ToastAction });

/**
 * Shows toasts from anywhere under a `Toaster`:
 * `const { toast, dismiss } = useToast(); toast({ title: 'Saved' })`.
 */
export function useToast(): ToasterApi {
  const api = useContext(ToasterContext);
  if (!api) throw new Error('useToast must be used inside a <Toaster>.');
  return api;
}

const positionClass: Record<ToasterPosition, string | undefined> = {
  'top-left': styles.topLeft,
  'top-center': styles.topCenter,
  'top-right': styles.topRight,
  'bottom-left': styles.bottomLeft,
  'bottom-center': styles.bottomCenter,
  'bottom-right': styles.bottomRight,
};

/** A toast leaves towards the edge it came from. */
const positionSwipe: Record<ToasterPosition, ToasterSwipeDirection> = {
  'top-left': 'left',
  'top-center': 'up',
  'top-right': 'right',
  'bottom-left': 'left',
  'bottom-center': 'down',
  'bottom-right': 'right',
};

interface QueuedToast {
  id: string;
  options: ToastOptions;
}

/**
 * Holds the toasts of the app: put one around it. It stacks them in a corner
 * of the viewport, times them, announces them and lets the keyboard reach
 * them. Show a toast with `useToast`, or render a `Toast` anywhere inside.
 */
export const Toaster = forwardRef<HTMLOListElement, ToasterProps>(function Toaster(
  {
    children,
    position = 'bottom-right',
    duration = 5000,
    swipeDirection,
    swipeThreshold = 50,
    label = 'Notification',
    hotkey,
    viewportLabel,
    container,
    className,
    ...rest
  },
  ref,
) {
  const [queue, setQueue] = useState<QueuedToast[]>([]);
  const baseId = useId();
  const count = useRef(0);
  // The viewport is rendered in <body>, outside any nested ThemeProvider.
  const themeScope = usePortalTheme();

  const api = useMemo<ToasterApi>(
    () => ({
      toast(options) {
        count.current += 1;
        const id = options.id ?? `${baseId}toast-${count.current}`;
        const next = { id, options };
        setQueue((items) =>
          items.some((item) => item.id === id)
            ? items.map((item) => (item.id === id ? next : item))
            : [...items, next],
        );
        return id;
      },
      dismiss(id) {
        setQueue((items) => (id === undefined ? [] : items.filter((item) => item.id !== id)));
      },
    }),
    [baseId],
  );

  return (
    <ToasterContext.Provider value={api}>
      <RadixToast.Provider
        label={label}
        duration={duration}
        swipeDirection={swipeDirection ?? positionSwipe[position]}
        swipeThreshold={swipeThreshold}
      >
        {children}
        {queue.map(({ id, options: { id: _id, onOpenChange, ...options } }) => (
          <Toast
            key={id}
            {...options}
            onOpenChange={(open) => {
              onOpenChange?.(open);
              if (!open) api.dismiss(id);
            }}
          />
        ))}
        <Portal.Root asChild container={container}>
          <RadixToast.Viewport
            ref={ref}
            hotkey={hotkey}
            label={viewportLabel}
            className={clsx(styles.viewport, positionClass[position], className)}
            {...themeScope}
            {...rest}
          />
        </Portal.Root>
      </RadixToast.Provider>
    </ToasterContext.Provider>
  );
});
