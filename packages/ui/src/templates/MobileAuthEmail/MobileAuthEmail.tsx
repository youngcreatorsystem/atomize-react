import { forwardRef, useId, type FormEvent, type HTMLAttributes } from 'react';
import { Button } from '../../components/Button';
import { Input } from '../../components/Input';
import { Link } from '../../components/Link';
import { MobileScreen, MobileScreenHeader, MobileScreenIntro } from '../shared/mobile';
import styles from './MobileAuthEmail.module.css';

export interface MobileAuthEmailProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onSubmit'> {
  /** The address the field starts with. Figma draws the field filled; pass `""` for an empty one. */
  defaultEmail?: string;
  /** Called with the address when the form is submitted with "Continue". */
  onSubmit?: (email: string) => void;
  /** Called when the back control is pressed. */
  onBack?: () => void;
  /** Where "Got a referral code?" leads. Figma draws the link, not its destination. */
  referralHref?: string;
}

/**
 * Mobile template, first step of the authentication flow (Figma "Authentication
 * - Email"): a heading, the e-mail field, "Continue" and the referral link.
 * The next step is `MobileAuthCode`.
 */
export const MobileAuthEmail = forwardRef<HTMLDivElement, MobileAuthEmailProps>(function MobileAuthEmail(
  { defaultEmail = 'youremail***@gmail.com', onSubmit, onBack, referralHref = '#referral-code', ...rest },
  ref,
) {
  const titleId = useId();
  const descriptionId = useId();
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(String(new FormData(event.currentTarget).get('email') ?? ''));
  };
  return (
    <MobileScreen ref={ref} {...rest}>
      <MobileScreenHeader onBack={onBack} />
      <main className={styles.main}>
        <MobileScreenIntro
          title={'Enter your email \naddress'}
          titleId={titleId}
          description="We will send you a verification code"
          descriptionId={descriptionId}
        />
        <form className={styles.form} aria-labelledby={titleId} onSubmit={handleSubmit}>
          {/* Figma draws no label: the heading of the screen names the field. */}
          <Input
            size="xl"
            surface="dark"
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            required
            defaultValue={defaultEmail}
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
          />
          <Button type="submit" variant="neutral" size="xl" fullWidth>
            Continue
          </Button>
          <p className={styles.referral}>
            <Link variant="secondary" size="md" href={referralHref}>
              Got a referral code? (optional)
            </Link>
          </p>
        </form>
      </main>
    </MobileScreen>
  );
});
