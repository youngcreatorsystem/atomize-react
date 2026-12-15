export type QRCodeErrorCorrection = 'L' | 'M' | 'Q' | 'H';
/** A QR symbol as rows of modules, `true` for dark. No quiet zone. */
export type QRMatrix = readonly (readonly boolean[])[];
/** Encodes a value. Throws a RangeError when the value does not fit in a QR code. */
export declare function toMatrix(value: string, errorCorrection: QRCodeErrorCorrection): QRMatrix;
export declare const finderOrigins: (size: number) => readonly (readonly [number, number])[];
/** Figma "Type=square": every dark module is a square; runs on a row are merged. */
export declare function squarePath(matrix: QRMatrix): string;
/** Figma "Type=round": dots for the modules, rounded squares for the finder patterns. Fill rule: evenodd. */
export declare function roundPath(matrix: QRMatrix): string;
