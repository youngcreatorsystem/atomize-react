import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { paymentArt } from '../../assets/generated/payment';
import styles from './PaymentMethod.module.css';

export type PaymentMethodName = keyof typeof paymentArt;
export const paymentMethodNames = Object.keys(paymentArt) as PaymentMethodName[];

/** What each mark is called; used as the accessible name unless `label` replaces it. */
export const paymentMethodLabels: Record<PaymentMethodName, string> = {
  'apple-pay': 'Apple Pay',
  'g-pay': 'Google Pay',
  mastercard: 'Mastercard',
  visa: 'Visa',
};

export interface PaymentMethodProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Which payment method, as named in Figma. */
  name: PaymentMethodName;
  /**
   * Accessible name. Defaults to the brand name. Pass an empty string when the
   * name is already written next to the mark, to hide it from assistive tech.
   */
  label?: string;
}

/** The mark of a payment method on a small card, for checkouts and footers. */
export const PaymentMethod = forwardRef<HTMLSpanElement, PaymentMethodProps>(function PaymentMethod(
  { name, label = paymentMethodLabels[name], className, style, ...rest },
  ref,
) {
  const Art = paymentArt[name];
  // Each mark keeps the height Figma draws it at (14 to 18px) inside the same 32px card.
  const art = { '--_art-height': `${Art.box[1] / 16}rem`, ...style } as CSSProperties;
  return (
    <span
      ref={ref}
      className={clsx(styles.root, className)}
      style={art}
      data-method={name}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    >
      <Art className={styles.art} />
    </span>
  );
});
