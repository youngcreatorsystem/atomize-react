import { forwardRef, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { Button } from '../../components/Button';
import { NavIndicator } from '../../components/NavIndicator';
import { MobileScreen } from '../shared/mobile';
import { onboardingBackground } from './images';
import styles from './MobileOnboarding.module.css';

export interface MobileOnboardingProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * URL of the photograph behind the screen. Defaults to the one of the Figma
   * frame (`images.ts`); without one a plain surface is drawn. It is decorative.
   */
  backgroundSrc?: string;
  /** Called when "Get started" is pressed. */
  onGetStarted?: () => void;
}

/**
 * Mobile template, the first screen of an app (Figma "Onboarding"): a
 * photograph that fades into the surface, a centred heading, the position in
 * the sequence, "Get started" and the legal note, all at the bottom.
 */
export const MobileOnboarding = forwardRef<HTMLDivElement, MobileOnboardingProps>(function MobileOnboarding(
  { backgroundSrc = onboardingBackground, onGetStarted, className, ...rest },
  ref,
) {
  return (
    <MobileScreen ref={ref} className={clsx(styles.root, className)} {...rest}>
      <div className={styles.backdrop} aria-hidden="true">
        {backgroundSrc ? <img className={styles.photo} src={backgroundSrc} alt="" /> : null}
      </div>
      <main className={styles.main}>
        <h1 className={styles.title}>{'A simple onboarding \nscreen for a mobile app'}</h1>
        <div className={styles.indicator}>
          <NavIndicator count={3} current={0} label="Step 1 of 3" />
        </div>
        <Button variant="neutral" size="xl" fullWidth onClick={onGetStarted}>
          Get started
        </Button>
        <p className={styles.legal}>
          {'By tapping on "Get Started", you agree to our \nTerms and Privacy Policy.'}
        </p>
      </main>
    </MobileScreen>
  );
});
