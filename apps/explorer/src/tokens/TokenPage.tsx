import {
  useDeferredValue,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefObject,
} from 'react';
import type { ThemeAxes } from '@ui/theme/ThemeProvider';
import { artboards, breakpoints } from '@ui/tokens/generated/axes';
import { iconNames, iconRegistry } from '@ui/icons/generated/names';
import { iconComponentName } from '../code';
import type { TokenPageId } from '../registry';
import { collection, groupBy, leaf, modeKey, tokens, type Collection, type Token } from './data';
import './tokens.css';

/** Resolved value of each CSS variable on `ref`, re-read when the theme or the viewport changes. */
function useResolved(ref: RefObject<HTMLElement | null>, vars: readonly string[], axes: ThemeAxes) {
  const [values, setValues] = useState<Record<string, string>>({});
  useLayoutEffect(() => {
    const read = () => {
      if (!ref.current) return;
      const style = getComputedStyle(ref.current);
      setValues(Object.fromEntries(vars.map((name) => [name, style.getPropertyValue(name).trim()])));
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [ref, vars, axes]);
  return values;
}

function CopyButton({
  text,
  children,
  className,
}: {
  text: string;
  children: ReactNode;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      title={`Copy ${text}`}
      onClick={() => {
        void navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1200);
        });
      }}
    >
      {children}
      <span className="tk-copied" aria-live="polite">
        {copied ? 'Copied' : ''}
      </span>
    </button>
  );
}

function Page({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <article className="tk-page">
      <header>
        <h1>{title}</h1>
        <p>{lead}</p>
      </header>
      {children}
    </article>
  );
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="tk-section">
      <h2>{title}</h2>
      {note ? <p className="tk-note">{note}</p> : null}
      {children}
    </section>
  );
}

/** Alias of a token in the mode currently selected on its axis. */
function aliasFor(token: Token, source: Collection, axes: ThemeAxes): string | undefined {
  if (!source.axis) return undefined;
  const mode = source.modes.find((m) => modeKey(m) === axes[source.axis as keyof ThemeAxes]);
  return mode ? token.values[mode]?.alias : undefined;
}

