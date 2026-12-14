import { forwardRef, useId, useState, type FormEvent, type HTMLAttributes } from 'react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { MobileScreen, MobileScreenHeader, MobileScreenIntro } from '../shared/mobile';
import styles from './MobileUsername.module.css';

/** Figma writes "@" as the value of the field, before the name. */
const PREFIX = '@';

export interface MobileUsernameProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onSubmit'> {
  /** The username the field starts with, without the "@". Figma draws none: only the "@" and the hint. */
  defaultUsername?: string;
  /** Called with the username, without the "@", when the form is submitted with "Continue". */
  onSubmit?: (username: string) => void;
  /** Called when "Skip for now" is pressed. */
  onSkip?: () => void;
  /** Called when the back control is pressed. */
  onBack?: () => void;
}

/**
 * Mobile template, a step of the onboarding flow (Figma "Username"): a
 * heading, the username field and, at the bottom of the screen, "Continue" and
 * "Skip for now".
 */
export const MobileUsername = forwardRef<HTMLDivElement, MobileUsernameProps>(function MobileUsername(
  { defaultUsername = '', onSubmit, onSkip, onBack, ...rest },
  ref,
) {
  const titleId = useId();
  const descriptionId = useId();
  const [value, setValue] = useState(PREFIX + defaultUsername);
  const username = value.startsWith(PREFIX) ? value.slice(PREFIX.length) : value;
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(username.trim());
  };
  return (
    <MobileScreen ref={ref} {...rest}>
      <MobileScreenHeader onBack={onBack} />
      <main className={styles.main}>
        <MobileScreenIntro
          title="Set a username"
          titleId={titleId}
          description="Pick a unique username. You can update it anytime in settings."
          descriptionId={descriptionId}
        />
        <form className={styles.form} aria-labelledby={titleId} onSubmit={handleSubmit}>
          <div className={styles.field}>
            {/*
             * Figma draws the "@" as the value and "username" as the secondary
             * text after it. The hint is shown until a name is typed. No label
             * is drawn: the heading of the screen names the field.
             */}
            <Input
              size="xl"
              surface="dark"
              name="username"
              autoComplete="username"
              autoCapitalize="none"
              spellCheck={false}
              value={value}
              onValueChange={setValue}
              secondaryText={username === '' ? 'username' : undefined}
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
            />
          </div>
          <div className={styles.actions}>
            <Button type="submit" variant="neutral" size="xl" fullWidth>
              Continue
            </Button>
            <Button variant="secondary" size="xl" fullWidth onClick={onSkip}>
              Skip for now
            </Button>
          </div>
        </form>
      </main>
    </MobileScreen>
  );
});
