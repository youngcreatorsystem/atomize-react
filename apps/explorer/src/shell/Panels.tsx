import { useId, useState } from 'react';
import type { Control } from '@atomize/story';
import propsDocs from 'virtual:props-docs';
import { iconNames } from '@ui/icons/generated/names';
import { toJsx } from '../code';
import type { A11yIssue, A11yReport } from '../protocol';
import type { ComponentEntry, StoryEntry } from '../registry';
import type { ArgValue } from '../state';

export type A11yState =
  { status: 'pending' } | { status: 'done'; report: A11yReport } | { status: 'error'; message: string };

const panels = ['controls', 'a11y', 'code'] as const;
type Panel = (typeof panels)[number];

function ControlInput({
  id,
  control,
  value,
  onChange,
}: {
  id: string;
  control: Control;
  value: ArgValue;
  onChange: (value: ArgValue) => void;
}) {
  switch (control.type) {
    case 'boolean':
      return (
        <input
          id={id}
          type="checkbox"
          className="ex-switch"
          role="switch"
          checked={value === true}
          onChange={(event) => onChange(event.target.checked)}
        />
      );
    case 'number':
      return (
        <input
          id={id}
          type="number"
          min={control.min}
          max={control.max}
          step={control.step}
          value={Number(value)}
          onChange={(event) => onChange(event.target.valueAsNumber || 0)}
        />
      );
    case 'text':
      return (
        <input id={id} type="text" value={String(value)} onChange={(event) => onChange(event.target.value)} />
      );
    case 'radio':
      return (
        <div className="ex-segment" role="radiogroup" aria-labelledby={`${id}-label`}>
          {control.options.map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={value === option}
              onClick={() => onChange(option)}
            >
              {option}
            </button>
          ))}
        </div>
      );
    case 'select':
    case 'icon': {
      const options = control.type === 'icon' ? iconNames : control.options;
      return (
        <select id={id} value={String(value)} onChange={(event) => onChange(event.target.value)}>
          {control.type === 'icon' ? <option value="">none</option> : null}
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      );
    }
  }
}

