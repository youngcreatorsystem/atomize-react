import { type CSSProperties, type ReactNode, type VideoHTMLAttributes } from 'react';
export declare const videoSizes: readonly ["sm", "md"];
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
/**
 * A video behind its poster, with the kit's play button. Until it starts only
 * the button is shown; once it plays the browser's own controls take over.
 * The ref and every native attribute go to the `<video>`; `className` and
 * `style` go to the frame around it.
 */
export declare const Video: import("react").ForwardRefExoticComponent<VideoProps & import("react").RefAttributes<HTMLVideoElement>>;
