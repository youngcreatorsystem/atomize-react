import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { StatusLensArt, StatusWifiArt } from '../../assets/generated/mobile';
import styles from './StatusBar.module.css';

export interface StatusBarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * The clock at the start of the bar. Defaults to `"12.27"`, the time Figma
   * writes. It is the only part of the bar that is read as text: the island
   * and the signal, Wi-Fi and battery glyphs are decorative.
   */
  time?: ReactNode;
}

/**
 * The status bar at the top of a phone screen, for device mock-ups: the clock,
 * the camera island and the signal, Wi-Fi and battery glyphs. It is a picture
 * of the system bar: it reports nothing about the real device.
 */
export const StatusBar = forwardRef<HTMLDivElement, StatusBarProps>(function StatusBar(
  { time = '12.27', className, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={clsx(styles.root, className)} {...rest}>
      <span className={styles.time}>{time}</span>
      <span className={styles.island} aria-hidden="true">
        <StatusLensArt className={styles.lens} />
      </span>
      <span className={styles.indicators} aria-hidden="true">
        <span className={styles.connection}>
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </span>
        <StatusWifiArt className={styles.wifi} />
        <span className={styles.battery}>
          <span className={styles.batteryFilled} />
          <span className={styles.batteryEmpty} />
          <span className={styles.batteryCap} />
        </span>
      </span>
    </div>
  );
});
