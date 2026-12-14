import { useState } from 'react';
import type { ThemeAxes } from '@ui/theme/ThemeProvider';
import type { Target } from '../registry';
import {
  axisKeys,
  axisValues,
  pseudoStates,
  tabs,
  toSearch,
  viewports,
  type ExplorerState,
  type Pseudo,
} from '../state';

const axisLabels: Record<keyof ThemeAxes, string> = {
  theme: 'Theme',
  brand: 'Brand',
  accent: 'Accent',
  radius: 'Radius',
  typeface: 'Typeface',
};

interface ToolbarProps {
  state: ExplorerState;
  target: Target | undefined;
  onChange: (patch: Partial<ExplorerState>) => void;
  onFeedback: () => void;
}

export function Toolbar({ state, target, onChange, onFeedback }: ToolbarProps) {
  const [copied, setCopied] = useState(false);
  const isStory = target?.kind === 'story';

  const copyLink = () => {
    void navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    });
  };

  return (
    <header className="ex-toolbar">
      <div className="ex-toolbar-row">
        <h1>
          {target?.kind === 'story' ? (
            <>
              <span>{target.component.file.level}</span> {target.component.file.title}
              {state.tab === 'canvas' ? <em> · {target.entry.name}</em> : null}
            </>
          ) : (
            <>
              <span>tokens</span> {target?.page.title}
            </>
          )}
        </h1>
        {isStory ? (
          <div className="ex-segment" role="tablist" aria-label="View">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={state.tab === tab}
                onClick={() => onChange({ tab })}
              >
                {tab === 'canvas' ? 'Canvas' : 'Docs'}
              </button>
            ))}
          </div>
        ) : null}
        <div className="ex-actions">
          <a
            className="ex-button"
            href={`preview.html${toSearch(state)}`}
            target="_blank"
            rel="noreferrer"
            title="Open only the component, without the explorer"
          >
            Open isolated
          </a>
          <button type="button" className="ex-button" onClick={copyLink}>
            {copied ? 'Link copied' : 'Copy link'}
          </button>
          <button type="button" className="ex-button ex-button-primary" onClick={onFeedback}>
            Feedback
          </button>
        </div>
      </div>

      <div className="ex-toolbar-row ex-toolbar-options">
        {axisKeys.map((key) => (
          <label key={key} className="ex-field">
            <span>{axisLabels[key]}</span>
            <select
              value={state.axes[key]}
              onChange={(event) =>
                onChange({ axes: { ...state.axes, [key]: event.target.value } as ThemeAxes })
              }
            >
              {axisValues[key].map((value) => (
                <option key={value} value={value}>
                  {value}
                </option>
              ))}
            </select>
          </label>
        ))}
        <span className="ex-divider" aria-hidden="true" />
        <div className="ex-field">
          <span id="ex-viewport-label">Viewport</span>
          <div className="ex-segment" role="radiogroup" aria-labelledby="ex-viewport-label">
            {viewports.map((viewport) => (
              <button
                key={viewport.id}
                type="button"
                role="radio"
                aria-checked={state.viewport === viewport.id}
                onClick={() => onChange({ viewport: viewport.id })}
              >
                {viewport.label}
                {viewport.width ? <small> {viewport.width}</small> : null}
              </button>
            ))}
          </div>
        </div>
        {isStory && state.tab === 'canvas' ? (
          <label className="ex-field">
            <span>State</span>
            <select
              value={state.pseudo}
              onChange={(event) => onChange({ pseudo: event.target.value as Pseudo })}
            >
              {pseudoStates.map((pseudo) => (
                <option key={pseudo} value={pseudo}>
                  {pseudo === 'none' ? 'interactive' : `force :${pseudo}`}
                </option>
              ))}
            </select>
          </label>
        ) : null}
      </div>
    </header>
  );
}
