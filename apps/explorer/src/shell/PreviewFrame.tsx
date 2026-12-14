import { useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type Ref } from 'react';
import type { FromPreview, ToPreview } from '../protocol';
import { toSearch, type ExplorerState } from '../state';

export interface PreviewHandle {
  post: (message: ToPreview) => void;
}

interface PreviewFrameProps {
  state: ExplorerState;
  title: string;
  onMessage?: (message: FromPreview) => void;
  style?: CSSProperties;
  ref?: Ref<PreviewHandle>;
}

/**
 * The iframe every story renders in. A real document of its own means media
 * queries answer to the chosen viewport and no explorer style leaks in.
 * It loads once; later changes are pushed with postMessage, so nothing flashes.
 */
export function PreviewFrame({ state, title, onMessage, style, ref }: PreviewFrameProps) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [src] = useState(() => `preview.html${toSearch(state)}`);
  const ready = useRef(false);
  const latest = useRef(state);
  const handler = useRef(onMessage);

  const post = (message: ToPreview) =>
    frame.current?.contentWindow?.postMessage(message, window.location.origin);
  useImperativeHandle(ref, () => ({ post }), []);

  useEffect(() => {
    handler.current = onMessage;
  }, [onMessage]);

  useEffect(() => {
    latest.current = state;
    if (ready.current) post({ type: 'az:state', state });
  }, [state]);

  useEffect(() => {
    const onWindowMessage = (event: MessageEvent<FromPreview>) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (event.data.type === 'az:ready') {
        ready.current = true;
        post({ type: 'az:state', state: latest.current });
      }
      handler.current?.(event.data);
    };
    window.addEventListener('message', onWindowMessage);
    return () => window.removeEventListener('message', onWindowMessage);
  }, []);

  return <iframe ref={frame} className="ex-frame" src={src} title={title} style={style} />;
}
