import { type HTMLAttributes, type ReactNode } from 'react';
export declare const featureIconVariants: readonly ["primary", "primary-light", "primary-flat", "secondary", "tertiary", "quaternary", "neutral"];
export declare const featureIconSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export type FeatureIconVariant = (typeof featureIconVariants)[number];
export type FeatureIconSize = (typeof featureIconSizes)[number];
export interface FeatureIconProps extends HTMLAttributes<HTMLSpanElement> {
    /** Visual emphasis of the container and colour of the icon (Figma "Type"). */
    variant?: FeatureIconVariant;
    /** Side of the square, with the radius and the icon size that follow it. */
    size?: FeatureIconSize;
    /**
     * The icon; pass an `Icon*` component, sized and coloured by the container.
     * It is decorative unless the icon is given a `label`.
     */
    children?: ReactNode;
}
/**
 * An icon in a decorated square, to mark a feature, a section or the subject
 * of a message. Seven levels of emphasis and five sizes; it is not interactive.
 */
export declare const FeatureIcon: import("react").ForwardRefExoticComponent<FeatureIconProps & import("react").RefAttributes<HTMLSpanElement>>;
