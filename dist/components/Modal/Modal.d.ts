import { type ComponentPropsWithoutRef, type HTMLAttributes, type MouseEventHandler, type ReactNode } from 'react';
import { Dialog } from 'radix-ui';
import { type ScrollerProps } from '../Scroller';
export declare const modalSizes: readonly ["compact", "large"];
export declare const modalLayouts: readonly ["auto", "desktop", "mobile"];
export declare const modalHeaderSpacings: readonly ["compact", "large"];
export declare const modalTitleSizes: readonly ["sm", "md", "lg"];
export declare const modalActionsVariants: readonly ["horizontal-ctas", "vertical-ctas", "cta-group"];
export type ModalSize = (typeof modalSizes)[number];
export type ModalLayout = (typeof modalLayouts)[number];
export type ModalHeaderSpacing = (typeof modalHeaderSpacings)[number];
export type ModalTitleSize = (typeof modalTitleSizes)[number];
export type ModalActionsVariant = (typeof modalActionsVariants)[number];
export interface ModalProps {
    /** Whether the modal is open. With it the modal is controlled: update it from `onOpenChange`. */
    open?: boolean;
    /** Whether the modal starts open, when it manages its own state. */
    defaultOpen?: boolean;
    /**
     * Called when the modal asks to open or close: the trigger, the close
     * button, a `Modal.Close`, Escape or a press outside.
     */
    onOpenChange?: (open: boolean) => void;
    /** `Modal.Trigger` and `Modal.Content`. */
    children?: ReactNode;
}
export interface ModalTriggerProps extends ComponentPropsWithoutRef<'button'> {
    /**
     * Render the single child element instead of a plain `<button>`, giving it
     * the trigger behaviour: `<Modal.Trigger asChild><Button>Open</Button></Modal.Trigger>`.
     */
    asChild?: boolean;
}
/** The control that opens the modal. Focus returns to it when the modal closes. */
export declare const ModalTrigger: import("react").ForwardRefExoticComponent<ModalTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface ModalCloseProps extends ComponentPropsWithoutRef<'button'> {
    /**
     * Render the single child element instead of a plain `<button>`, giving it
     * the closing behaviour: `<Modal.Close asChild><Button variant="secondary">Cancel</Button></Modal.Close>`.
     */
    asChild?: boolean;
}
/** Closes the modal when pressed. Wrap the action that dismisses it, usually a `Button` with `asChild`. */
export declare const ModalClose: import("react").ForwardRefExoticComponent<ModalCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
export interface ModalContentProps extends Omit<ComponentPropsWithoutRef<typeof Dialog.Content>, 'asChild'> {
    /**
     * Radius and elevation of the panel, the padding of the body and the
     * spacing of the header (Figma "Size").
     */
    size?: ModalSize;
    /**
     * How the modal is presented: `desktop` is a panel in the middle of the
     * viewport, `mobile` a sheet attached to its bottom edge, with the dragger in
     * the header. `auto` is the sheet below the tablet breakpoint (768px) and the
     * panel from there up.
     */
    layout?: ModalLayout;
    /** Element the modal is rendered into. Defaults to `document.body`. */
    container?: Element | DocumentFragment | null;
    /**
     * The parts of the modal: `Modal.Header`, `Modal.Body`, `Modal.Actions`.
     * A `Modal.Title` is required, in the header or on its own; hide it with
     * `visuallyHidden` when the design shows none.
     */
    children?: ReactNode;
}
/**
 * The modal itself, rendered in a portal over the dimmed page while the modal
 * is open. It takes the dialog role and is named by its `Modal.Title` and
 * described by its `Modal.Description`.
 */
export declare const ModalContent: import("react").ForwardRefExoticComponent<ModalContentProps & import("react").RefAttributes<HTMLDivElement>>;
export interface ModalHeaderProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * Paddings, the size of the icon and of the back button, and the type scale
     * of the title. Defaults to the `size` of the `Modal.Content` around it.
     */
    spacing?: ModalHeaderSpacing;
    /** Icon shown above the title, in a decorated square. Pass an `Icon*` component; it is decorative. */
    icon?: ReactNode;
    /**
     * Called when the back button is pressed. Passing it shows the button, at
     * the start of the header: use it for the previous step of a flow.
     */
    onBack?: MouseEventHandler<HTMLButtonElement>;
    /** Label of the back button. */
    backLabel?: ReactNode;
    /** Shows the button that closes the modal, at the end of the header. */
    closeButton?: boolean;
    /** Accessible name of the close button, which shows only an icon. */
    closeLabel?: string;
    /** `Modal.Title` and, optionally, `Modal.Description`. */
    children?: ReactNode;
}
/**
 * The top of a modal: title and description, centred, with an optional icon
 * above them, a back button and the close button. On a mobile sheet it also
 * carries the dragger.
 */
