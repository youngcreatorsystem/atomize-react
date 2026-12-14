import type { ComponentType, ReactNode } from 'react';

/** Atomic Design level a story file belongs to. Drives the explorer navigation. */
export type Level = 'atoms' | 'molecules' | 'organisms' | 'templates';

export type Control =
  | { type: 'select'; options: readonly string[]; description?: string }
  | { type: 'radio'; options: readonly string[]; description?: string }
  | { type: 'boolean'; description?: string }
  | { type: 'text'; description?: string }
  | { type: 'number'; min?: number; max?: number; step?: number; description?: string }
  /** Picks an icon from the generated set; the story receives a rendered element. */
  | { type: 'icon'; description?: string };

/** Loose bag of arg values edited from the Controls panel. */
export type Args = Record<string, unknown>;

export interface Story<P> {
  /** Shown in the navigation and used in the URL. */
  name: string;
  /** One line shown above the canvas in Docs. */
  description?: string;
  /** Args merged over the file-level defaults. */
  args?: Partial<P> & Args;
  /** Custom render. Defaults to `<Component {...args} />`. */
  render?: (args: P & Args) => ReactNode;
  /** Canvas layout: centred (default), padded block, or edge-to-edge. */
  layout?: 'centered' | 'padded' | 'fullscreen';
  /** Hide the Controls panel for showcase stories that ignore args. */
  controls?: false;
}

export interface StoryFile<P = Record<string, unknown>> {
  /** Display name, e.g. "Button". */
  title: string;
  level: Level;
  component: ComponentType<P>;
  /** Short description for the Docs tab. */
  description?: string;
  /** Usage guidance rendered as paragraphs in Docs. */
  usage?: string[];
  /** Where the component lives in the Figma kit. */
  figma?: { page: string; components: string[] };
  /** Default args for every story. */
  args?: Partial<P> & Args;
  /** Controls keyed by prop name. Props without a control are not editable. */
  controls?: Record<string, Control>;
  stories: Story<P>[];
}

/** Identity helper that gives story files full type inference. */
export function defineStories<P>(file: StoryFile<P>): StoryFile<P> {
  return file;
}

export const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export { Labeled, Row, Stack } from './layout';
