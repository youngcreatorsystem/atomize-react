import { forwardRef, useEffect, useReducer, type CSSProperties, type HTMLAttributes } from 'react';
import clsx from 'clsx';
import { pepemojiSources } from '../../assets/generated/pepemoji';
import styles from './Pepemoji.module.css';

export type PepemojiName = keyof typeof pepemojiSources;
export const pepemojiNames = Object.keys(pepemojiSources) as PepemojiName[];

/*
 * The 32 images are rasters: bundling them together would cost every app that
 * shows one of them about 280 kB. Each is its own module instead, fetched the
 * first time it is rendered and kept for the lifetime of the page.
 */
const loaded = new Map<PepemojiName, string>();
const pending = new Map<PepemojiName, Promise<string>>();

function load(name: PepemojiName): Promise<string> {
  let request = pending.get(name);
  if (!request) {
    request = pepemojiSources[name]().then((module) => {
      loaded.set(name, module.default);
      return module.default;
    });
    // A failed download must not stick: the next render tries again.
    request.catch(() => pending.delete(name));
    pending.set(name, request);
  }
  return request;
}

/**
 * Fetches images ahead of time, e.g. before opening a picker, so they appear
 * at once. Resolves when all of them are ready.
 */
export function preloadPepemoji(names: readonly PepemojiName[] = pepemojiNames): Promise<void> {
  return Promise.all(names.map(load)).then(() => undefined);
}

export interface PepemojiProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Which sticker, as named in Figma. */
  name: PepemojiName;
  /**
   * Width and height. A number is treated as px.
   * @default 56px
   */
  size?: number | string;
  /**
   * Accessible name, e.g. "Happy". Without it the sticker is decorative and
   * hidden from assistive tech: give one whenever it carries the message.
   */
  label?: string;
}

/**
 * A Pepe sticker from the kit. The image loads on first use; until then the
 * component is an empty box of its final size, so nothing moves when it arrives.
 */
export const Pepemoji = forwardRef<HTMLSpanElement, PepemojiProps>(function Pepemoji(
  { name, size, label, className, style, ...rest },
  ref,
) {
  const [, refresh] = useReducer((count: number) => count + 1, 0);
  const source = loaded.get(name);
  useEffect(() => {
    if (loaded.has(name)) return;
    let current = true;
    load(name).then(
      () => current && refresh(),
      () => undefined,
    );
    return () => {
      current = false;
    };
  }, [name]);
  const length = size === undefined ? undefined : typeof size === 'number' ? `${size}px` : size;
  return (
    <span
      ref={ref}
      className={clsx(styles.root, className)}
      style={length ? ({ '--_size': length, ...style } as CSSProperties) : style}
      data-name={name}
      {...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
      {...rest}
    >
      {source ? <img className={styles.image} src={source} alt="" draggable={false} /> : null}
    </span>
  );
});
