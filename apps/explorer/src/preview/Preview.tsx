import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ThemeProvider, themeAttributes } from '@ui/theme/ThemeProvider';
import type { FromPreview, ToPreview } from '../protocol';
import { resolve } from '../registry';
import { fromSearch, type ExplorerState } from '../state';
import { TokenPage } from '../tokens/TokenPage';
import { runA11y } from './a11y';
import { syncForcedPseudoRules } from './pseudo';
import { StoryView } from './StoryView';

const embedded = window.parent !== window;
const send = (message: FromPreview) => {
  if (embedded) window.parent.postMessage(message, window.location.origin);
};

export function Preview() {
  const [state, setState] = useState<ExplorerState>(() => fromSearch(window.location.search));
  const rootRef = useRef<HTMLDivElement>(null);
  const target = resolve(state.path);

  // The shell owns the state; this frame only renders it.
  useEffect(() => {
    const onMessage = (event: MessageEvent<ToPreview>) => {
      if (event.origin !== window.location.origin || event.source !== window.parent) return;
      const message = event.data;
      if (message.type === 'az:state') {
        setState(message.state);
      } else if (message.type === 'az:highlight') {
        document
          .querySelectorAll('[data-ex-highlight]')
          .forEach((el) => el.removeAttribute('data-ex-highlight'));
        if (message.selector) {
          try {
            document.querySelector(message.selector)?.setAttribute('data-ex-highlight', '');
          } catch {
            // axe targets inside shadow roots are not plain selectors.
          }
        }
      }
    };
    window.addEventListener('message', onMessage);
    send({ type: 'az:ready' });
    return () => window.removeEventListener('message', onMessage);
  }, []);

  // Theme the document itself too, so the page background and scrollbars follow.
  useLayoutEffect(() => {
    for (const [name, value] of Object.entries(themeAttributes(state.axes)))
      document.documentElement.setAttribute(name, value);
  }, [state.axes]);

  useLayoutEffect(() => {
    // Always: stories can force a state on one part with a `data-pseudo` wrapper (e.g. a state matrix).
    syncForcedPseudoRules();
  }, [state.pseudo, state.path]);

  // Docs embed this frame at its natural height.
  useEffect(() => {
    if (!embedded) return;
    const report = () =>
      send({ type: 'az:height', height: Math.ceil(document.documentElement.getBoundingClientRect().height) });
    const observer = new ResizeObserver(report);
    observer.observe(document.documentElement);
    return () => observer.disconnect();
  }, []);

  // Re-audit whenever what is rendered changes.
  useEffect(() => {
    if (!embedded || target?.kind !== 'story' || state.tab !== 'canvas') return;
    const path = state.path;
    const timer = window.setTimeout(() => {
      const root = rootRef.current?.querySelector('[data-story-root]');
      if (!root) return;
      runA11y(root, path).then(
        (report) => send({ type: 'az:a11y', report }),
        (error: unknown) =>
          send({
            type: 'az:a11y-error',
            path,
            message: error instanceof Error ? error.message : String(error),
          }),
      );
    }, 300);
    return () => window.clearTimeout(timer);
  }, [state, target?.kind]);

  return (
    <ThemeProvider ref={rootRef} {...state.axes} className="ex-root">
      {!target ? (
        <p className="ex-empty">Nothing to show for “{state.path}”.</p>
      ) : target.kind === 'tokens' ? (
        <TokenPage page={target.page.id} axes={state.axes} />
      ) : state.tab === 'docs' ? (
        <div className="ex-docs">
          {target.component.stories.map((entry) => (
            <section key={entry.id} className="ex-docs-story">
              <h2>{entry.name}</h2>
              {entry.story.description ? <p>{entry.story.description}</p> : null}
              <StoryView
                component={target.component}
                entry={entry}
                overrides={{}}
                pseudo="none"
                mode="docs"
              />
            </section>
          ))}
        </div>
      ) : (
        <StoryView
          component={target.component}
          entry={target.entry}
          overrides={state.args}
          pseudo={state.pseudo}
          mode="canvas"
        />
      )}
    </ThemeProvider>
  );
}
