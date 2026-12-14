import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import clsx from 'clsx';
import { Logomark } from '../Logo';
import { ProjectStatus } from '../ProjectStatus';
import styles from './FileCover.module.css';

export const fileCoverVariants = ['1', '2'] as const;

export type FileCoverVariant = (typeof fileCoverVariants)[number];

export interface FileCoverProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  /**
   * The layout of the cover (Figma "Type"). `1` centres the project name
   * between a row with the status and the people and a row with the website
   * and the logo. `2` is for one page of a project: the logo at the top, the
   * project name over the name of the page, the status and the people at the
   * bottom.
   */
  variant?: FileCoverVariant;
  /**
   * The name of the project. The 176px title of variant `1`; the line above
   * the title of variant `2`. Defaults to "Project name", as in Figma.
   */
  projectName?: ReactNode;
  /**
   * The name of the page the file holds: the 176px title of variant `2`.
   * Defaults to "Homepage", as in Figma. Variant `1` has no such line.
   */
  pageName?: ReactNode;
  /**
   * The address in the pill at the bottom of variant `1`. Defaults to
   * "atomizedesign.com", as in Figma; pass `null` to leave the pill out.
   * Variant `2` has no such pill.
   */
  website?: ReactNode;
  /**
   * The stage of the project (Figma "Show_project_status"). Defaults to
   * `<ProjectStatus status="experimental" />`; pass another `ProjectStatus`,
   * or `null` to leave it out.
   */
  status?: ReactNode;
  /**
   * The people working on the file: pass an `AvatarGroup` of size `xl`, as
   * Figma draws. Nothing is drawn without it.
   */
  avatars?: ReactNode;
  /**
   * The mark of the brand. Defaults to the placeholder `Logomark`, 80px on
   * variant `1` and 192px on variant `2`; pass your own at that size, or
   * `null` to leave it out.
   */
  logo?: ReactNode;
}

const hasContent = (node: ReactNode) => node !== undefined && node !== null && node !== false && node !== '';

const defaultStatus = <ProjectStatus status="experimental" />;
const defaultLogo: Record<FileCoverVariant, ReactNode> = {
  // 80px, the size Figma overrides the mark to in the footer of variant 1.
  '1': <Logomark variant="placeholder" size="5rem" />,
  '2': <Logomark variant="placeholder" />,
};

/**
 * The cover of a design file — the thumbnail shown in the file browser — with
 * the name of the project, its stage, the people on it and the brand mark.
 * Figma draws it 1728×960; in a narrower container the whole cover scales down.
 */
export const FileCover = forwardRef<HTMLDivElement, FileCoverProps>(function FileCover(
  {
    variant = '1',
    projectName = 'Project name',
    pageName = 'Homepage',
    website = 'atomizedesign.com',
    status = defaultStatus,
    avatars,
    logo,
    className,
    ...rest
  },
  ref,
) {
  // Untyped callers may pass a variant that does not exist: fall back to the default drawing.
  const layout: FileCoverVariant = variant === '2' ? '2' : '1';
  const mark = logo === undefined ? defaultLogo[layout] : logo;
  const people = (
    <>
      {hasContent(status) ? <div className={styles.status}>{status}</div> : null}
      {hasContent(avatars) ? <div className={styles.avatars}>{avatars}</div> : null}
    </>
  );

  return (
    <div
      ref={ref}
      className={clsx(styles.root, layout === '2' ? styles.page : styles.project, className)}
      data-variant={layout}
      {...rest}
    >
      <div className={styles.stage}>
        {layout === '1' ? (
          <>
            <div className={styles.band}>{people}</div>
            <div className={styles.center}>
              <div className={styles.title}>{projectName}</div>
            </div>
            <div className={styles.band}>
              {hasContent(website) ? (
                <div className={styles.website}>
                  <span className={styles.websiteText}>{website}</span>
                </div>
              ) : null}
              {hasContent(mark) ? <div className={styles.logo}>{mark}</div> : null}
            </div>
          </>
        ) : (
          <>
            <div className={styles.center}>
              {hasContent(mark) ? <div className={styles.logo}>{mark}</div> : null}
              <div className={styles.text}>
                <div className={styles.overline}>{projectName}</div>
                <div className={styles.title}>{pageName}</div>
              </div>
            </div>
            <div className={styles.band}>{people}</div>
          </>
        )}
      </div>
    </div>
  );
});
