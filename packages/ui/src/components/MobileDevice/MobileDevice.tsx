import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { MobileBrowserWindow } from '../MobileBrowserWindow';
import { StatusBar } from '../StatusBar';
import styles from './MobileDevice.module.css';

export const mobileDeviceVariants = ['black', 'white'] as const;

export type MobileDeviceVariant = (typeof mobileDeviceVariants)[number];

export interface MobileDeviceProps extends HTMLAttributes<HTMLDivElement> {
  /** Colour of the phone's body, bezel and side buttons (Figma "Style"). */
  variant?: MobileDeviceVariant;
  /**
   * What lies over the top of the screen (Figma "Status_bar"). Defaults to a
   * `StatusBar`; pass your own, e.g. `<StatusBar time="9:41" />`, or `null` to
   * leave it out. It is a picture of the system bar and is hidden from
   * assistive technology.
   */
  statusBar?: ReactNode;
  /**
   * What lies over the bottom of the screen (Figma "Bottom_bar"). Defaults to
   * a `MobileBrowserWindow` bar with its home indicator; pass your own, e.g.
   * `<MobileBrowserWindow url="atomizedesign.com" />` or a `Keyboard`, or
   * `null` to leave it out.
   */
  bottomBar?: ReactNode;
  /**
   * The screen: what the phone is showing. It fills the 402×874 display from
   * edge to edge, under the status bar and the bottom bar, and is clipped to
   * the rounded corners. It stays ordinary, reachable content.
   */
  children?: ReactNode;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

const defaultStatusBar = <StatusBar />;
const defaultBottomBar = <MobileBrowserWindow />;

/**
 * A phone, for mock-ups of a mobile screen: the body, the bezel and the side
 * buttons around a 402×874 display that shows `children`, with a status bar
 * and a browser bar over it. The hardware is a picture; the screen is real
 * content.
 */
export const MobileDevice = forwardRef<HTMLDivElement, MobileDeviceProps>(function MobileDevice(
  {
    variant = 'black',
    statusBar = defaultStatusBar,
    bottomBar = defaultBottomBar,
    className,
    children,
    ...rest
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={clsx(styles.root, variant === 'white' ? styles.white : styles.black, className)}
      data-variant={variant}
      {...rest}
    >
      <div className={styles.stage}>
        <span className={styles.buttons} aria-hidden="true">
          <span className={styles.button} />
          <span className={styles.button} />
          <span className={styles.button} />
        </span>
        <div className={styles.body}>
          <div className={styles.bezel}>
            {/* A phone shows the mobile type scale, whatever the window around the mock-up measures. */}
            <div className={styles.screen} data-az-scale="mobile">
              <div className={styles.content} data-part="screen">
                {children}
              </div>
              {hasContent(statusBar) ? (
                <div className={styles.statusBar} data-part="status-bar" aria-hidden="true">
                  {statusBar}
                </div>
              ) : null}
              {hasContent(bottomBar) ? (
                <div className={styles.bottomBar} data-part="bottom-bar">
                  {bottomBar}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});
