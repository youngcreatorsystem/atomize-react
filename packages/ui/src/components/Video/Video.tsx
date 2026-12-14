import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type SyntheticEvent,
  type VideoHTMLAttributes,
} from 'react';
import clsx from 'clsx';
import { IconPlay } from '../../icons';
import { IconButton, type IconButtonSize } from '../IconButton';
import styles from './Video.module.css';

export const videoSizes = ['sm', 'md'] as const;

export type VideoSize = (typeof videoSizes)[number];

export interface VideoProps extends Omit<VideoHTMLAttributes<HTMLVideoElement>, 'controls' | 'autoPlay'> {
  /**
   * Largest width, corner radius and size of the play button: `sm` is 256px
   * wide, `md` 640px. The video is 16:9 and shrinks with its container.
   */
  size?: VideoSize;
  /**
   * The media: `<source>` elements, and a `<track kind="captions">` for every
   * video with speech. A single file can go in `src` instead.
   */
  children?: ReactNode;
  /**
   * Start playing as soon as the video is ready. Ignored when the user asks for
   * reduced motion: the poster and the play button are shown instead. Browsers
   * only allow it together with `muted`.
   */
  autoPlay?: boolean;
  /**
   * Controlled playback: `true` plays, `false` pauses. Pair it with
   * `onPlayingChange`. Leave it out to let the video manage itself.
   */
  playing?: boolean;
  /**
   * Called when playback starts or stops, whoever caused it: the play button,
   * the browser's controls, the end of the video or the `playing` prop.
   */
  onPlayingChange?: (playing: boolean) => void;
  /** Accessible name of the play button. */
  playLabel?: string;
  /** Class of the root element, the frame around the `<video>`. */
  className?: string;
  /** Inline style of the root element. */
  style?: CSSProperties;
}

/** The `Icon_button` Figma puts in each size of the video. */
const buttonSize: Record<VideoSize, IconButtonSize> = { sm: 'md', md: 'xl' };

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function requestPlay(video: HTMLVideoElement) {
  // Rejected when the browser blocks playback or there is nothing to play: the
  // poster and the play button simply stay. Older engines return nothing.
  const result = video.play() as Promise<void> | undefined;
  result?.catch(() => undefined);
}

/**
 * A video behind its poster, with the kit's play button. Until it starts only
 * the button is shown; once it plays the browser's own controls take over.
 * The ref and every native attribute go to the `<video>`; `className` and
 * `style` go to the frame around it.
 */
export const Video = forwardRef<HTMLVideoElement, VideoProps>(function Video(
  {
    size = 'md',
    autoPlay = false,
    playing,
    onPlayingChange,
    playLabel = 'Play video',
    className,
    style,
    children,
    onPlay,
    onPause,
    onEmptied,
    ...rest
  },
  ref,
) {
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  // Whether playback has begun since the media was loaded: it swaps the play
  // button for the browser's controls.
  const [started, setStarted] = useState(false);
  // What the element itself is doing, to reconcile it with a controlled `playing`.
  const [nativePlaying, setNativePlaying] = useState(false);
  const focusVideo = useRef(false);
  const controlled = playing !== undefined;

  const setVideo = useCallback(
    (node: HTMLVideoElement | null) => {
      videoRef.current = node;
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  // Uncontrolled autoplay. Done here rather than with the `autoplay` attribute,
  // which would start before the user's motion preference can be read.
  useEffect(() => {
    if (!autoPlay || controlled || prefersReducedMotion()) return;
    if (videoRef.current?.paused) requestPlay(videoRef.current);
  }, [autoPlay, controlled]);

  // Controlled playback: bring the element in line with `playing`, including
  // when the user changed it and the owner did not follow.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || playing === undefined || playing === nativePlaying) return;
    if (playing) requestPlay(video);
    else video.pause();
  }, [playing, nativePlaying]);

  // The play button is gone once the video starts: hand its focus to the video,
  // whose controls answer to the keyboard, instead of dropping it on the page.
  useEffect(() => {
    if (!started || !focusVideo.current) return;
    focusVideo.current = false;
    videoRef.current?.focus({ preventScroll: true });
  }, [started]);

  const handlePlay = (event: SyntheticEvent<HTMLVideoElement>) => {
    if (!started && rootRef.current?.contains(document.activeElement)) focusVideo.current = true;
    setStarted(true);
    setNativePlaying(true);
    onPlay?.(event);
    onPlayingChange?.(true);
  };
  const handlePause = (event: SyntheticEvent<HTMLVideoElement>) => {
    setNativePlaying(false);
    onPause?.(event);
    onPlayingChange?.(false);
  };
  // A new source resets the element: back to the poster and the play button.
  const handleEmptied = (event: SyntheticEvent<HTMLVideoElement>) => {
    setStarted(false);
    setNativePlaying(false);
    onEmptied?.(event);
  };

  return (
    <div
      ref={rootRef}
      className={clsx(styles.root, styles[size], className)}
      style={style}
      data-state={started ? 'started' : 'poster'}
    >
      {/* Captions come from the caller, as <track> children: the component cannot write them. */}
      {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
      <video
        ref={setVideo}
        className={styles.video}
        controls={started}
        onPlay={handlePlay}
        onPause={handlePause}
        onEmptied={handleEmptied}
        {...rest}
      >
        {children}
      </video>
      {started ? null : (
        <div className={styles.overlay}>
          <span className={styles.play}>
            <span className={styles.buttonWrap}>
              <IconButton
                variant="neutral"
                size={buttonSize[size]}
                aria-label={playLabel}
                onClick={() => {
                  if (videoRef.current) requestPlay(videoRef.current);
                }}
              >
                <IconPlay />
              </IconButton>
            </span>
          </span>
        </div>
      )}
    </div>
  );
});
