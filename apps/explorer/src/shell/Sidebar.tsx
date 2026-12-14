import { useState, type MouseEvent } from 'react';
import { components, levels, tokenPages, type Target } from '../registry';
import { toSearch, type ExplorerState } from '../state';

interface SidebarProps {
  state: ExplorerState;
  target: Target | undefined;
  onNavigate: (path: string) => void;
}

export function Sidebar({ state, target, onNavigate }: SidebarProps) {
  const [query, setQuery] = useState('');
  const needle = query.trim().toLowerCase();
  const activeComponent = target?.kind === 'story' ? target.component.id : null;

  // Real links, so they can be opened in a new tab or copied; plain clicks stay in-app.
  const link = (path: string) => ({
    href: toSearch({ ...state, path, args: {}, pseudo: 'none', tab: 'canvas' }) || '?',
    onClick: (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      onNavigate(path);
    },
  });

  const pages = tokenPages.filter((page) => page.title.toLowerCase().includes(needle));

  return (
    <nav className="ex-sidebar" aria-label="Components">
      <div className="ex-brand">
        <strong>Atomize React</strong>
        <span>Explorer</span>
      </div>
      <label className="ex-search">
        <span className="ex-sr">Filter components</span>
        <input
          type="search"
          placeholder="Filter…"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </label>

      <div className="ex-tree">
        {pages.length ? (
          <section>
            <h2>Tokens</h2>
            <ul>
              {pages.map((page) => (
                <li key={page.id}>
                  <a {...link(page.id)} aria-current={state.path === page.id ? 'page' : undefined}>
                    {page.title}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {levels.map((level) => {
          const all = components.filter((c) => c.file.level === level.id);
          const shown = all.filter((c) => c.file.title.toLowerCase().includes(needle));
          if (needle && !shown.length) return null;
          return (
            <section key={level.id}>
              <h2>
                {level.label} <span>{all.length}</span>
              </h2>
              {shown.length ? (
                <ul>
                  {shown.map((component) => {
                    const open = component.id === activeComponent;
                    const first = component.stories[0];
                    return (
                      <li key={component.id}>
                        <a
                          {...link(first ? first.id : component.id)}
                          aria-expanded={open}
                          data-open={open || undefined}
                        >
                          {component.file.title}
                        </a>
                        {open ? (
                          <ul>
                            {component.stories.map((story) => (
                              <li key={story.id}>
                                <a
                                  {...link(story.id)}
                                  aria-current={state.path === story.id ? 'page' : undefined}
                                >
                                  {story.name}
                                </a>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="ex-tree-empty">Nothing here yet.</p>
              )}
            </section>
          );
        })}
      </div>
    </nav>
  );
}
