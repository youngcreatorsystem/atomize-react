import { forwardRef, useState, type HTMLAttributes } from 'react';
import { Button } from '../../components/Button';
import { Toggle } from '../../components/Toggle';
import { IconFaceId } from '../../icons';
import { MobileScreen, MobileScreenHeader, MobileScreenIntro } from '../shared/mobile';
import styles from './MobileAddBiometrics.module.css';

export interface MobileAddBiometricsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Whether the switch starts on. Figma draws it on. */
  defaultEnabled?: boolean;
  /** Called with the new state when the switch is flipped. */
  onEnabledChange?: (enabled: boolean) => void;
  /** Called with the state of the switch when "Next" is pressed. */
  onNext?: (enabled: boolean) => void;
  /** Called when the back control is pressed. */
  onBack?: () => void;
}

/**
 * Mobile template, a step of the onboarding flow (Figma "Add Biometrics"): a
 * heading and, at the bottom of the screen, the card with the biometrics
 * switch and "Next".
 */
export const MobileAddBiometrics = forwardRef<HTMLDivElement, MobileAddBiometricsProps>(
  function MobileAddBiometrics({ defaultEnabled = true, onEnabledChange, onNext, onBack, ...rest }, ref) {
    const [enabled, setEnabled] = useState(defaultEnabled);
    const handleEnabledChange = (next: boolean) => {
      setEnabled(next);
      onEnabledChange?.(next);
    };
    return (
      <MobileScreen ref={ref} {...rest}>
        <MobileScreenHeader onBack={onBack} />
        <main className={styles.main}>
          <MobileScreenIntro
            title={'Secure your account\nwith Biometrics'}
            description="Enable biometric protection so only you can unlock this app."
          />
          <div className={styles.bottom}>
            <div className={styles.card}>
              {/* The whole row is the label of the switch: pressing it anywhere flips it. */}
              <label className={styles.row}>
                <span className={styles.icon}>
                  <IconFaceId />
                </span>
                <span className={styles.setting}>
                  <span className={styles.text}>Unlock using phone biometrics</span>
                  <Toggle
                    size="mobile"
                    name="biometrics"
                    checked={enabled}
                    onCheckedChange={handleEnabledChange}
                  />
                </span>
              </label>
            </div>
            <Button variant="primary" size="xl" fullWidth onClick={() => onNext?.(enabled)}>
              Next
            </Button>
          </div>
        </main>
      </MobileScreen>
    );
  },
);