export declare const ModalHeader: import("react").ForwardRefExoticComponent<ModalHeaderProps & import("react").RefAttributes<HTMLDivElement>>;
interface ModalTitleBaseProps extends HTMLAttributes<HTMLHeadingElement> {
    /**
     * Keeps the title for assistive technology and hides it from the screen.
     * A modal always needs a title: use this when the design shows none.
     */
    visuallyHidden?: boolean;
    /** The name of the modal. */
    children?: ReactNode;
}
interface ModalTitleMediumProps extends ModalTitleBaseProps {
    /** Type scale of the title (Figma "Heading_sm", "Heading_md", "Heading_lg"); it also follows the header spacing. */
    size?: 'md';
    /** Icon before the text, in the brand colour. Figma draws it for the `md` title only. */
    icon?: ReactNode;
}
interface ModalTitleOtherProps extends ModalTitleBaseProps {
    size: 'sm' | 'lg';
    icon?: never;
}
export type ModalTitleProps = ModalTitleMediumProps | ModalTitleOtherProps;
/**
 * The heading that names the modal for everyone, assistive technology
 * included. Every modal needs one; it usually sits in the `Modal.Header`.
 */
export declare const ModalTitle: import("react").ForwardRefExoticComponent<ModalTitleProps & import("react").RefAttributes<HTMLHeadingElement>>;
export interface ModalDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {
    /** A link after the text, e.g. "Learn more". Pass a `Link`; Figma draws it `secondary`, size `md`. */
    link?: ReactNode;
    /** Keeps the description for assistive technology and hides it from the screen. */
    visuallyHidden?: boolean;
    /** A sentence or two that explain the modal. Announced with the title when the modal opens. */
    children?: ReactNode;
}
/** The quieter text under the title. Optional; when present it describes the modal to assistive technology. */
export declare const ModalDescription: import("react").ForwardRefExoticComponent<ModalDescriptionProps & import("react").RefAttributes<HTMLParagraphElement>>;
export interface ModalBodyProps extends Omit<ScrollerProps, 'orientation' | 'focusable'> {
    /**
     * The content of the modal. It is not laid out for you: the body only gives
     * it the paddings and the text style Figma draws (small, quiet, centred).
     */
    children?: ReactNode;
}
/**
 * The content area of a modal. When the content is taller than the room the
 * viewport leaves, the body scrolls inside the modal, with the Atomize
 * scrollbar, while header and actions stay in place.
 */
export declare const ModalBody: import("react").ForwardRefExoticComponent<ModalBodyProps & import("react").RefAttributes<HTMLDivElement>>;
interface ModalActionsBaseProps extends HTMLAttributes<HTMLDivElement> {
    /**
     * The buttons. With `cta-group` they are the group at the end of the row.
     * In the reading order Figma draws: the main action first when stacked
     * (`horizontal-ctas`), last when side by side.
     */
    children?: ReactNode;
}
interface ModalActionsCtasProps extends ModalActionsBaseProps {
    /**
     * Arrangement of the buttons (Figma "Type" and its layouts, with the Figma
     * names): `vertical-ctas` puts them side by side, sharing the width equally;
     * `horizontal-ctas` stacks them, each as wide as the modal; `cta-group`
     * keeps them at their own width, in a group at the start (`left`) and one at
     * the end (`children`).
     */
    variant?: 'horizontal-ctas' | 'vertical-ctas';
    /** A short note under the buttons. */
    description?: ReactNode;
    /** A link after the note. Pass a `Link`; Figma draws it `secondary`, size `sm`. */
    link?: ReactNode;
    left?: never;
}
interface ModalActionsGroupProps extends ModalActionsBaseProps {
    variant: 'cta-group';
    /** Lower-emphasis actions at the start of the row: a tertiary `Button`, a `Link`. */
    left?: ReactNode;
    description?: never;
    link?: never;
}
export type ModalActionsProps = ModalActionsCtasProps | ModalActionsGroupProps;
/** The bottom of a modal: the buttons that answer it, in one of three arrangements. */
export declare const ModalActions: import("react").ForwardRefExoticComponent<ModalActionsProps & import("react").RefAttributes<HTMLDivElement>>;
export declare const Modal: (({ open, defaultOpen, onOpenChange, children }: ModalProps) => import("react").JSX.Element) & {
    Trigger: import("react").ForwardRefExoticComponent<ModalTriggerProps & import("react").RefAttributes<HTMLButtonElement>>;
    Content: import("react").ForwardRefExoticComponent<ModalContentProps & import("react").RefAttributes<HTMLDivElement>>;
    Header: import("react").ForwardRefExoticComponent<ModalHeaderProps & import("react").RefAttributes<HTMLDivElement>>;
    Title: import("react").ForwardRefExoticComponent<ModalTitleProps & import("react").RefAttributes<HTMLHeadingElement>>;
    Description: import("react").ForwardRefExoticComponent<ModalDescriptionProps & import("react").RefAttributes<HTMLParagraphElement>>;
    Body: import("react").ForwardRefExoticComponent<ModalBodyProps & import("react").RefAttributes<HTMLDivElement>>;
    Actions: import("react").ForwardRefExoticComponent<ModalActionsProps & import("react").RefAttributes<HTMLDivElement>>;
    Close: import("react").ForwardRefExoticComponent<ModalCloseProps & import("react").RefAttributes<HTMLButtonElement>>;
};
export {};
