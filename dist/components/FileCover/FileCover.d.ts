import { type HTMLAttributes, type ReactNode } from 'react';
export declare const fileCoverVariants: readonly ["1", "2"];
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
/**
 * The cover of a design file — the thumbnail shown in the file browser — with
 * the name of the project, its stage, the people on it and the brand mark.
 * Figma draws it 1728×960; in a narrower container the whole cover scales down.
 */
export declare const FileCover: import("react").ForwardRefExoticComponent<FileCoverProps & import("react").RefAttributes<HTMLDivElement>>;
