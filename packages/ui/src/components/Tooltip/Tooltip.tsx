import {
  createContext,
  forwardRef,
  useContext,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
} from 'react';
import { Tooltip as RadixTooltip } from 'radix-ui';
import clsx from 'clsx';
import { usePortalTheme } from '../../theme/usePortalTheme';
import { FeatureIcon } from '../FeatureIcon';
import styles from './Tooltip.module.css';

export const tooltipSides = ['top', 'right', 'bottom', 'left'] as const;
export const tooltipAligns = ['start', 'center', 'end'] as const;

export type TooltipSide = (typeof tooltipSides)[number];
export type TooltipAlign = (typeof tooltipAligns)[number];

/** Whether a `TooltipProvider` is above: a tooltip without one brings its own. */
const SharedProviderContext = createContext(false);

/** Pointer of the Figma tooltip: 16 by 8, with the tip rounded by 1.5. */
const POINTER_WIDTH = 16;
const POINTER_HEIGHT = 8;
const POINTER_PATH = 'M0 0h16L9.06 6.94a1.5 1.5 0 0 1-2.12 0z';
/** Figma keeps the pointer 32px away from the corner it is aligned to. */
const POINTER_INSET = 32;

export interface TooltipProviderProps {
  /** The part of the app whose tooltips share their timing. */
  children: ReactNode;
  /** Time in ms the pointer rests on a trigger before its tooltip opens. Focus opens it at once. */
  delayDuration?: number;
  /**
   * Time in ms after a tooltip closes during which the next one opens without
   * delay, so that moving along a toolbar does not wait on every button.
   */
  skipDelayDuration?: number;
  /** Close as soon as the pointer leaves the trigger, instead of letting it travel onto the tooltip. */
  disableHoverableContent?: boolean;
}

/**
 * Shares the open delay between the tooltips below it: once one has been
 * shown, the next ones open at once. Optional; put one around the app.
 */
export function TooltipProvider({
  children,
  delayDuration = 700,
  skipDelayDuration = 300,
  disableHoverableContent = false,
}: TooltipProviderProps) {
  return (
    <SharedProviderContext.Provider value={true}>
      <RadixTooltip.Provider
        delayDuration={delayDuration}
        skipDelayDuration={skipDelayDuration}
        disableHoverableContent={disableHoverableContent}
      >
        {children}
      </RadixTooltip.Provider>
    </SharedProviderContext.Provider>
  );
}

export interface TooltipProps extends Omit<ComponentPropsWithoutRef<'div'>, 'title' | 'children'> {
  /**
   * The element the tooltip describes. It must be focusable and forward its
   * ref and props: a `Button`, an `IconButton`, a `Link`, a native control.
   */
  children: ReactElement;
  /** The tip itself, in a few words (Figma "Primary_text"). */
  title: ReactNode;
  /** Quieter text under the title. Text only: a tooltip cannot be reached to interact with it. */
  description?: ReactNode;
  /** Icon shown above the text, in a round badge. Pass an `Icon*` component; it is decorative. */
  icon?: ReactNode;
  /**
   * Illustration shown under the text (Figma "Video"): an image or a muted
   * preview as wide as the tooltip. Nothing interactive.
   */
  media?: ReactNode;
  /**
   * Side of the trigger the tooltip opens on. It flips to the opposite side
   * when there is no room. Figma names the variants after the edge that holds
   * the pointer, which is the opposite one.
   */
  side?: TooltipSide;
  /** How the tooltip lines up with the trigger along that side. */
  align?: TooltipAlign;
  /** Distance in px between the trigger and the tip of the pointer. */
  sideOffset?: number;
  /** Whether the tooltip is shown. Makes it controlled; pair it with `onOpenChange`. */
  open?: boolean;
  /** Whether the tooltip starts shown, when it keeps its own state. */
  defaultOpen?: boolean;
  /** Called with the next state when hovering, focusing, pressing Escape or scrolling changes it. */
  onOpenChange?: (open: boolean) => void;
  /** Time in ms the pointer rests on the trigger before the tooltip opens. Overrides the provider. */
  delayDuration?: number;
  /** Close as soon as the pointer leaves the trigger. Overrides the provider. */
  disableHoverableContent?: boolean;
}

const isFilled = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

const TooltipRoot = forwardRef<HTMLDivElement, TooltipProps>(function Tooltip(
  {
    children,
    title,
    description,
    icon,
    media,
    side = 'top',
    align = 'center',
    sideOffset = 0,
    open,
    defaultOpen,
    onOpenChange,
    delayDuration,
    disableHoverableContent,
    className,
    ...rest
  },
  ref,
) {
  const hasSharedProvider = useContext(SharedProviderContext);
  // The tooltip is rendered in <body>, outside any nested ThemeProvider: its
  // theme is carried over. Without a provider the theme of the document applies.
  const themeScope = usePortalTheme();

  const tooltip = (
    <RadixTooltip.Root
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      delayDuration={delayDuration}
      disableHoverableContent={disableHoverableContent}
    >
      <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content
          ref={ref}
          side={side}
          align={align}
          sideOffset={sideOffset}
          arrowPadding={POINTER_INSET}
          className={clsx(styles.root, className)}
          {...themeScope}
          {...rest}
        >
          {isFilled(icon) ? (
            <FeatureIcon variant="secondary" size="xs">
              {icon}
            </FeatureIcon>
          ) : null}
          <div className={styles.text}>
            <div className={styles.title}>{title}</div>
            {isFilled(description) ? <div className={styles.description}>{description}</div> : null}
          </div>
          {isFilled(media) ? <div className={styles.media}>{media}</div> : null}
          <RadixTooltip.Arrow asChild width={POINTER_WIDTH} height={POINTER_HEIGHT}>
            <svg
              className={styles.pointer}
              viewBox={`0 0 ${POINTER_WIDTH} ${POINTER_HEIGHT}`}
              aria-hidden="true"
              focusable="false"
            >
              <path d={POINTER_PATH} />
            </svg>
          </RadixTooltip.Arrow>
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  );

  return hasSharedProvider ? tooltip : <RadixTooltip.Provider>{tooltip}</RadixTooltip.Provider>;
});

/**
 * A short description that appears next to an element while it is hovered or
 * focused: a title with optional icon, description and illustration, and a
 * pointer towards the element.
 */
export const Tooltip = Object.assign(TooltipRoot, { Provider: TooltipProvider });
