import { type HTMLAttributes, type ReactNode } from 'react';
export declare const projectStatuses: readonly ["in-progress", "completed", "deprecated", "experimental"];
export type ProjectStatusValue = (typeof projectStatuses)[number];
/** The label Figma writes next to each status; used when no `children` are given. */
export declare const projectStatusLabels: Record<ProjectStatusValue, string>;
export interface ProjectStatusProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
    /**
     * Stage of the project (Figma "status"). Picks the colour of the indicator:
     * warning for `in-progress`, success for `completed`, danger for `deprecated`,
     * a multicolour gradient for `experimental`.
     */
    status?: ProjectStatusValue;
    /**
     * Label shown next to the indicator. Defaults to the Figma label of the status
     * ("In Progress", "Completed", "Deprecated", "Experimental"); pass your own to
     * translate or reword it. The label is what assistive technology reads: the
     * coloured indicator is decorative.
     */
    children?: ReactNode;
}
/**
 * Shows the stage a project is in — in progress, completed, deprecated or
 * experimental — as a large pill with a coloured indicator and a label. It is a
 * static display, not a control and not a live region.
 */
export declare const ProjectStatus: import("react").ForwardRefExoticComponent<ProjectStatusProps & import("react").RefAttributes<HTMLSpanElement>>;
