import { useMemo, useState } from 'react';
import propsDocs from 'virtual:props-docs';
import { PACKAGE_NAME } from '../code';
import type { ComponentEntry } from '../registry';
import { viewports, type ExplorerState } from '../state';
import { PreviewFrame } from './PreviewFrame';

export function Docs({ component, state }: { component: ComponentEntry; state: ExplorerState }) {
  const { file } = component;
  const [height, setHeight] = useState(320);
  const doc = propsDocs[file.title];
  const width = viewports.find((v) => v.id === state.viewport)?.width ?? null;
  const name = file.title.replace(/\s+/g, '');
  // The docs frame shows every story with its own defaults: live control values do not apply.
  const frameState = useMemo<ExplorerState>(
    () => ({ ...state, tab: 'docs', args: {}, pseudo: 'none' }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only what the docs frame renders
    [state.path, state.axes, state.viewport],
  );

  return (
    <div className="ex-docs-page">
      <article>
        <header>
          <p className="ex-eyebrow">{file.level}</p>
          <h2>{file.title}</h2>
          {(file.description ?? doc?.description) ? (
            <p className="ex-lead">{file.description ?? doc?.description}</p>
          ) : null}
        </header>

        <pre className="ex-snippet">
          <code>{`import { ${name} } from '${PACKAGE_NAME}';`}</code>
        </pre>

        {file.usage?.length ? (
          <section>
            <h3>Usage</h3>
            {file.usage.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ) : null}

        <section>
          <h3>Props</h3>
          {doc?.props.length ? (
            <div className="ex-table-scroll">
              <table className="ex-props">
                <thead>
                  <tr>
                    <th scope="col">Name</th>
                    <th scope="col">Type</th>
                    <th scope="col">Default</th>
                    <th scope="col">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.props.map((prop) => (
                    <tr key={prop.name}>
                      <th scope="row">
                        <code>{prop.name}</code>
                        {prop.required ? <span className="ex-required"> required</span> : null}
                      </th>
                      <td>
                        <code>{prop.type}</code>
                      </td>
                      <td>{prop.defaultValue !== undefined ? <code>{prop.defaultValue}</code> : '–'}</td>
                      <td>{prop.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="ex-muted">No documented props found for {file.title}.</p>
          )}
          <p className="ex-muted">
            Native attributes of the underlying element are accepted too and are forwarded to it.
          </p>
        </section>

        <section>
          <h3>Stories</h3>
          <div className="ex-docs-frame">
            <PreviewFrame
              state={frameState}
              title={`${file.title} stories`}
              onMessage={(message) => {
                if (message.type === 'az:height') setHeight(message.height);
              }}
              style={{ height, width: width ?? '100%' }}
            />
          </div>
        </section>

        {file.figma ? (
          <section>
            <h3>Figma</h3>
            <p>
              Page <strong>{file.figma.page}</strong> · {file.figma.components.join(', ')}
            </p>
          </section>
        ) : null}
        <p className="ex-muted">
          Stories: <code>{component.source}</code>
        </p>
      </article>
    </div>
  );
}
