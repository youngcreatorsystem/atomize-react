import { useLayoutEffect, useRef, useState, type Ref } from 'react';
import type { FromPreview } from '../protocol';
import { viewports, type ExplorerState } from '../state';
import { PreviewFrame, type PreviewHandle } from './PreviewFrame';

const GUTTER = 16;
const LABEL = 24;

interface CanvasProps {
  state: ExplorerState;
  onMessage: (message: FromPreview) => void;
  ref?: Ref<PreviewHandle>;
}

/** The stage. Fixed viewports keep their true width and are scaled down when the stage is narrower. */
export function Canvas({ state, onMessage, ref }: CanvasProps) {
  const stage = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const element = stage.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) setBox({ width: entry.contentRect.width, height: entry.contentRect.height });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const width = viewports.find((v) => v.id === state.viewport)?.width ?? null;
  const scale = width && box.width ? Math.min(1, (box.width - GUTTER * 2) / width) : 1;
  const height = width ? Math.max(0, (box.height - GUTTER * 2 - LABEL) / scale) : 0;

  // Same tree for every viewport: switching must resize the frame, never reload it.
  return (
    <div ref={stage} className="ex-stage" data-fixed={width ? '' : undefined}>
      <div
        className="ex-device"
        style={width ? { width: width * scale, height: height * scale + LABEL } : undefined}
      >
        <p className="ex-device-label" hidden={!width}>
          {width} × {Math.round(height)}
          {scale < 1 ? ` · ${Math.round(scale * 100)}%` : ''}
        </p>
        <PreviewFrame
          ref={ref}
          state={state}
          title="Component preview"
          onMessage={onMessage}
          style={width ? { width, height, transform: `scale(${scale})` } : undefined}
        />
      </div>
    </div>
  );
}
