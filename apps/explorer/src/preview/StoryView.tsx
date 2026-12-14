import { Component, createElement, useMemo, type ErrorInfo, type ReactNode } from 'react';
import { Icon } from '@ui/icons/Icon';
import { iconRegistry, type IconName } from '@ui/icons/generated/names';
import type { AnyStory, AnyStoryFile, ComponentEntry, StoryEntry } from '../registry';
import type { ArgValue, Pseudo } from '../state';

/** Final props for a story: file args, story args, then the live control values. */
function resolveArgs(
  file: AnyStoryFile,
  story: AnyStory,
  overrides: Record<string, ArgValue>,
): Record<string, unknown> {
  const args: Record<string, unknown> = { ...file.args, ...story.args, ...overrides };
  for (const [key, control] of Object.entries(file.controls ?? {})) {
    if (control.type !== 'icon') continue;
    const name = args[key];
    args[key] =
      typeof name === 'string' && name in iconRegistry ? <Icon name={name as IconName} /> : undefined;
  }
  return args;
}

class ErrorBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
  override state = { error: null as Error | null };
  static getDerivedStateFromError(error: Error) {
    return { error };
  }
  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }
  override render() {
    if (!this.state.error) return this.props.children;
    return (
      <pre className="ex-error" role="alert">
        {this.state.error.name}: {this.state.error.message}
      </pre>
    );
  }
}

/** Runs `story.render` as its own component so stories may use hooks. */
function Render({
  file,
  story,
  args,
}: {
  file: AnyStoryFile;
  story: AnyStory;
  args: Record<string, unknown>;
}) {
  return story.render ? story.render(args) : createElement(file.component, args);
}

export interface StoryViewProps {
  component: ComponentEntry;
  entry: StoryEntry;
  overrides: Record<string, ArgValue>;
  pseudo: Pseudo;
  /** `docs` lays stories out as blocks in a page instead of filling the viewport. */
  mode: 'canvas' | 'docs';
}

export function StoryView({ component, entry, overrides, pseudo, mode }: StoryViewProps) {
  const { file } = component;
  const args = useMemo(() => resolveArgs(file, entry.story, overrides), [file, entry.story, overrides]);
  return (
    <div
      className="ex-story"
      data-mode={mode}
      data-layout={entry.story.layout ?? 'centered'}
      data-pseudo={pseudo === 'none' ? undefined : pseudo}
      data-story-root=""
    >
      <ErrorBoundary key={entry.id}>
        <Render key={entry.id} file={file} story={entry.story} args={args} />
      </ErrorBoundary>
    </div>
  );
}
