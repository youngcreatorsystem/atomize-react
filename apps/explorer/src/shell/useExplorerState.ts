import { useCallback, useEffect, useRef, useState } from 'react';
import { defaultPath, resolve } from '../registry';
import { fromSearch, toSearch, type ExplorerState } from '../state';

function normalise(state: ExplorerState): ExplorerState {
  const target = resolve(state.path);
  if (!target) return { ...state, path: defaultPath, tab: 'canvas', args: {}, pseudo: 'none' };
  if (target.kind === 'tokens') return { ...state, tab: 'canvas', args: {}, pseudo: 'none' };
  // A bare component id lands on its first story.
  return target.entry.id === state.path ? state : { ...state, path: target.entry.id };
}

const read = () => normalise(fromSearch(window.location.search));

/** Explorer state kept in sync with the URL, so every view is a shareable link. */
export function useExplorerState() {
  const [state, setState] = useState(read);
  const lastPath = useRef(state.path);

  useEffect(() => {
    const onPop = () => setState(read());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    const search = toSearch(state);
    if (search !== window.location.search) {
      const url = `${window.location.pathname}${search}`;
      // Moving to another story is a history entry; tweaking it is not.
      if (lastPath.current === state.path) window.history.replaceState(null, '', url);
      else window.history.pushState(null, '', url);
    }
    lastPath.current = state.path;
  }, [state]);

  const update = useCallback(
    (patch: Partial<ExplorerState>) => setState((current) => normalise({ ...current, ...patch })),
    [],
  );
  /** Opens a story or a token page, dropping whatever was specific to the previous one. */
  const navigate = useCallback(
    (path: string) => setState((current) => normalise({ ...current, path, args: {}, pseudo: 'none' })),
    [],
  );
  return { state, update, navigate };
}
