import { type HTMLAttributes } from 'react';
import { type QRCodeErrorCorrection } from './matrix';
export declare const qrCodeVariants: readonly ["square", "round"];
export type QRCodeVariant = (typeof qrCodeVariants)[number];
export declare const qrCodeErrorCorrections: readonly ["L", "M", "Q", "H"];
export type { QRCodeErrorCorrection };
export interface QRCodeProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /** What the code contains: a URL, a wallet address, any text. */
    value: string;
    /** Accessible name, e.g. "QR code to pay invoice 42". The value itself is not announced. */
    label: string;
    /**
     * How modules are drawn: plain squares, or dots with rounded corner markers.
     * @default 'square'
     */
    variant?: QRCodeVariant;
    /**
     * Width and height, margin included. A number is treated as px.
     * @default 128px
     */
    size?: number | string;
    /**
     * How much of the code can be damaged or covered and still be read: L 7%, M 15%, Q 25%, H 30%.
     * Higher levels make the code denser.
     * @default 'M'
     */
    errorCorrection?: QRCodeErrorCorrection;
}
/**
 * A QR code for `value`, drawn in the text colour of the theme.
 * Throws a RangeError if the value is too long for a QR code at the chosen error correction.
 */
export declare const QRCode: import("react").ForwardRefExoticComponent<QRCodeProps & import("react").RefAttributes<HTMLSpanElement>>;
