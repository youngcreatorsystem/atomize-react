import { slug, type Control, type Level, type Story, type StoryFile } from '@atomize/story';
import type { ArgValue } from './state';

// Story files are typed per component; the explorer treats them generically.
/* eslint-disable @typescript-eslint/no-explicit-any */
export type AnyStoryFile = StoryFile<any>;
export type AnyStory = Story<any>;
/* eslint-enable @typescript-eslint/no-explicit-any */

export interface StoryEntry {
  id: string;
  name: string;
  story: AnyStory;
}
export interface ComponentEntry {
  id: string;
  /** Path of the story file inside the library, for "edit this" links. */
  source: string;
  file: AnyStoryFile;
  stories: StoryEntry[];
}

const modules = import.meta.glob<{ default: AnyStoryFile }>('../../../packages/ui/src/**/*.stories.tsx', {
  eager: true,
});

export const components: ComponentEntry[] = Object.entries(modules)
  .map(([path, mod]) => {
    const file = mod.default;
    const id = `${file.level}-${slug(file.title)}`;
    return {
      id,
      source: path.replace(/^(\.\.\/)+/, ''),
      file,
      stories: file.stories.map((story) => ({ id: `${id}--${slug(story.name)}`, name: story.name, story })),
    };
  })
  .sort((a, b) => a.file.title.localeCompare(b.file.title));

export const levels: readonly { id: Level; label: string; blurb: string }[] = [
  { id: 'atoms', label: 'Atoms', blurb: 'Indivisible building blocks.' },
  { id: 'molecules', label: 'Molecules', blurb: 'Small groups of atoms with one job.' },
  { id: 'organisms', label: 'Organisms', blurb: 'Self-contained sections of an interface.' },
  { id: 'templates', label: 'Templates', blurb: 'Full screens composed from organisms.' },
];

export const tokenPages = [
  { id: 'tokens-colors', title: 'Colors' },
  { id: 'tokens-typography', title: 'Typography' },
  { id: 'tokens-spacing', title: 'Spacing & sizing' },
  { id: 'tokens-radius', title: 'Radius' },
  { id: 'tokens-effects', title: 'Effects' },
  { id: 'tokens-motion', title: 'Motion' },
  { id: 'tokens-icons', title: 'Icons' },
  { id: 'tokens-breakpoints', title: 'Breakpoints' },
] as const;
export type TokenPageId = (typeof tokenPages)[number]['id'];

export type Target =
  | { kind: 'story'; component: ComponentEntry; entry: StoryEntry }
  | { kind: 'tokens'; page: (typeof tokenPages)[number] };

export function resolve(path: string): Target | undefined {
  const page = tokenPages.find((p) => p.id === path);
  if (page) return { kind: 'tokens', page };
  const [componentId] = path.split('--');
  const component = components.find((c) => c.id === componentId);
  if (!component) return undefined;
  const entry = component.stories.find((s) => s.id === path) ?? component.stories[0];
  return entry ? { kind: 'story', component, entry } : undefined;
}

export const defaultPath: string = tokenPages[0].id;

const emptyValue = (control: Control): ArgValue =>
  control.type === 'boolean' ? false : control.type === 'number' ? (control.min ?? 0) : '';

/** Starting value of every control for a story: story args over file args, primitives only. */
export function controlDefaults(file: AnyStoryFile, story: AnyStory): Record<string, ArgValue> {
  const merged: Record<string, unknown> = { ...file.args, ...story.args };
  const out: Record<string, ArgValue> = {};
  for (const [key, control] of Object.entries(file.controls ?? {})) {
    const value = merged[key];
    out[key] =
      typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'
        ? value
        : emptyValue(control);
  }
  return out;
}
