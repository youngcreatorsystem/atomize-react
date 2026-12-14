import type { CSSProperties, ReactNode } from 'react';
import { MobileBrowserWindow } from '../../../components/MobileBrowserWindow';
import { MobileDevice } from '../../../components/MobileDevice';
import { StatusBar } from '../../../components/StatusBar';
import styles from './MobileExample.module.css';

/*
 * Story fixtures for the mobile templates: the two ways a screen is shown in
 * the explorer. They are not part of any template.
 */

export interface MobileDeviceExampleProps {
  /**
   * What Figma lays over the bottom of the screen. Defaults to the browser bar
   * without its address row: the home indicator alone. `null` leaves it out.
   */
  bottomBar?: ReactNode;
  /**
   * How much of the bottom of the display `bottomBar` covers, as a CSS length.
   * The screen keeps its content above it. Defaults to the 40px of the home indicator bar.
   */
  insetBottom?: string;
  /** The screen: a mobile template. */
  children?: ReactNode;
}

const defaultBottomBar = <MobileBrowserWindow url={null} />;

/**
 * A screen in the `MobileDevice` organism, with the chrome Figma draws on the
 * example: the status bar over the first 56px and a bar over the bottom edge.
 * The chrome is decoration; the device tells the screen how much it covers.
 */
export function MobileDeviceExample({
  bottomBar = defaultBottomBar,
  insetBottom = 'var(--az-space-12xl)',
  children,
}: MobileDeviceExampleProps) {
  return (
    <MobileDevice
      statusBar={<StatusBar />}
      bottomBar={bottomBar}
      style={
        {
          '--mobile-screen-inset-top': 'var(--az-space-16xl)',
          '--mobile-screen-inset-bottom': insetBottom,
        } as CSSProperties
      }
    >
      {children}
    </MobileDevice>
  );
}

export interface MobilePlainExampleProps {
  /** The screen: a mobile template. */
  children?: ReactNode;
}

/** A screen on its own, in a frame of the size of the Figma artboard: 402×874, never wider than the canvas. */
export function MobilePlainExample({ children }: MobilePlainExampleProps) {
  return <div className={styles.plain}>{children}</div>;
}

export interface MobileExampleFixtureProps {
  /** A control that is not part of the template, e.g. the button that opens a sheet. */
  children?: ReactNode;
}

/** Centres a fixture control on a screen that Figma draws empty. */
export function MobileExampleFixture({ children }: MobileExampleFixtureProps) {
  return <div className={styles.fixture}>{children}</div>;
}
