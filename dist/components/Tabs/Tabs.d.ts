import { type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
export declare const tabsSizes: readonly ["xs", "sm", "md", "lg", "xl"];
export declare const tabsActivationModes: readonly ["automatic", "manual"];
export type TabsSize = (typeof tabsSizes)[number];
export type TabsActivationMode = (typeof tabsActivationModes)[number];
export interface TabsProps extends Omit<HTMLAttributes<HTMLDivElement>, 'defaultValue' | 'dir'> {
    /** Height, spacing, icon size and type scale of the tab list. */
    size?: TabsSize;
    /** Value of the selected tab, when controlled. Use with `onValueChange`. */
    value?: string;
    /** Value of the tab selected at first, when uncontrolled. */
    defaultValue?: string;
    /** Called with the value of the tab the user selects. */
    onValueChange?: (value: string) => void;
    /**
     * `automatic` selects a tab as soon as the arrow keys focus it; `manual`
     * waits for Enter or Space. Use `manual` when showing a panel is expensive.
     */
    activationMode?: TabsActivationMode;
    /** Reading direction, for arrow-key navigation. Inherited from the document by default. */
    dir?: 'ltr' | 'rtl';
    /** A `Tabs.List` and one `Tabs.Panel` per tab. */
    children?: ReactNode;
}
export interface TabsListProps extends HTMLAttributes<HTMLDivElement> {
    /** Whether arrow-key navigation wraps from the last tab to the first. */
    loop?: boolean;
    /** The `Tabs.Tab` elements. */
    children?: ReactNode;
}
export interface TabsTabProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'children'> {
    /** Links the tab to the `Tabs.Panel` with the same value. */
    value: string;
    /** Primary label. */
    children?: ReactNode;
    /** Quieter text shown after the label, e.g. a count. */
    secondaryText?: ReactNode;
    /** Icon before the label. Sized by the tabs; pass an `Icon*` component. */
    leftIcon?: ReactNode;
    /** Icon after the label. */
    rightIcon?: ReactNode;
    /** URL of a round image shown before the label (avatar, token logo…). */
    imageSrc?: string;
}
export interface TabsPanelProps extends HTMLAttributes<HTMLDivElement> {
    /** Links the panel to the `Tabs.Tab` with the same value. */
    value: string;
    /**
     * Keeps the panel in the DOM while its tab is not selected (it stays
     * hidden), e.g. to preserve the state of a form inside it.
     */
    forceMount?: boolean;
    /** Content shown while the tab is selected. */
    children?: ReactNode;
}
/** The row of tabs. Name it with `aria-label` or `aria-labelledby`. */
export declare const TabsList: import("react").ForwardRefExoticComponent<TabsListProps & import("react").RefAttributes<HTMLDivElement>>;
/** One tab of a `Tabs.List`. Selecting it shows the panel with the same value. */
export declare const TabsTab: import("react").ForwardRefExoticComponent<TabsTabProps & import("react").RefAttributes<HTMLButtonElement>>;
/** The content of one tab. Only the panel of the selected tab is rendered. */
export declare const TabsPanel: import("react").ForwardRefExoticComponent<TabsPanelProps & import("react").RefAttributes<HTMLDivElement>>;
/**
 * Switches between panels of related content with a row of tabs. The arrow
 * keys move between tabs, Home and End jump to the first and the last, and Tab
 * moves into the selected panel.
 */
export declare const Tabs: import("react").ForwardRefExoticComponent<TabsProps & import("react").RefAttributes<HTMLDivElement>> & {
    List: import("react").ForwardRefExoticComponent<TabsListProps & import("react").RefAttributes<HTMLDivElement>>;
    Tab: import("react").ForwardRefExoticComponent<TabsTabProps & import("react").RefAttributes<HTMLButtonElement>>;
    Panel: import("react").ForwardRefExoticComponent<TabsPanelProps & import("react").RefAttributes<HTMLDivElement>>;
};
