import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import styles from './ProjectStatus.module.css';

export const projectStatuses = ['in-progress', 'completed', 'deprecated', 'experimental'] as const;

export type ProjectStatusValue = (typeof projectStatuses)[number];

/** The label Figma writes next to each status; used when no `children` are given. */
export const projectStatusLabels: Record<ProjectStatusValue, string> = {
  'in-progress': 'In Progress',
  completed: 'Completed',
  deprecated: 'Deprecated',
  experimental: 'Experimental',
};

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

const statusClass: Record<ProjectStatusValue, string | undefined> = {
  'in-progress': styles.inProgress,
  completed: styles.completed,
  deprecated: styles.deprecated,
  experimental: styles.experimental,
};

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

/**
 * Shows the stage a project is in — in progress, completed, deprecated or
 * experimental — as a large pill with a coloured indicator and a label. It is a
 * static display, not a control and not a live region.
 */
export const ProjectStatus = forwardRef<HTMLSpanElement, ProjectStatusProps>(function ProjectStatus(
  { status = 'in-progress', className, children, ...rest },
  ref,
) {
  return (
    <span
      ref={ref}
      className={clsx(styles.root, statusClass[status], className)}
      data-status={status}
      {...rest}
    >
      <span className={styles.indicator} aria-hidden="true" />
      <span className={styles.text}>{hasContent(children) ? children : projectStatusLabels[status]}</span>
    </span>
  );
});
