import { type HTMLAttributes } from 'react';
/**
 * ModalDragger has no props of its own: it takes the native attributes of a
 * `<span>`, without children.
 */
export type ModalDraggerProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'>;
/**
 * The small pill at the top of a mobile sheet or modal that hints it can be
 * dragged. It is only the mark: it is decorative, hidden from assistive tech,
 * and does not drag anything by itself.
 */
export declare const ModalDragger: import("react").ForwardRefExoticComponent<ModalDraggerProps & import("react").RefAttributes<HTMLSpanElement>>;
