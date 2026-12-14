import { useEffect, useRef, useState } from 'react';
import type { Target } from '../registry';
import { axisKeys, viewports, type ArgValue, type ExplorerState } from '../state';

const REPO_URL = (
  import.meta.env.VITE_REPO_URL ?? 'https://github.com/youngcreatorsystem/atomize-react'
).replace(/\/$/, '');
const kinds = ['Visual', 'Behaviour', 'Accessibility', 'API / props', 'Docs', 'Other'] as const;

interface FeedbackProps {
  open: boolean;
  onClose: () => void;
  state: ExplorerState;
  target: Target | undefined;
  values: Record<string, ArgValue>;
}

/** Everything needed to reproduce the screen, so the note itself can stay short. */
function issueUrl(
  kind: string,
  note: string,
  { state, target, values }: Pick<FeedbackProps, 'state' | 'target' | 'values'>,
) {
  const subject =
    target?.kind === 'story' ? target.component.file.title : `Tokens / ${target?.page.title ?? ''}`;
  const story = target?.kind === 'story' ? target.entry.name : null;
  const viewport = viewports.find((v) => v.id === state.viewport);
  const props = Object.entries(values)
    .filter(([, value]) => value !== '' && value !== false)
    .map(([key, value]) => `\`${key}=${JSON.stringify(value)}\``)
    .join(' ');
  const rows = [
    ['Component', target?.kind === 'story' ? `${subject} (${target.component.file.level})` : subject],
    ['Story', story],
    ['Kind', kind],
    ['Theme', axisKeys.map((key) => `${key}: ${state.axes[key]}`).join(' · ')],
    [
      'Viewport',
      viewport?.width ? `${viewport.label} (${viewport.width}px)` : `Fluid (${window.innerWidth}px window)`,
    ],
    ['Forced state', state.pseudo === 'none' ? null : `:${state.pseudo}`],
    ['Props', props || null],
    ['Link', window.location.href],
    ['Browser', navigator.userAgent],
  ].filter((row): row is [string, string] => Boolean(row[1]));

  const body = [
    '### What is wrong',
    note.trim() || '_Describe what you see._',
    '',
    '### Expected',
    '_What it should look like or do (Figma link or node if you have one)._',
    '',
    '### Context',
    '| | |',
    '|---|---|',
    ...rows.map(([key, value]) => `| ${key} | ${value.replace(/\|/g, '\\|')} |`),
  ].join('\n');
  const summary = note.trim().split('\n')[0]?.slice(0, 70) ?? '';
  const title = `[${subject}${story ? ` / ${story}` : ''}] ${summary || kind}`;
  const query = new URLSearchParams({ title, body, labels: 'feedback' });
  return `${REPO_URL}/issues/new?${query.toString()}`;
}

export function Feedback({ open, onClose, ...context }: FeedbackProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState<string>(kinds[0]);
  const [note, setNote] = useState('');

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  return (
    <dialog ref={dialog} className="ex-dialog" aria-labelledby="ex-feedback-title" onClose={onClose}>
      <form
        method="dialog"
        onSubmit={() => {
          window.open(issueUrl(kind, note, context), '_blank', 'noopener');
          setNote('');
        }}
      >
        <h2 id="ex-feedback-title">Leave feedback</h2>
        <p className="ex-muted">
          Opens a GitHub issue already filled with the component, story, props, theme, viewport and a link
          back to this exact view. You only write what is wrong.
        </p>
        <label className="ex-field ex-field-block">
          <span>Kind</span>
          <select value={kind} onChange={(event) => setKind(event.target.value)}>
            {kinds.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
        <label className="ex-field ex-field-block">
          <span>What is wrong</span>
          <textarea
            rows={5}
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="The hover shadow is heavier than in Figma…"
            required
          />
        </label>
        <div className="ex-actions">
          <button type="button" className="ex-button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ex-button ex-button-primary">
            Open GitHub issue
          </button>
        </div>
      </form>
    </dialog>
  );
}