function Swatches({ source, depth, axes }: { source: Collection; depth: number; axes: ThemeAxes }) {
  const ref = useRef<HTMLDivElement>(null);
  const colors = useMemo(() => source.tokens.filter((t) => t.type === 'COLOR'), [source]);
  const vars = useMemo(() => colors.map((t) => t.cssVar), [colors]);
  const resolved = useResolved(ref, vars, axes);
  return (
    <div ref={ref}>
      {groupBy(colors, depth).map(([group, items]) => (
        <div key={group} className="tk-group">
          <h3>{group}</h3>
          <ul className="tk-swatches">
            {items.map((token) => {
              const alias = aliasFor(token, source, axes);
              return (
                <li key={token.cssVar}>
                  <CopyButton text={`var(${token.cssVar})`} className="tk-swatch">
                    <span className="tk-chip" style={{ '--chip': `var(${token.cssVar})` } as CSSProperties} />
                    <span className="tk-name">{leaf(token.name)}</span>
                    <code>{token.cssVar}</code>
                    <span className="tk-value">
                      {alias ? `→ ${alias.replace('--az-', '')}` : resolved[token.cssVar]}
                    </span>
                  </CopyButton>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Colors({ axes }: { axes: ThemeAxes }) {
  return (
    <Page
      title="Colors"
      lead="Components only use the semantic Theme tokens. Those point at the Primitives of the active brand, and the Color Type collection decides which brand colour plays the primary role."
    >
      <Section
        title="Theme"
        note="Semantic roles. Change the Theme switch in the toolbar to see each role remap."
      >
        <Swatches source={collection('Theme')} depth={1} axes={axes} />
      </Section>
      <Section title="Color type" note="The brand ramps exposed as primary. Follows the Accent switch.">
        <Swatches source={collection('Color Type')} depth={2} axes={axes} />
      </Section>
      <Section
        title="Primitives"
        note="Raw palette of the active brand. Never referenced directly by components."
      >
        <Swatches source={collection('Primitives')} depth={2} axes={axes} />
      </Section>
    </Page>
  );
}

function TypeRow({ style, axes }: { style: (typeof tokens.textStyles)[number]; axes: ThemeAxes }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [meta, setMeta] = useState('');
  useLayoutEffect(() => {
    const read = () => {
      if (!ref.current) return;
      const s = getComputedStyle(ref.current);
      const px = (v: string) => `${Math.round(parseFloat(v) * 100) / 100}`;
      setMeta(
        `${px(s.fontSize)}/${px(s.lineHeight)} · ${s.fontWeight} · ${s.fontFamily.split(',')[0]?.replace(/"/g, '')}`,
      );
    };
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [axes]);
  return (
    <li className="tk-type-row">
      <p ref={ref} style={{ font: `var(${style.cssVar})`, letterSpacing: `var(${style.trackingVar})` }}>
        {style.scale.startsWith('Overline') ? 'OVERLINE LABEL' : 'Design tokens keep every theme honest'}
      </p>
      <CopyButton
        text={`font: var(${style.cssVar}); letter-spacing: var(${style.trackingVar});`}
        className="tk-meta"
      >
        <span className="tk-name">{style.name.replace('/', ' · ')}</span>
        <code>{style.cssVar}</code>
        <span className="tk-value">{meta}</span>
      </CopyButton>
    </li>
  );
}

function Typography({ axes }: { axes: ThemeAxes }) {
  return (
    <Page
      title="Typography"
      lead="Each text style is one font shorthand plus a tracking variable. Sizes switch to the mobile scale below 768px; families follow the Brand and Typeface switches."
    >
      {groupBy(tokens.textStyles, 1).map(([scale, styles]) => (
        <Section key={scale} title={scale}>
          <ul className="tk-type">
            {styles.map((style) => (
              <TypeRow key={style.cssVar} style={style} axes={axes} />
            ))}
          </ul>
        </Section>
      ))}
    </Page>
  );
}

function Scale({
  source,
  axes,
  render,
}: {
  source: Token[];
  axes: ThemeAxes;
  render: (token: Token) => ReactNode;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const vars = useMemo(() => source.map((t) => t.cssVar), [source]);
  const resolved = useResolved(ref, vars, axes);
  return (
    <ul ref={ref} className="tk-scale">
      {source.map((token) => (
        <li key={token.cssVar}>
          <CopyButton text={`var(${token.cssVar})`} className="tk-meta">
            <span className="tk-name">{leaf(token.name)}</span>
            <code>{token.cssVar}</code>
            <span className="tk-value">{resolved[token.cssVar]}</span>
          </CopyButton>
          {render(token)}
        </li>
      ))}
    </ul>
  );
}

function Spacing({ axes }: { axes: ThemeAxes }) {
  return (
    <Page
      title="Spacing & sizing"
      lead="One scale for gaps, paddings and fixed sizes. Values are in rem, so they follow the user's font size."
    >
      {groupBy(collection('Spacing + Sizing').tokens, 1).map(([group, items]) => (
        <Section key={group} title={group}>
          <Scale
            source={items}
            axes={axes}
            render={(t) => <span className="tk-bar" style={{ inlineSize: `var(${t.cssVar})` }} />}
          />
        </Section>
      ))}
    </Page>
  );
}

function RadiusPage() {
  return (
    <Page
      title="Radius"
      lead="Components use the component radii, which the Radius switch remaps between regular, round, pointed and flat. The raw scale never changes."
    >
      <Section
        title="By role"
        note="What components ask for. The brand decides the shape: in Piccoli Mondi controls are round, fields 16px, containers 24px."
      >
        <ul className="tk-tiles">
          {(['control', 'field', 'container'] as const).flatMap((role) =>
            (['sm', 'md', 'lg'] as const).map((size) => {
              const cssVar = `--az-radius-${role}-${size}`;
              return (
                <li key={cssVar}>
                  <CopyButton text={`var(${cssVar})`} className="tk-tile">
                    <span className="tk-radius" style={{ borderRadius: `var(${cssVar})` }} />
                    <span className="tk-name">
                      {role} {size}
                    </span>
                    <code>{cssVar}</code>
                  </CopyButton>
                </li>
              );
            }),
          )}
        </ul>
      </Section>
      {groupBy(collection('Radius').tokens, 2).map(([group, items]) => (
        <Section key={group} title={group}>
          <ul className="tk-tiles">
            {items.map((token) => (
              <li key={token.cssVar}>
                <CopyButton text={`var(${token.cssVar})`} className="tk-tile">
                  <span className="tk-radius" style={{ borderRadius: `var(${token.cssVar})` }} />
                  <span className="tk-name">{leaf(token.name).replace('radius_', '')}</span>
                  <code>{token.cssVar}</code>
                </CopyButton>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </Page>
  );
}

const motionPairs = [
  {
    name: 'Enter',
    use: 'What arrives: menus, dialogs, toasts, an error message. A spring that settles.',
    duration: '--az-motion-duration-base',
    ease: '--az-motion-ease-enter',
  },
  {
    name: 'Exit',
    use: 'What leaves. Shorter than its entrance, no bounce.',
    duration: '--az-motion-duration-fast',
    ease: '--az-motion-ease-exit',
  },
  {
    name: 'Standard',
    use: 'Colour and border changes: hover, focus, selected.',
    duration: '--az-motion-duration-fast',
    ease: '--az-motion-ease-standard',
  },
  {
    name: 'Emphasized',
    use: 'What grows: a list opening, a bar filling, a step sliding in.',
    duration: '--az-motion-duration-slow',
    ease: '--az-motion-ease-emphasized',
  },
] as const;

function MotionPage() {
  const [on, setOn] = useState(false);
  const [pressed, setPressed] = useState(false);
  return (
    <Page
      title="Motion"
      lead="Three durations and four curves. Things enter with a spring and leave quickly; colours change in 160ms. With reduced motion every duration drops to zero and nothing moves."
    >
      <Section title="Pairs" note="Press Play: each dot moves with its duration and curve.">
        <button type="button" className="tk-play" onClick={() => setOn((v) => !v)}>
          {on ? 'Back' : 'Play'}
        </button>
        <ul className="tk-motion">
          {motionPairs.map((pair) => (
            <li key={pair.name}>
              <div className="tk-motion-track">
                <span
                  className="tk-motion-dot"
                  data-on={on || undefined}
                  style={{ transition: `transform var(${pair.duration}) var(${pair.ease})` }}
                />
              </div>
              <span className="tk-name">{pair.name}</span>
              <span className="tk-note">{pair.use}</span>
              <code>
                var({pair.duration}) var({pair.ease})
              </code>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        title="Press"
        note="Buttons and pills give a little under the finger: scale(var(--az-motion-press-scale))."
      >
        <button
          type="button"
          className="tk-play"
          onPointerDown={() => setPressed(true)}
          onPointerUp={() => setPressed(false)}
          onPointerLeave={() => setPressed(false)}
          style={{
            transform: pressed ? 'scale(var(--az-motion-press-scale))' : undefined,
            transition: 'transform var(--az-motion-duration-fast) var(--az-motion-ease-enter)',
          }}
        >
          Hold me
        </button>
      </Section>
      <Section title="Tokens">
        <ul className="tk-tiles">
          {[
            '--az-motion-duration-instant',
            '--az-motion-duration-fast',
            '--az-motion-duration-base',
            '--az-motion-duration-slow',
            '--az-motion-ease-standard',
            '--az-motion-ease-enter',
            '--az-motion-ease-exit',
            '--az-motion-ease-emphasized',
            '--az-motion-press-scale',
            '--az-motion-enter-distance',
          ].map((name) => (
            <li key={name}>
              <CopyButton text={`var(${name})`} className="tk-tile">
                <span className="tk-name">{name.replace('--az-motion-', '')}</span>
                <code>{name}</code>
              </CopyButton>
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  );
}

function Effects() {
  const shadows = tokens.effects.filter((e) => e.cssVar);
  const blurs = tokens.effects.filter((e) => e.backdropVar);
  return (
    <Page
      title="Effects"
      lead="Shadows are box-shadow lists, blurs are backdrop filters and gradients are backgrounds. All of them resolve through Theme tokens."
    >
      {groupBy(shadows, 1).map(([group, items]) => (
        <Section key={group} title={group}>
          <ul className="tk-tiles tk-tiles-lg">
            {items.map((effect) => (
              <li key={effect.name}>
                <CopyButton text={`box-shadow: var(${effect.cssVar});`} className="tk-tile">
                  <span className="tk-effect" style={{ boxShadow: `var(${effect.cssVar})` }} />
                  <span className="tk-name">{leaf(effect.name)}</span>
                  <code>{effect.cssVar}</code>
                </CopyButton>
              </li>
            ))}
          </ul>
        </Section>
      ))}
      <Section title="Blur" note="Applied as backdrop-filter on translucent surfaces.">
        <ul className="tk-tiles tk-tiles-lg">
          {blurs.map((effect) => (
            <li key={effect.name}>
              <CopyButton text={`backdrop-filter: var(${effect.backdropVar});`} className="tk-tile">
                <span className="tk-blur">
                  <span
                    style={
                      {
                        backdropFilter: `var(${effect.backdropVar})`,
                        WebkitBackdropFilter: `var(${effect.backdropVar})`,
                      } as CSSProperties
                    }
                  />
                </span>
                <span className="tk-name">{leaf(effect.name)}</span>
                <code>{effect.backdropVar}</code>
              </CopyButton>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Gradients">
        <ul className="tk-tiles tk-tiles-lg">
          {tokens.gradients.map((gradient) => (
            <li key={gradient.cssVar}>
              <CopyButton text={`background: var(${gradient.cssVar});`} className="tk-tile">
                <span className="tk-gradient" style={{ background: `var(${gradient.cssVar})` }} />
                <span className="tk-name">{gradient.name.replace(/[_/]/g, ' ')}</span>
                <code>{gradient.cssVar}</code>
              </CopyButton>
            </li>
          ))}
        </ul>
      </Section>
    </Page>
  );
}

function Icons() {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query).trim().toLowerCase();
  const names = deferred ? iconNames.filter((name) => name.includes(deferred)) : iconNames;
  return (
    <Page
      title="Icons"
      lead={`${iconNames.length} icons on a 24px grid. They inherit the text colour and take their size from --az-icon-size or the size prop. Click one to copy its component.`}
    >
      <label className="tk-search">
        <span>Search icons</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="arrow, wallet, filled…"
        />
      </label>
      <p className="tk-note" aria-live="polite">
        {names.length} of {iconNames.length}
      </p>
      <ul className="tk-icons">
        {names.map((name) => {
          const IconComponent = iconRegistry[name];
          return (
            <li key={name}>
              <CopyButton text={`<${iconComponentName(name)} />`} className="tk-icon">
                <IconComponent size={24} />
                <span className="tk-name">{name}</span>
              </CopyButton>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}

function Breakpoints() {
  const [width, setWidth] = useState(() => window.innerWidth);
  useLayoutEffect(() => {
    const read = () => setWidth(window.innerWidth);
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, []);
  const active = width < breakpoints.tablet ? 'mobile' : width < breakpoints.desktop ? 'tablet' : 'desktop';
  const rows = [
    {
      id: 'mobile',
      range: `< ${breakpoints.tablet}px`,
      artboard: artboards.mobile,
      note: 'Mobile typography scale applies.',
    },
    {
      id: 'tablet',
      range: `${breakpoints.tablet}px – ${breakpoints.desktop - 1}px`,
      artboard: artboards.tablet,
      note: 'Desktop typography, condensed layouts.',
    },
    {
      id: 'desktop',
      range: `≥ ${breakpoints.desktop}px`,
      artboard: artboards.desktop,
      note: 'Full layouts.',
    },
  ];
  return (
    <Page
      title="Breakpoints"
      lead="The kit draws three artboards. The CSS breakpoints between them are an implementation decision, listed as an open question in the inventory."
    >
      <p className="tk-note">
        This frame is <strong>{width}px</strong> wide: <strong>{active}</strong>.
      </p>
      <table className="tk-table">
        <thead>
          <tr>
            <th scope="col">Range</th>
            <th scope="col">Width</th>
            <th scope="col">Figma artboard</th>
            <th scope="col">Behaviour</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} data-active={row.id === active || undefined}>
              <th scope="row">{row.id}</th>
              <td>{row.range}</td>
              <td>{row.artboard}px</td>
              <td>{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Page>
  );
}

export function TokenPage({ page, axes }: { page: TokenPageId; axes: ThemeAxes }) {
  switch (page) {
    case 'tokens-colors':
      return <Colors axes={axes} />;
    case 'tokens-typography':
      return <Typography axes={axes} />;
    case 'tokens-spacing':
      return <Spacing axes={axes} />;
    case 'tokens-radius':
      return <RadiusPage />;
    case 'tokens-motion':
      return <MotionPage />;
    case 'tokens-effects':
      return <Effects />;
    case 'tokens-icons':
      return <Icons />;
    case 'tokens-breakpoints':
      return <Breakpoints />;
  }
}
