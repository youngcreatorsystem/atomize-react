import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { IconChevronLeft, IconLock, IconMoreHorizontal, IconRefreshRight } from '../../icons';
import { IconButton } from '../IconButton';
import { Input } from '../Input';
import styles from './MobileBrowserWindow.module.css';

export interface MobileBrowserWindowProps extends HTMLAttributes<HTMLElement> {
  /**
   * The address shown in the bar. Defaults to `"yoursite.com"`, the one Figma
   * writes. It is also the caption of the frame, the one thing in the bar that
   * assistive technology reads. Pass `null` to leave out the whole row — back,
   * address and menu — and keep only the home indicator (Figma "URL" off).
   */
  url?: string | null;
  /**
   * The page shown in the browser. The bar floats over its bottom edge, as in
   * Figma, so leave room there for anything that must not be covered. Without
   * children the component is the bar alone.
   */
  children?: ReactNode;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * The bar of a mobile browser, for device mock-ups: back, the address, a menu
 * and the home indicator, floating over the bottom of the page given as
 * `children`. The bar is a picture: nothing in it can be pressed or focused.
 */
export const MobileBrowserWindow = forwardRef<HTMLElement, MobileBrowserWindowProps>(
  function MobileBrowserWindow({ url = 'yoursite.com', className, children, ...rest }, ref) {
    const captionId = useId();
    const hasUrl = typeof url === 'string' && url !== '';
    // The caption names the figure, unless the caller names it.
    const named = rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
    return (
      <figure
        ref={ref}
        className={clsx(styles.root, className)}
        aria-labelledby={hasUrl && !named ? captionId : undefined}
        {...rest}
      >
        {hasUrl ? (
          <figcaption id={captionId} className={styles.caption}>
            {url}
          </figcaption>
        ) : null}
        {hasContent(children) ? <div className={styles.page}>{children}</div> : null}
        {/* Figma pins the Radius collection to "Round" on this component: buttons and field are pills. */}
        <div className={styles.bar} data-az-radius="round" aria-hidden="true">
          {hasUrl ? (
            <div className={styles.top}>
              {/* Pictures of buttons: spans, so they take no focus and announce nothing. */}
              <IconButton asChild variant="secondary" size="lg" aria-label="">
                <span>
                  <IconChevronLeft />
                </span>
              </IconButton>
              <Input
                className={styles.address}
                size="lg"
                surface="dark"
                value={url}
                readOnly
                tabIndex={-1}
                leftIcon={<IconLock />}
                rightIcon={<IconRefreshRight />}
              />
              <IconButton asChild variant="secondary" size="lg" aria-label="">
                <span>
                  <IconMoreHorizontal />
                </span>
              </IconButton>
            </div>
          ) : null}
          <span className={styles.homeIndicator} data-part="home-indicator" />
        </div>
      </figure>
    );
  },
);
