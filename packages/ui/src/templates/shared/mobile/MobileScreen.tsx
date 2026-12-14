import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { FeatureIcon } from '../../../components/FeatureIcon';
import { IconChevronLeft } from '../../../icons';
import styles from './MobileScreen.module.css';

export interface MobileScreenProps extends HTMLAttributes<HTMLDivElement> {
  /** The landmarks of the screen: a `MobileScreenHeader`, a `<main>`, a navigation. */
  children?: ReactNode;
}

/**
 * The root of a mobile template: the phone screen, as wide as what it is put
 * in and at least as tall, on the kit's `Surface/s1`.
 *
 * It keeps its content clear of what the device lays over the display: the
 * safe-area insets of a real phone, or — in a mock-up, where there are none —
 * the lengths given in `--mobile-screen-inset-top` and
 * `--mobile-screen-inset-bottom` by whatever frames the screen.
 */
export const MobileScreen = forwardRef<HTMLDivElement, MobileScreenProps>(function MobileScreen(
  { className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={clsx(styles.screen, className)} {...rest}>
      {children}
    </div>
  );
});

export interface MobileScreenHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Called when the back control is pressed. */
  onBack?: () => void;
  /** Accessible name of the back control, which shows only a chevron. */
  backLabel?: string;
}

/**
 * The row at the top of a step of a flow: the back control Figma draws as a
 * `Feature_icon` (secondary, sm) holding a chevron.
 */
export const MobileScreenHeader = forwardRef<HTMLElement, MobileScreenHeaderProps>(
  function MobileScreenHeader({ onBack, backLabel = 'Back', className, ...rest }, ref) {
    return (
      <header ref={ref} className={clsx(styles.header, className)} {...rest}>
        {/* FeatureIcon is not interactive: the button around it is the control. */}
        <button type="button" className={styles.back} aria-label={backLabel} onClick={onBack}>
          <FeatureIcon variant="secondary" size="sm">
            <IconChevronLeft />
          </FeatureIcon>
        </button>
      </header>
    );
  },
);

export interface MobileScreenIntroProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** The heading of the screen: its `<h1>`. Line breaks in a string are kept, as Figma writes them. */
  title: ReactNode;
  /** `id` of the heading, to name a form or a field after it. */
  titleId?: string;
  /** The quieter sentence under the heading. */
  description?: ReactNode;
  /** `id` of the description, to describe a field with it. */
  descriptionId?: string;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/** The heading of a step and the sentence that explains it. */
export const MobileScreenIntro = forwardRef<HTMLDivElement, MobileScreenIntroProps>(
  function MobileScreenIntro({ title, titleId, description, descriptionId, className, ...rest }, ref) {
    return (
      <div ref={ref} className={clsx(styles.intro, className)} {...rest}>
        <h1 id={titleId} className={styles.title}>
          {title}
        </h1>
        {hasContent(description) ? (
          <p id={descriptionId} className={styles.description}>
            {description}
          </p>
        ) : null}
      </div>
    );
  },
);
