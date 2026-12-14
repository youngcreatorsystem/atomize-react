import type { ExplorerState } from './state';

export interface A11yNode {
  target: string;
  html: string;
  summary: string;
}
export interface A11yIssue {
  id: string;
  impact: 'minor' | 'moderate' | 'serious' | 'critical' | null;
  help: string;
  helpUrl: string;
  nodes: A11yNode[];
}
/** Contrast the explorer measured itself where axe could not decide. */
export interface A11yContrast {
  target: string;
  html: string;
  ratio: number;
  /** WCAG AA threshold for this text: 4.5, or 3 for large text. */
  required: number;
  pass: boolean;
}
export interface A11yReport {
  path: string;
  violations: A11yIssue[];
  contrast: A11yContrast[];
  /** Checks axe could not decide on its own; they need a human look. */
  incomplete: A11yIssue[];
  passes: number;
}

/** Shell → preview iframe. */
export type ToPreview =
  { type: 'az:state'; state: ExplorerState } | { type: 'az:highlight'; selector: string | null };

/** Preview iframe → shell. */
export type FromPreview =
  | { type: 'az:ready' }
  | { type: 'az:height'; height: number }
  | { type: 'az:a11y'; report: A11yReport }
  | { type: 'az:a11y-error'; path: string; message: string };
