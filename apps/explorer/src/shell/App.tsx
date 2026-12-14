import { useCallback, useMemo, useRef, useState } from 'react';
import type { FromPreview } from '../protocol';
import { controlDefaults, resolve } from '../registry';
import type { ArgValue, ExplorerState } from '../state';
import { Canvas } from './Canvas';
import { Docs } from './Docs';
import { Feedback } from './Feedback';
import { Panels, type A11yState } from './Panels';
import type { PreviewHandle } from './PreviewFrame';
import { Sidebar } from './Sidebar';
import { Toolbar } from './Toolbar';
import { useExplorerState } from './useExplorerState';

const noValues: Record<string, ArgValue> = {};

export function App() {
  const { state, update, navigate } = useExplorerState();
  const [a11y, setA11y] = useState<A11yState>({ status: 'pending' });
  const [feedback, setFeedback] = useState(false);
  const [menu, setMenu] = useState(false);
  const preview = useRef<PreviewHandle>(null);
  const target = resolve(state.path);
  const story = target?.kind === 'story' ? target : null;

  const file = story?.component.file;
  const definition = story?.entry.story;
  const defaults = useMemo(
    () => (file && definition ? controlDefaults(file, definition) : noValues),
    [file, definition],
  );
  const values = useMemo(() => ({ ...defaults, ...state.args }), [defaults, state.args]);

  const change = useCallback(
    (patch: Partial<ExplorerState>) => {
      setA11y({ status: 'pending' });
      update(patch);
    },
    [update],
  );
  const open = useCallback(
    (path: string) => {
      setA11y({ status: 'pending' });
      setMenu(false);
      navigate(path);
    },
    [navigate],
  );

  const onArg = (key: string, value: ArgValue) => {
    const next = { ...state.args, [key]: value };
    // Back to the default: drop it, so the URL only lists real changes.
    if (defaults[key] === value) delete next[key];
    change({ args: next });
  };

  const onMessage = useCallback((message: FromPreview) => {
    if (message.type === 'az:a11y') setA11y({ status: 'done', report: message.report });
    else if (message.type === 'az:a11y-error') setA11y({ status: 'error', message: message.message });
  }, []);

  return (
    <div className="ex-app" data-menu={menu || undefined}>
      <Sidebar state={state} target={target} onNavigate={open} />
      <main className="ex-main">
        <button
          type="button"
          className="ex-button ex-menu-toggle"
          aria-expanded={menu}
          onClick={() => setMenu(!menu)}
        >
          {menu ? 'Close menu' : 'Menu'}
        </button>
        <Toolbar state={state} target={target} onChange={change} onFeedback={() => setFeedback(true)} />
        {story && state.tab === 'docs' ? (
          <Docs key={story.component.id} component={story.component} state={state} />
        ) : (
          <>
            <Canvas ref={preview} state={state} onMessage={onMessage} />
            {story ? (
              <Panels
                component={story.component}
                entry={story.entry}
                values={values}
                dirty={Object.keys(state.args).length > 0}
                a11y={a11y}
                onArg={onArg}
                onReset={() => change({ args: {} })}
                onHighlight={(selector) => preview.current?.post({ type: 'az:highlight', selector })}
              />
            ) : null}
          </>
        )}
      </main>
      <Feedback
        open={feedback}
        onClose={() => setFeedback(false)}
        state={state}
        target={target}
        values={values}
      />
    </div>
  );
}
