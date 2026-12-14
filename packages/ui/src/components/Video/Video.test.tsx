import { createRef, useState } from 'react';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { expectNoA11yViolations } from '../../test/a11y';
import { Video, videoSizes } from './Video';

/*
 * jsdom does not play media. These stand-ins do what a browser does that the
 * component relies on: flip `paused` and fire `play` / `pause`.
 */
const paused = new WeakMap<HTMLMediaElement, boolean>();
const play = vi.fn(function (this: HTMLMediaElement) {
  if (paused.get(this) ?? true) {
    paused.set(this, false);
    this.dispatchEvent(new Event('play'));
  }
  return Promise.resolve();
});
const pause = vi.fn(function (this: HTMLMediaElement) {
  if (!(paused.get(this) ?? true)) {
    paused.set(this, true);
    this.dispatchEvent(new Event('pause'));
  }
});

function mockReducedMotion(reduce: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: reduce && query.includes('prefers-reduced-motion'),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    })),
  );
}

const getVideo = (container: HTMLElement) => container.querySelector('video') as HTMLVideoElement;

beforeEach(() => {
  play.mockClear();
  pause.mockClear();
  vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(play);
  vi.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(pause);
  Object.defineProperty(HTMLMediaElement.prototype, 'paused', {
    configurable: true,
    get(this: HTMLMediaElement) {
      return paused.get(this) ?? true;
    },
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  // Back to jsdom's own getter.
  delete (HTMLMediaElement.prototype as { paused?: boolean }).paused;
});

describe('Video', () => {
  it('renders a native video behind a labelled play button, without controls', () => {
    const { container } = render(<Video src="/clip.mp4" poster="/poster.jpg" />);
    const video = getVideo(container);
    expect(video).toHaveAttribute('src', '/clip.mp4');
    expect(video).toHaveAttribute('poster', '/poster.jpg');
    expect(video).not.toHaveAttribute('controls');
    expect(video).not.toHaveAttribute('autoplay');
    expect(screen.getByRole('button', { name: 'Play video' })).toBeInTheDocument();
    expect(container.firstElementChild).toHaveClass('root', 'md');
    expect(container.firstElementChild).toHaveAttribute('data-state', 'poster');
  });

  it.each(videoSizes)('renders the %s size with the play button Figma draws for it', (size) => {
    const { container } = render(<Video size={size} src="/clip.mp4" />);
    expect(container.firstElementChild).toHaveClass(size);
    // Figma: a neutral Icon_button, md in the small video and xl in the medium one.
    expect(screen.getByRole('button')).toHaveClass('neutral', 'iconOnly', size === 'sm' ? 'md' : 'xl');
  });

  it('takes a translated name for the play button', () => {
    render(<Video src="/clip.mp4" playLabel="Riproduci il video" />);
    expect(screen.getByRole('button', { name: 'Riproduci il video' })).toBeInTheDocument();
  });

  it('renders sources and tracks passed as children', () => {
    const { container } = render(
      <Video>
        <source src="/clip.webm" type="video/webm" />
        <track kind="captions" src="/clip.vtt" srcLang="en" label="English" />
      </Video>,
    );
    expect(container.querySelector('video > source')).toHaveAttribute('type', 'video/webm');
    expect(container.querySelector('video > track')).toHaveAttribute('kind', 'captions');
  });

  it('plays on click, then swaps the button for the native controls and focuses the video', async () => {
    const user = userEvent.setup();
    const onPlay = vi.fn();
    const onPlayingChange = vi.fn();
    const { container } = render(<Video src="/clip.mp4" onPlay={onPlay} onPlayingChange={onPlayingChange} />);
    await user.click(screen.getByRole('button', { name: 'Play video' }));
    const video = getVideo(container);
    expect(play).toHaveBeenCalledTimes(1);
    expect(onPlay).toHaveBeenCalledTimes(1);
    expect(onPlayingChange).toHaveBeenLastCalledWith(true);
    expect(screen.queryByRole('button', { name: 'Play video' })).not.toBeInTheDocument();
    expect(video).toHaveAttribute('controls');
    expect(container.firstElementChild).toHaveAttribute('data-state', 'started');
  });

  it.each(['{Enter}', ' '])('plays from the keyboard with %j', async (key) => {
    const user = userEvent.setup();
    // jsdom has no focusable media; browsers make a video with controls focusable.
    const { container } = render(<Video src="/clip.mp4" tabIndex={-1} />);
    await user.tab();
    expect(screen.getByRole('button', { name: 'Play video' })).toHaveFocus();
    await user.keyboard(key);
    expect(play).toHaveBeenCalledTimes(1);
    // Focus follows the control that replaced the button instead of being lost.
    expect(getVideo(container)).toHaveFocus();
  });

  it('keeps the play button when the browser refuses to play', async () => {
    const user = userEvent.setup();
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockImplementation(() =>
      Promise.reject(new DOMException('blocked', 'NotAllowedError')),
    );
    const { container } = render(<Video src="/clip.mp4" />);
    await user.click(screen.getByRole('button', { name: 'Play video' }));
    expect(screen.getByRole('button', { name: 'Play video' })).toBeInTheDocument();
    expect(getVideo(container)).not.toHaveAttribute('controls');
  });

  it('reports pauses and keeps the native controls afterwards', async () => {
    const user = userEvent.setup();
    const onPause = vi.fn();
    const onPlayingChange = vi.fn();
    const { container } = render(
      <Video src="/clip.mp4" onPause={onPause} onPlayingChange={onPlayingChange} />,
    );
    await user.click(screen.getByRole('button', { name: 'Play video' }));
    act(() => getVideo(container).pause());
    expect(onPause).toHaveBeenCalledTimes(1);
    expect(onPlayingChange).toHaveBeenLastCalledWith(false);
    expect(getVideo(container)).toHaveAttribute('controls');
    expect(screen.queryByRole('button', { name: 'Play video' })).not.toBeInTheDocument();
  });

  it('goes back to the poster when the media is replaced', async () => {
    const user = userEvent.setup();
    const onEmptied = vi.fn();
    const { container } = render(<Video src="/clip.mp4" onEmptied={onEmptied} />);
    await user.click(screen.getByRole('button', { name: 'Play video' }));
    act(() => {
      getVideo(container).dispatchEvent(new Event('emptied'));
    });
    expect(onEmptied).toHaveBeenCalledTimes(1);
    expect(screen.getByRole('button', { name: 'Play video' })).toBeInTheDocument();
    expect(getVideo(container)).not.toHaveAttribute('controls');
  });

  it('autoplays without the native attribute when motion is allowed', () => {
    mockReducedMotion(false);
    const { container } = render(<Video src="/clip.mp4" autoPlay muted />);
    expect(play).toHaveBeenCalledTimes(1);
    expect(getVideo(container)).not.toHaveAttribute('autoplay');
    expect(getVideo(container)).toHaveAttribute('controls');
    expect(screen.queryByRole('button', { name: 'Play video' })).not.toBeInTheDocument();
  });

  it('does not autoplay when the user prefers reduced motion', () => {
    mockReducedMotion(true);
    const { container } = render(<Video src="/clip.mp4" autoPlay muted />);
    expect(play).not.toHaveBeenCalled();
    expect(getVideo(container)).not.toHaveAttribute('autoplay');
    expect(screen.getByRole('button', { name: 'Play video' })).toBeInTheDocument();
  });

  it('still plays on request when the user prefers reduced motion', async () => {
    mockReducedMotion(true);
    const user = userEvent.setup();
    render(<Video src="/clip.mp4" autoPlay muted />);
    await user.click(screen.getByRole('button', { name: 'Play video' }));
    expect(play).toHaveBeenCalledTimes(1);
  });

  it('follows a controlled playing prop', () => {
    const { container, rerender } = render(<Video src="/clip.mp4" playing={false} />);
    expect(play).not.toHaveBeenCalled();
    rerender(<Video src="/clip.mp4" playing />);
    expect(play).toHaveBeenCalledTimes(1);
    expect(getVideo(container).paused).toBe(false);
    rerender(<Video src="/clip.mp4" playing={false} />);
    expect(pause).toHaveBeenCalledTimes(1);
    expect(getVideo(container).paused).toBe(true);
  });

  it('stays paused when the owner of a controlled video does not follow', async () => {
    const user = userEvent.setup();
    const onPlayingChange = vi.fn();
    const { container } = render(<Video src="/clip.mp4" playing={false} onPlayingChange={onPlayingChange} />);
    await user.click(screen.getByRole('button', { name: 'Play video' }));
    expect(onPlayingChange).toHaveBeenNthCalledWith(1, true);
    expect(onPlayingChange).toHaveBeenLastCalledWith(false);
    expect(getVideo(container).paused).toBe(true);
  });

  it('works controlled, with the state held by the parent', async () => {
    const user = userEvent.setup();
    function Controlled() {
      const [playing, setPlaying] = useState(false);
      return (
        <>
          <Video src="/clip.mp4" playing={playing} onPlayingChange={setPlaying} />
          <button type="button" onClick={() => setPlaying((value) => !value)}>
            Toggle
          </button>
          <output>{playing ? 'playing' : 'paused'}</output>
        </>
      );
    }
    const { container } = render(<Controlled />);
    await user.click(screen.getByRole('button', { name: 'Play video' }));
    expect(screen.getByRole('status')).toHaveTextContent('playing');
    await user.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(screen.getByRole('status')).toHaveTextContent('paused');
    expect(getVideo(container).paused).toBe(true);
    await user.click(screen.getByRole('button', { name: 'Toggle' }));
    expect(getVideo(container).paused).toBe(false);
  });

  it('forwards the ref and native attributes to the video, className and style to the frame', () => {
    const ref = createRef<HTMLVideoElement>();
    const { container } = render(
      <Video
        ref={ref}
        className="custom"
        style={{ margin: 0 }}
        src="/clip.mp4"
        loop
        playsInline
        preload="none"
        aria-label="Product tour"
      />,
    );
    const video = getVideo(container);
    expect(ref.current).toBe(video);
    expect(video).toHaveAttribute('loop');
    expect(video).toHaveAttribute('playsinline');
    expect(video).toHaveAttribute('preload', 'none');
    expect(video).toHaveAttribute('aria-label', 'Product tour');
    expect(container.firstElementChild).toHaveClass('custom', 'root');
    expect(container.firstElementChild).toHaveStyle({ margin: '0px' });
  });

  it('supports a callback ref', () => {
    const ref = vi.fn();
    const { container } = render(<Video ref={ref} src="/clip.mp4" />);
    expect(ref).toHaveBeenCalledWith(getVideo(container));
  });

  it('has no accessibility violations, before and after playback starts', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Video poster="/poster.jpg" aria-label="Product tour">
        <source src="/clip.mp4" type="video/mp4" />
        <track kind="captions" src="/clip.vtt" srcLang="en" label="English" />
      </Video>,
    );
    await expectNoA11yViolations(container);
    await user.click(screen.getByRole('button', { name: 'Play video' }));
    await expectNoA11yViolations(container);
  });
});