function Issues({
  title,
  tone,
  issues,
  onHighlight,
}: {
  title: string;
  tone: 'bad' | 'warn';
  issues: A11yIssue[];
  onHighlight: (selector: string | null) => void;
}) {
  if (!issues.length) return null;
  return (
    <section className="ex-a11y-group">
      <h3 data-tone={tone}>
        {title} <span>{issues.length}</span>
      </h3>
      <ul>
        {issues.map((issue) => (
          <li key={issue.id}>
            <p>
              {issue.impact ? (
                <span className="ex-badge" data-tone={tone}>
                  {issue.impact}
                </span>
              ) : null}{' '}
              <a href={issue.helpUrl} target="_blank" rel="noreferrer">
                {issue.help}
              </a>{' '}
              <code>{issue.id}</code>
            </p>
            <ul>
              {issue.nodes.map((node, index) => (
                <li key={`${node.target}-${index}`}>
                  <button
                    type="button"
                    className="ex-node"
                    onMouseEnter={() => onHighlight(node.target)}
                    onMouseLeave={() => onHighlight(null)}
                    onFocus={() => onHighlight(node.target)}
                    onBlur={() => onHighlight(null)}
                  >
                    <code>{node.html}</code>
                    {node.summary ? <span>{node.summary}</span> : null}
                  </button>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}

interface PanelsProps {
  component: ComponentEntry;
  entry: StoryEntry;
  values: Record<string, ArgValue>;
  dirty: boolean;
  a11y: A11yState;
  onArg: (key: string, value: ArgValue) => void;
  onReset: () => void;
  onHighlight: (selector: string | null) => void;
}

export function Panels({ component, entry, values, dirty, a11y, onArg, onReset, onHighlight }: PanelsProps) {
  const [panel, setPanel] = useState<Panel>('controls');
  const [open, setOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const base = useId();
  const { file } = component;
  const controls = entry.story.controls === false ? [] : Object.entries(file.controls ?? {});
  const docs = propsDocs[file.title];
  const lowContrast = a11y.status === 'done' ? a11y.report.contrast.filter((node) => !node.pass).length : 0;
  const violations = a11y.status === 'done' ? a11y.report.violations.length + lowContrast : null;
  const code = controls.length ? toJsx(file, values) : null;

  const label = (id: Panel) =>
    id === 'controls'
      ? `Controls${controls.length ? ` (${controls.length})` : ''}`
      : id === 'code'
        ? 'Code'
        : 'Accessibility';

  return (
    <section className="ex-panels" data-open={open || undefined} aria-label="Story tools">
      <div className="ex-panels-bar">
        <div role="tablist" aria-label="Story tools">
          {panels.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              id={`${base}-tab-${id}`}
              aria-selected={panel === id && open}
              aria-controls={`${base}-panel`}
              onClick={() => {
                setPanel(id);
                setOpen(true);
              }}
            >
              {label(id)}
              {id === 'a11y' && violations !== null ? (
                <span className="ex-badge" data-tone={violations ? 'bad' : 'good'}>
                  {violations}
                </span>
              ) : null}
            </button>
          ))}
        </div>
        <div className="ex-actions">
          {panel === 'controls' && dirty ? (
            <button type="button" className="ex-button" onClick={onReset}>
              Reset
            </button>
          ) : null}
          <button
            type="button"
            className="ex-button"
            aria-expanded={open}
            aria-controls={`${base}-panel`}
            onClick={() => setOpen(!open)}
          >
            {open ? 'Hide' : 'Show'}
          </button>
        </div>
      </div>

      <div
        id={`${base}-panel`}
        role="tabpanel"
        aria-labelledby={`${base}-tab-${panel}`}
        className="ex-panel"
        hidden={!open}
      >
        {panel === 'controls' ? (
          controls.length ? (
            <table className="ex-controls">
              <tbody>
                {controls.map(([key, control]) => {
                  const id = `${base}-${key}`;
                  const prop = docs?.props.find((p) => p.name === key);
                  return (
                    <tr key={key}>
                      <th scope="row">
                        <label id={`${id}-label`} htmlFor={control.type === 'radio' ? undefined : id}>
                          {key}
                        </label>
                      </th>
                      <td className="ex-controls-doc">{control.description ?? prop?.description}</td>
                      <td>
                        <ControlInput
                          id={id}
                          control={control}
                          value={values[key] ?? ''}
                          onChange={(value) => onArg(key, value)}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <p className="ex-muted">This story is a fixed showcase. Open Playground to edit props.</p>
          )
        ) : panel === 'a11y' ? (
          a11y.status === 'pending' ? (
            <p className="ex-muted">Running axe…</p>
          ) : a11y.status === 'error' ? (
            <p className="ex-muted">axe could not run: {a11y.message}</p>
          ) : (
            <div className="ex-a11y">
              <p className="ex-a11y-summary">
                <strong data-tone={a11y.report.violations.length ? 'bad' : 'good'}>
                  {a11y.report.violations.length
                    ? `${a11y.report.violations.length} violations`
                    : 'No violations'}
                </strong>
                {' · '}
                {lowContrast ? <strong data-tone="bad">{lowContrast} below AA contrast · </strong> : null}
                {a11y.report.incomplete.length} to review by hand · {a11y.report.passes} checks passed
              </p>
              <Issues
                title="Violations"
                tone="bad"
                issues={a11y.report.violations}
                onHighlight={onHighlight}
              />
              {a11y.report.contrast.length ? (
                <section className="ex-a11y-group">
                  <h3>
                    Contrast, measured <span>{a11y.report.contrast.length}</span>
                  </h3>
                  <p className="ex-muted">
                    Text axe could not judge because of the gradient outline. Ratios come from the computed
                    colours; WCAG AA needs 4.5:1, or 3:1 for large text.
                  </p>
                  <ul>
                    {a11y.report.contrast.map((node, index) => (
                      <li key={`${node.target}-${index}`}>
                        <button
                          type="button"
                          className="ex-node"
                          onMouseEnter={() => onHighlight(node.target)}
                          onMouseLeave={() => onHighlight(null)}
                          onFocus={() => onHighlight(node.target)}
                          onBlur={() => onHighlight(null)}
                        >
                          <span>
                            <strong data-tone={node.pass ? 'good' : 'bad'}>
                              {node.ratio.toFixed(2)}:1 {node.pass ? 'passes' : 'is below'} AA (
                              {node.required}:1)
                            </strong>
                          </span>
                          <code>{node.html}</code>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
              <Issues
                title="Needs review"
                tone="warn"
                issues={a11y.report.incomplete}
                onHighlight={onHighlight}
              />
              <p className="ex-muted">
                axe-core audits the story as rendered, in the current theme and state. Keyboard and
                screen-reader behaviour is covered by the component tests.
              </p>
            </div>
          )
        ) : code ? (
          <div className="ex-code">
            <button
              type="button"
              className="ex-button"
              onClick={() => {
                void navigator.clipboard.writeText(code).then(() => {
                  setCopied(true);
                  window.setTimeout(() => setCopied(false), 1500);
                });
              }}
            >
              {copied ? 'Copied' : 'Copy'}
            </button>
            <pre>
              <code>{code}</code>
            </pre>
          </div>
        ) : (
          <p className="ex-muted">
            This story composes several elements. Its source is in <code>{component.source}</code>.
          </p>
        )}
      </div>
    </section>
  );
}
