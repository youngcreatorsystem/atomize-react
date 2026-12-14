import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconCopy,
  IconLock,
  IconPanel,
  IconPlus,
  IconRefreshRight,
  IconShare,
} from '../../icons';
import { IconButton } from '../IconButton';
import { IconButtonGroup } from '../IconButtonGroup';
import { Input } from '../Input';
import styles from './BrowserWindow.module.css';

export interface BrowserWindowProps extends HTMLAttributes<HTMLElement> {
  /**
   * The address shown in the bar. Defaults to `"yoursite.com"`, the one Figma
   * writes. It is also the caption of the frame, the one thing in the bar that
   * assistive technology reads.
   */
  url?: string;
  /**
   * The page shown in the window, under the bar. Without children the
   * component is the bar alone, as Figma draws it.
   */
  children?: ReactNode;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/** A picture of an icon button: a span, so it takes no focus and announces nothing. */
const picture = (icon: ReactNode) => (
  <IconButton asChild variant="secondary" aria-label="">
    <span>{icon}</span>
  </IconButton>
);

/**
 * The toolbar of a desktop browser, for mock-ups of a page: window controls,
 * the sidebar and history buttons, the address and the page actions, above
 * the page given as `children`. The toolbar is a picture: nothing in it can be
 * pressed or focused.
 */
export const BrowserWindow = forwardRef<HTMLElement, BrowserWindowProps>(function BrowserWindow(
  { url = 'yoursite.com', className, children, ...rest },
  ref,
) {
  const captionId = useId();
  // The caption names the figure, unless the caller names it.
  const named = rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
  return (
    <figure
      ref={ref}
      className={clsx(styles.root, className)}
      aria-labelledby={url && !named ? captionId : undefined}
      {...rest}
    >
      {url ? (
        <figcaption id={captionId} className={styles.caption}>
          {url}
        </figcaption>
      ) : null}
      {/* Figma pins the Radius collection to "Round" on this component: buttons and field are pills. */}
      <div className={styles.chrome} data-az-radius="round" aria-hidden="true">
        <div className={styles.bar}>
          <div className={styles.start}>
            <span className={styles.controls} data-part="controls">
              <span className={clsx(styles.control, styles.close)} />
              <span className={clsx(styles.control, styles.minimize)} />
              <span className={clsx(styles.control, styles.zoom)} />
            </span>
            <span className={styles.nav} data-part="nav">
              <span className={styles.sidebar}>
                <IconPanel />
                <IconChevronDown />
              </span>
              <IconButtonGroup size="md">
                {picture(<IconChevronLeft />)}
                {picture(<IconChevronRight />)}
              </IconButtonGroup>
            </span>
          </div>
          <Input
            className={styles.address}
            size="md"
            value={url}
            readOnly
            tabIndex={-1}
            leftIcon={<IconLock />}
            rightIcon={<IconRefreshRight />}
          />
          <IconButtonGroup size="md" className={styles.actions} data-part="actions">
            {picture(<IconShare />)}
            {picture(<IconPlus />)}
            {picture(<IconCopy />)}
          </IconButtonGroup>
        </div>
      </div>
      {hasContent(children) ? <div className={styles.page}>{children}</div> : null}
    </figure>
  );
});
