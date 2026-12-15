import { type HTMLAttributes } from 'react';
import { paymentArt } from '../../assets/generated/payment';
export type PaymentMethodName = keyof typeof paymentArt;
export declare const paymentMethodNames: PaymentMethodName[];
/** What each mark is called; used as the accessible name unless `label` replaces it. */
export declare const paymentMethodLabels: Record<PaymentMethodName, string>;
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
export declare const PaymentMethod: import("react").ForwardRefExoticComponent<PaymentMethodProps & import("react").RefAttributes<HTMLSpanElement>>;
