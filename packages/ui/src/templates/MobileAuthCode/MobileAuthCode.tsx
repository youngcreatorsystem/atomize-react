import { forwardRef, useId, type FormEvent, type HTMLAttributes } from 'react';
import { Button } from '../../components/Button';
import { Link } from '../../components/Link';
import { OtpField } from '../../components/OtpField';
import { MobileScreen, MobileScreenHeader, MobileScreenIntro } from '../shared/mobile';
import styles from './MobileAuthCode.module.css';

/** Figma asks for "the 6 digit code". */
const CODE_LENGTH = 6;

export interface MobileAuthCodeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'onSubmit'> {
  /** The address the code was sent to, shown under the heading. */
  email?: string;
  /** The digits the field starts with. Figma draws the code entered; pass `""` for empty cells. */
  defaultCode?: string;
  /** Called with the code when the form is submitted with "Continue". */
  onSubmit?: (code: string) => void;
  /** Called when "Resend code" is pressed. */
  onResend?: () => void;
  /** Called when the back control is pressed. */
  onBack?: () => void;
  /** Where "Got a referral code?" leads. Figma draws the link, not its destination. */
  referralHref?: string;
}

/**
 * Mobile template, second step of the authentication flow (Figma
 * "Authentication - Code entered"): a heading, the six cells of the code,
 * "Resend code", "Continue" and the referral link. It follows `MobileAuthEmail`.
 */
export const MobileAuthCode = forwardRef<HTMLDivElement, MobileAuthCodeProps>(function MobileAuthCode(
  {
    email = 'youremail***@gmail.com',
    defaultCode = '852330',
    onSubmit,
    onResend,
    onBack,
    referralHref = '#referral-code',
    ...rest
  },
  ref,
) {
  const titleId = useId();
  const descriptionId = useId();
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.(String(new FormData(event.currentTarget).get('code') ?? ''));
  };
  return (
    <MobileScreen ref={ref} {...rest}>
      <MobileScreenHeader onBack={onBack} />
      <main className={styles.main}>
        <MobileScreenIntro
          title={`Enter the ${CODE_LENGTH} digit code`}
          titleId={titleId}
          description={`We’ve sent to ${email}`}
          descriptionId={descriptionId}
        />
        <form className={styles.form} aria-labelledby={titleId} onSubmit={handleSubmit}>
          <div className={styles.code}>
            {/* Figma draws no label: the heading of the screen names the group of cells. */}
            <OtpField
              length={CODE_LENGTH}
              size="lg"
              surface="dark"
              separator={false}
              name="code"
              required
              defaultValue={defaultCode}
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
            />
            <button type="button" className={styles.resend} onClick={onResend}>
              Resend code
            </button>
          </div>
          <div className={styles.actions}>
            <Button type="submit" variant="neutral" size="xl" fullWidth>
              Continue
            </Button>
            <p className={styles.referral}>
              <Link variant="secondary" size="md" href={referralHref}>
                Got a referral code? (optional)
              </Link>
            </p>
          </div>
        </form>
      </main>
    </MobileScreen>
  );
});
